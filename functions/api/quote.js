/**
 * POST /api/quote —— 记录客户在购物车里生成的报价单（清单）
 *
 * 触发时机（前端，不等结果、不阻塞跳转）：
 *   1) 客户在清单抽屉里填了合法 WhatsApp 号 → action = 'pay'，同时带 phone（留号前移）
 *   2) 客户点抽屉底部的「Pay on Alipay」→ action = 'pay'
 *   3) 付款页 pay.html 打开且带着 ?q=    → action = 'view'
 *   4) 付款页客户留 WhatsApp 号码        → action = 'phone'
 *
 * 默认只有清单、没有联系方式 —— 这是行为记录，不是表单。
 * 客户愿意留号时（换「付款码+报价单发到你 WhatsApp」），phone 会把号码写到这张单上，
 * 后台就能直接看到号码、一键发 WhatsApp；不留号的仍可对报价号人工回填。
 * 号码一律过 normPhone 校验（带国家码 + 号段），乱填的存不进来。
 *
 * 幂等：(ref, cid) 唯一。同一个人反复点不会刷出一堆重复单，只累加 hits / pay_views。
 * 换设备则 cid 变、生成新的一条 —— 这是对的，因为它确实是另一次访问。
 */
import {
  json,
  clean,
  sha256Hex,
  isoAgo,
} from '../_lib/leads.js';
import {
  ensureQuoteSchema,
  normRef,
  normCid,
  normCurrency,
  normPhone,
  num,
  cleanItems,
} from '../_lib/quotes.js';
import { ensurePartnerSchema, normCode, bjMonthKey } from '../_lib/partners.js';

