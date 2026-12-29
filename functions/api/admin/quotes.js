/**
 * /api/admin/quotes —— 后台查看 / 修改网站报价单
 *
 * 鉴权：x-admin-key 或 ?key=（口令在 Pages 环境变量 ADMIN_KEY，和客户留言共用）
 *
 *   GET    /api/admin/quotes?status=new&q=AirPods&limit=20&offset=0
 *          → { ok, total, counts:{new,quoted,won,lost}, sum:{...}, rows:[...] }
 *   PATCH  /api/admin/quotes   body {id, status?, admin_note?}
 *   DELETE /api/admin/quotes?id=123
 */
import { json, clean, adminKeyOk } from '../../_lib/leads.js';
import { ensureQuoteSchema, QUOTE_STATUSES } from '../../_lib/quotes.js';
import {
  ensurePartnerSchema,
  normCode,
  normCommissionStatus,
  calcCommission,
  hasWonBefore,
  bjMonthKey,
} from '../../_lib/partners.js';

function unauthorized() {
  return json({ ok: false, error: 'unauthorized' }, 401);
}
function noDb() {
  return json({ ok: false, error: 'not_configured' }, 503);
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();
  await ensureQuoteSchema(env);
  await ensurePartnerSchema(env);

  const url = new URL(request.url);
  const status = clean(url.searchParams.get('status'), 20);
  const q = clean(url.searchParams.get('q'), 60);
  const days = Math.min(Math.max(Number(url.searchParams.get('days')) || 0, 0), 365);
  const limit = Math.min(Math.max(Number(url.searchParams.get('limit')) || 20, 1), 200);
  const offset = Math.max(Number(url.searchParams.get('offset')) || 0, 0);

  const where = [];
  const args = [];
  if (status && QUOTE_STATUSES.indexOf(status) > -1) {
    where.push('status = ?');
    args.push(status);
  }
  if (q) {
    where.push(
      '(ref LIKE ? OR items_json LIKE ? OR country LIKE ? OR admin_note LIKE ? OR phone LIKE ? ' +
      'OR partner_code LIKE ? OR partner_name LIKE ?)'
    );
    const like = '%' + q + '%';
    args.push(like, like, like, like, like, like, like);
  }
  if (days) {
    where.push('created_at > ?');
    args.push(new Date(Date.now() - days * 86400000).toISOString());
  }
  const whereSql = where.length ? ' WHERE ' + where.join(' AND ') : '';

  const totalStmt = env.DB.prepare('SELECT COUNT(*) AS n FROM quotes' + whereSql);
  const totalRow = await totalStmt.bind.apply(totalStmt, args).first();

  /* 列表不返回 items_json 全量会太大，但每单最多 60 条也还好；
     这里照常返回，后台展开时直接用，省一次请求。 */
  const listStmt = env.DB.prepare(
    'SELECT * FROM quotes' + whereSql + ' ORDER BY updated_at DESC, id DESC LIMIT ? OFFSET ?'
  );
  const rows = await listStmt.bind.apply(listStmt, args.concat([limit, offset])).all();

  /* 状态计数（不带搜索条件，反映整体盘子） */
  const countRows = await env.DB.prepare(
    'SELECT status, COUNT(*) AS n FROM quotes GROUP BY status'
  ).all();
  const counts = { new: 0, quoted: 0, won: 0, lost: 0 };
  ((countRows && countRows.results) || []).forEach((r) => {
    counts[r.status] = Number(r.n) || 0;
  });

  /* 金额统计：按币种分开算，不混在一起 */
  const sumRows = await env.DB.prepare(
    "SELECT currency, status, COUNT(*) AS n, SUM(est_total) AS amt FROM quotes " +
      "WHERE status != 'lost' GROUP BY currency, status"
  ).all();
  const sums = {};
  ((sumRows && sumRows.results) || []).forEach((r) => {
    const cur = r.currency || 'USD';
    (sums[cur] || (sums[cur] = { n: 0, amount: 0, won_n: 0, won_amount: 0 }));
    sums[cur].n += Number(r.n) || 0;
    sums[cur].amount += Number(r.amt) || 0;
    if (r.status === 'won') {
      sums[cur].won_n += Number(r.n) || 0;
      sums[cur].won_amount += Number(r.amt) || 0;
    }
  });

  /* 今天新增（按服务器 UTC 算，后台显示时再转本地） */
  const todayIso = new Date().toISOString().slice(0, 10);
  const todayRow = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM quotes WHERE created_at >= ?'
  )
    .bind(todayIso)
    .first();

  /* 分销伙伴下拉：只给后台指认来源用，不带佣金等敏感配置 */
  const partnerRows = await env.DB.prepare(
    "SELECT code, name FROM partners WHERE status != 'archived' ORDER BY name ASC"
  ).all();
  const partners = ((partnerRows && partnerRows.results) || []).map((p) => ({
    code: p.code,
    name: p.name,
  }));

  return json({
    ok: true,
    total: (totalRow && Number(totalRow.n)) || 0,
    today: (todayRow && Number(todayRow.n)) || 0,
    counts: counts,
    sums: sums,
    partners: partners,
    rows: (rows && rows.results) || [],
  });
}