const LIMIT_PER_IP = 40;      // 客户会反复点，给得比留言宽松
const LIMIT_WINDOW_SEC = 600;

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env || !env.DB) return json({ ok: false, error: 'not_configured' }, 503);

  let body = null;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad_request' }, 400);

  const ref = normRef(body.ref);
  if (!ref) return json({ ok: false, error: 'need_ref' }, 422);

  const cid = normCid(body.cid) || 'anon';
  const actionRaw = clean(body.action, 12);
  const action = (actionRaw === 'view' || actionRaw === 'phone') ? actionRaw : 'pay';
  const phone = normPhone(body.phone);
  /* 收货地址：只在留号表单提交时带上来，限长 + 去标签，空值不覆盖 */
  const address = clean(body.address, 240).replace(/\s+/g, ' ').trim();
  /* email 选填：只在留号表单提交时带上来，宽松校验（含 @ 且限长），空值不覆盖 */
  const emailRaw = clean(body.email, 160).replace(/\s+/g, '').trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw.toLowerCase() : '';
  const items = cleanItems(body.items);
  const nItems = items.length;
  const units = items.reduce((s, it) => s + (Number(it.qty) || 0), 0);

  const row = {
    ref: ref,
    cid: cid,
    phone: phone,
    address: address,
    email: email,
    currency: normCurrency(body.currency),
    items_total: num(body.items_total, 100000000),
    est_total: num(body.est_total, 100000000),
    n_items: nItems,
    units: units,
    items_json: JSON.stringify(items).slice(0, 20000),
    country: clean(body.country, 8).toUpperCase(),
    lang: clean(body.lang, 8),
    page: clean(body.page, 200),
    referrer: clean(body.referrer, 300),
    ua: clean(request.headers.get('user-agent'), 300),
    ip_hash: '',
    acct_code: '',
    acct_track: '',
    acct_month_units: 0,
  };

  try {
    await ensureQuoteSchema(env);
    await ensurePartnerSchema(env);

    /* B2B 账户与 Partner 返佣互斥：带 acct= 就只记账户归属，不设 partner 返佣 */
    const acctCode = normCode(body.acct);
    let acct = null;
    if (acctCode) {
      try {
        const a = await env.DB.prepare(
          "SELECT code, name, track, month_key, month_units FROM partners WHERE code = ? AND status = 'active'"
        )
          .bind(acctCode)
          .first();
        if (a && (a.track === 'wholesale' || a.track === 'dropship')) {
          acct = a;
          row.acct_code = a.code;
          row.acct_track = a.track;
          row.acct_month_units = (a.month_key === bjMonthKey()) ? (Number(a.month_units) || 0) : 0;
        }
      } catch (e) {
        acct = null;
      }
    }

    /* 分销归因：前端把 ?pf= 码存 30 天，提交清单时带上来。
       只认状态为 active 且轨道为 affiliate 的伙伴；查不到就静默忽略。 */
    const pfCode = acct ? '' : normCode(body.pf);
    let partner = null;
    if (pfCode) {
      try {
        const p = await env.DB.prepare(
          "SELECT * FROM partners WHERE code = ? AND status = 'active'"
        )
          .bind(pfCode)
          .first();
        if (p && (!p.track || p.track === 'affiliate')) partner = p;
      } catch (e) {
        partner = null;
      }
    }

    /* 限流：只挡明显刷接口的，正常客户点几十次也不会碰到 */
    const ip = request.headers.get('cf-connecting-ip') || '';
    if (ip) {
      row.ip_hash = await sha256Hex(ip + (env.IP_SALT || 'eddysupply'));
      const hit = await env.DB.prepare(
        'SELECT COUNT(*) AS n FROM quotes WHERE ip_hash = ? AND updated_at > ?'
      )
        .bind(row.ip_hash, isoAgo(LIMIT_WINDOW_SEC))
        .first();
      /* 注意：这里统计的是「条数」而不是「点击次数」，同一张单反复点不会累加条数 */
      if (hit && Number(hit.n) >= LIMIT_PER_IP) {
        return json({ ok: false, error: 'rate_limited' }, 429);
      }
    }

    const now = new Date().toISOString();
    const existing = await env.DB.prepare(
      'SELECT id, partner_code FROM quotes WHERE ref = ? AND cid = ?'
    )
      .bind(row.ref, row.cid)
      .first();

    if (existing && existing.id) {
      const sets = ['updated_at = ?', 'hits = hits + 1'];
      const args = [now];
      if (action === 'view') {
        sets.push('pay_views = pay_views + 1');
      }
      /* 首次归因优先：这条单原来没有来源、现在带着可用码，就记上。
         已有来源的单不覆盖 —— 否则同一个客户被多个网红各算一次账。 */
      if (partner && !existing.partner_code) {
        sets.push(
          'partner_code = ?', 'partner_name = ?', 'commission_pct = ?',
          'commission_base = ?', 'first_gift = ?', 'attributed_at = ?'
        );
        args.push(
          partner.code, clean(partner.name, 80), Number(partner.commission_pct) || 0,
          Math.round((Number(row.items_total) || 0) * 100) / 100,
          clean(partner.first_gift, 80), now
        );
      }
      if (acct && !existing.acct_code) {
        sets.push('acct_code = ?', 'acct_track = ?', 'acct_month_units = ?');
        args.push(row.acct_code, row.acct_track, row.acct_month_units);
      }
      /* 客户留号：写入 phone；只有合法号码才覆盖，避免空值抹掉之前留的号。
         任何 action 都会带 phone（抽屉里留号随清单一起提交，action=pay） */
      if (phone) {
        sets.push('phone = ?');
        args.push(phone);
      }
      if (address) {
        sets.push('address = ?');
        args.push(address);
      }
      if (email) {
        sets.push('email = ?');
        args.push(email);
      }
      /* 清单和金额以最新一次为准：客户改了数量再来，金额要跟着变 */
      if (nItems) {
        sets.push('items_json = ?', 'n_items = ?', 'units = ?');
        args.push(row.items_json, row.n_items, row.units);
      }
      if (row.items_total) {
        sets.push('items_total = ?');
        args.push(row.items_total);
      }
      if (row.est_total) {
        sets.push('est_total = ?', 'currency = ?');
        args.push(row.est_total, row.currency);
      }
      if (row.country) {
        sets.push('country = ?');
        args.push(row.country);
      }
      args.push(existing.id);
      const upStmt = env.DB.prepare('UPDATE quotes SET ' + sets.join(', ') + ' WHERE id = ?');
      await upStmt.bind.apply(upStmt, args).run();
      return json({ ok: true, id: existing.id, updated: true });
    }

    const cols = [
      'ref', 'cid', 'created_at', 'updated_at', 'status', 'currency',
      'items_total', 'est_total', 'n_items', 'units', 'items_json',
      'country', 'lang', 'page', 'referrer', 'ua', 'ip_hash', 'hits', 'pay_views', 'phone', 'address', 'email',
      'partner_code', 'partner_name', 'commission_pct', 'commission_base', 'first_gift', 'attributed_at',
      'acct_code', 'acct_track', 'acct_month_units',
    ];
    const vals = [
      row.ref, row.cid, now, now, 'new', row.currency,
      row.items_total, row.est_total, row.n_items, row.units, row.items_json,
      row.country, row.lang, row.page, row.referrer, row.ua, row.ip_hash,
      1, action === 'view' ? 1 : 0, row.phone, row.address, row.email,
      partner ? partner.code : '',
      partner ? clean(partner.name, 80) : '',
      partner ? (Number(partner.commission_pct) || 0) : 0,
      partner ? Math.round((Number(row.items_total) || 0) * 100) / 100 : 0,
      partner ? clean(partner.first_gift, 80) : '',
      partner ? now : '',
      row.acct_code, row.acct_track, row.acct_month_units,
    ];
    const sql =
      'INSERT INTO quotes (' + cols.join(',') + ') VALUES (' + cols.map(() => '?').join(',') + ')';
    const stmt = env.DB.prepare(sql);
    const out = await stmt.bind.apply(stmt, vals).run();
    return json({ ok: true, id: (out && out.meta && out.meta.last_row_id) || 0 });
  } catch (e) {
    /* 并发下唯一索引可能抢先插入，这里退化成更新，不报错给前端 */
    try {
      await env.DB.prepare('UPDATE quotes SET updated_at = ?, hits = hits + 1 WHERE ref = ? AND cid = ?')
        .bind(new Date().toISOString(), row.ref, row.cid)
        .run();
      return json({ ok: true, id: 0, updated: true });
    } catch (e2) {
      return json({ ok: false, error: 'server_error' }, 500);
    }
  }
}