export async function onRequestPatch(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();
  await ensureQuoteSchema(env);
  await ensurePartnerSchema(env);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const id = Number(body && body.id);
  if (!id) return json({ ok: false, error: 'need_id' }, 422);

  const cur = await env.DB.prepare('SELECT * FROM quotes WHERE id = ?').bind(id).first();
  if (!cur) return json({ ok: false, error: 'not_found' }, 404);

  const now = new Date().toISOString();
  const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

  /* ---- 1. 状态 ---- */
  let status = cur.status;
  if (body.status != null) {
    const st = clean(body.status, 20);
    if (QUOTE_STATUSES.indexOf(st) === -1) return json({ ok: false, error: 'bad_status' }, 422);
    status = st;
  }
  const statusChanged = status !== cur.status;

  /* ---- 2. 来源网红（客户在 WhatsApp 里「报名字」时手动指认） ---- */
  let pCode = cur.partner_code || '';
  let pName = cur.partner_name || '';
  let pPct = Number(cur.commission_pct) || 0;
  let pGift = cur.first_gift || '';
  let pAttr = cur.attributed_at || '';
  let partnerRow = null;
  const partnerTouched = body.partner_code != null;

  if (partnerTouched) {
    const code = normCode(body.partner_code);
    if (!code) {
      /* 传空字符串 = 清掉来源，佣金一并归零 */
      pCode = ''; pName = ''; pPct = 0; pGift = ''; pAttr = '';
    } else {
      partnerRow = await env.DB.prepare('SELECT * FROM partners WHERE code = ?').bind(code).first();
      if (!partnerRow) return json({ ok: false, error: 'unknown_partner' }, 422);
      pCode = partnerRow.code;
      pName = clean(partnerRow.name, 80);
      pPct = (partnerRow.track && partnerRow.track !== 'affiliate')
        ? 0 : (Number(partnerRow.commission_pct) || 0);
      pGift = clean(partnerRow.first_gift, 80);
      if (!pAttr) pAttr = now;
    }
  }

  /* ---- 3. 佣金 ---- */
  const base = round2(cur.items_total);
  let amt = Number(cur.commission_amt) || 0;
  let cstat = cur.commission_status || 'none';

  const explicitAmt = body.commission_amt != null ? round2(Math.max(0, Number(body.commission_amt))) : null;
  const explicitCs = body.commission_status != null ? normCommissionStatus(body.commission_status) : null;

  if (explicitAmt != null) {
    amt = explicitAmt;
  } else if ((partnerTouched || (statusChanged && status === 'won')) && status === 'won' && pCode) {
    /* 成交（或刚指认来源）时自动算：首单用固定额，其余按比例 */
    if (!partnerRow) {
      partnerRow = await env.DB.prepare('SELECT * FROM partners WHERE code = ?').bind(pCode).first();
    }
    if (partnerRow) {
      const isFirst = !(await hasWonBefore(env, pCode, id));
      const r = calcCommission(partnerRow, base, isFirst);
      amt = r.amt;
      pPct = r.pct;   // B2B 轨道被 calcCommission 硬锁成 0，不显示误导性比例
    }
  } else if (statusChanged && status !== 'won') {
    /* 退回未成交/已放弃，佣金清零，避免旧账挂在那 */
    amt = 0;
  }

  if (explicitCs != null) {
    cstat = explicitCs;
  } else if (status === 'won') {
    cstat = cstat === 'settled' ? 'settled' : 'pending';
  } else if (status === 'lost') {
    cstat = 'void';
  } else if (cstat === 'pending' || cstat === 'settled') {
    /* 保持原样：已结算的不因为状态回退被莫名抹掉，交给人工点「作废」 */
  } else {
    cstat = 'none';
  }

  /* 没有来源就不该挂着佣金：把来源清空（或本来就没有）时，金额一律归零，
     否则这位伙伴被删掉/取消合作后，旧单上会留下一条没人认领的应付。 */
  if (!pCode) {
    if (explicitAmt == null) amt = 0;
    if (explicitCs == null) cstat = 'none';
  }

  /* ---- 4. 落库（整行关键字段一起写，避免半更新） ---- */
  const sets = [
    'status = ?', 'admin_note = ?',
    'partner_code = ?', 'partner_name = ?', 'commission_pct = ?',
    'commission_base = ?', 'first_gift = ?', 'attributed_at = ?',
    'commission_amt = ?', 'commission_status = ?',
  ];
  const args = [
    status,
    body.admin_note != null ? clean(body.admin_note, 600) : (cur.admin_note || ''),
    pCode, pName, pPct, base, pGift, pAttr, amt, cstat,
  ];
  args.push(id);

  const stmt = env.DB.prepare('UPDATE quotes SET ' + sets.join(', ') + ' WHERE id = ?');
  const res = await stmt.bind.apply(stmt, args).run();

  /* ---- 5. 代发账户月度累计：只统计已付款(won)订单件数，北京时间次月归零 ---- */
  if (cur.acct_code && cur.acct_track === 'dropship' && status !== cur.status) {
    try {
      const acctRow = await env.DB.prepare('SELECT * FROM partners WHERE code = ?')
        .bind(cur.acct_code).first();
      if (acctRow) {
        const mk = bjMonthKey();
        const sameMonth = (acctRow.month_key || '') === mk;
        let units = sameMonth ? (Number(acctRow.month_units) || 0) : 0;
        const qty = Math.max(0, Number(cur.units) || 0);
        let touched = true;
        if (status === 'won') units += qty;
        else if (status !== 'won' && sameMonth) units = Math.max(0, units - qty);
        else touched = false;
        if (touched) {
          await env.DB.prepare(
            'UPDATE partners SET month_key = ?, month_units = ?, updated_at = ? WHERE id = ?'
          ).bind(mk, units, now, acctRow.id).run();
        }
      }
    } catch (e) {}
  }

  return json({
    ok: true,
    changed: (res && res.meta && res.meta.changes) || 0,
    commission_amt: amt,
    commission_status: cstat,
    partner_code: pCode,
  });
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();
  await ensureQuoteSchema(env);

  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ ok: false, error: 'need_id' }, 422);

  const stmt = env.DB.prepare('DELETE FROM quotes WHERE id = ?');
  const res = await stmt.bind(id).run();
  return json({ ok: true, deleted: (res && res.meta && res.meta.changes) || 0 });
}