/**
 * GET /api/quote?ref=Q-... —— 按单号取回商品明细（跨设备恢复用）
 *
 * 客户在 A 设备拼好清单，把付款链接发到 WhatsApp，在 B 设备打开：
 * B 设备没有本地快照，付款页只显示金额，后台那条单也就只剩总额。
 * 这里让付款页按单号把服务器上已有的明细取回，再随本次打开写回记录。
 *
 * 只读；只返回商品字段（目录里本来就公开的名称/数量/单价），
 * 不返回手机号、cid、IP、来源、UA 等任何个人信息。
 */
export async function onRequestGet(context) {
  const { request, env } = context;
  if (!env || !env.DB) return json({ ok: false, error: 'not_configured' }, 503);

  let ref = '';
  try {
    ref = normRef(new URL(request.url).searchParams.get('ref'));
  } catch (e) {}
  if (!ref) return json({ ok: false, error: 'need_ref' }, 422);

  try {
    await ensureQuoteSchema(env);
    /* 同一单号可能因换设备有多条 (ref, cid) 记录：取最新一条带明细的 */
    const row = await env.DB.prepare(
      "SELECT items_json, items_total, est_total, currency, n_items, units " +
      "FROM quotes WHERE ref = ? AND items_json IS NOT NULL AND items_json != '[]' " +
      "ORDER BY id DESC LIMIT 1"
    ).bind(ref).first();

    if (!row) return json({ ok: true, found: false });

    let items = [];
    try { items = JSON.parse(row.items_json || '[]'); } catch (e) {}
    if (!Array.isArray(items) || !items.length) return json({ ok: true, found: false });

    return json({
      ok: true,
      found: true,
      items: items.slice(0, 60),
      items_total: Number(row.items_total) || 0,
      est_total: Number(row.est_total) || 0,
      currency: row.currency || '',
      n_items: Number(row.n_items) || 0,
      units: Number(row.units) || 0,
    });
  } catch (e) {
    return json({ ok: false, error: 'server_error' }, 500);
  }
}
