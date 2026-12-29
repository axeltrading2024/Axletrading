/**
 * /api/admin/partners —— 后台管理分销伙伴（网红）与佣金比例
 *
 * 鉴权：x-admin-key 或 ?key=（口令在 Pages 环境变量 ADMIN_KEY，和客户留言共用）
 *
 *   GET    /api/admin/partners                 → { ok, partners:[{...stats}], totals:{...} }
 *   POST   /api/admin/partners  body {code,name,...}  → 新建
 *   PATCH  /api/admin/partners  body {id, ...}        → 改资料 / 改佣金比例
 *   DELETE /api/admin/partners?id=123                 → 删除（历史单里的快照不受影响）
 *
 * 佣金比例的设置位置就是这里（PATCH 的 commission_pct / first_order_fixed），
 * 后台「分销伙伴」面板打开后每个网红一张卡，卡上直接改。
 */
import { json, clean, adminKeyOk } from '../../_lib/leads.js';
import {
  ensurePartnerSchema,
  normCode,
  normPct,
  normFixed,
  normPin,
  makePin,
  normPartnerStatus,
  normTrack,
  bjMonthKey,
  PARTNER_STATUSES,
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
  await ensurePartnerSchema(env);

  const rows = await env.DB.prepare(
    'SELECT * FROM partners ORDER BY status ASC, id DESC'
  ).all();
  const partners = (rows && rows.results) || [];

  /* 业绩：按 partner_code 聚合。用 COALESCE 兜住老数据里可能为 NULL 的情况 */
  const statRows = await env.DB.prepare(
    "SELECT partner_code, " +
      'COUNT(*) AS orders, ' +
      "SUM(CASE WHEN status = 'won' THEN 1 ELSE 0 END) AS won, " +
      "SUM(CASE WHEN status = 'won' THEN commission_base ELSE 0 END) AS goods, " +
      "SUM(CASE WHEN commission_status = 'pending' THEN commission_amt ELSE 0 END) AS pending," +
      "SUM(CASE WHEN commission_status = 'settled' THEN commission_amt ELSE 0 END) AS settled," +
      "SUM(CASE WHEN commission_status = 'void' THEN commission_amt ELSE 0 END) AS void_amt," +
      "MIN(CASE WHEN status = 'won' THEN created_at END) AS first_won_at," +
      "MAX(updated_at) AS last_at " +
      "FROM quotes WHERE partner_code IS NOT NULL AND partner_code != '' " +
      'GROUP BY partner_code'
  ).all();

  const byCode = {};
  ((statRows && statRows.results) || []).forEach((r) => {
    byCode[r.partner_code] = {
      orders: Number(r.orders) || 0,
      won: Number(r.won) || 0,
      goods: Math.round((Number(r.goods) || 0) * 100) / 100,
      pending: Math.round((Number(r.pending) || 0) * 100) / 100,
      settled: Math.round((Number(r.settled) || 0) * 100) / 100,
      void_amt: Math.round((Number(r.void_amt) || 0) * 100) / 100,
      first_won_at: r.first_won_at || '',
      last_at: r.last_at || '',
    };
  });

  const totals = { orders: 0, won: 0, goods: 0, pending: 0, settled: 0 };
  const out = partners.map((p) => {
    const s = byCode[p.code] || {
      orders: 0, won: 0, goods: 0, pending: 0, settled: 0, void_amt: 0,
      first_won_at: '', last_at: '',
    };
    totals.orders += s.orders;
    totals.won += s.won;
    totals.goods += s.goods;
    totals.pending += s.pending;
    totals.settled += s.settled;
    return {
      id: p.id,
      code: p.code,
      name: p.name,
      platform: p.platform,
      handle: p.handle,
      country: p.country,
      track: p.track || 'affiliate',
      month_key: p.month_key || '',
      month_units: Number(p.month_units) || 0,
      commission_pct: Number(p.commission_pct) || 0,
      first_order_fixed: Number(p.first_order_fixed) || 0,
      first_gift: p.first_gift || '',
      pin: p.pin || '',
      status: p.status,
      note: p.note || '',
      created_at: p.created_at,
      updated_at: p.updated_at,
      stats: s,
    };
  });

  totals.goods = Math.round(totals.goods * 100) / 100;
  totals.pending = Math.round(totals.pending * 100) / 100;
  totals.settled = Math.round(totals.settled * 100) / 100;

  /* 未被认领的码：有单落库但这个 code 不在 partners 表里（多半是删过或手输错） */
  const orphan = Object.keys(byCode).filter((c) => !partners.some((p) => p.code === c));

  return json({ ok: true, partners: out, totals: totals, orphan: orphan });
}

/** 从请求体里挑出可写字段，做清洗与范围限制 */
function pickFields(body) {
  const out = {};
  if (body.name != null) out.name = clean(body.name, 80);
  if (body.platform != null) out.platform = clean(body.platform, 40);
  if (body.handle != null) out.handle = clean(body.handle, 80);
  if (body.country != null) out.country = clean(body.country, 8).toUpperCase();
  if (body.track != null) out.track = normTrack(body.track);
  if (body.commission_pct != null) out.commission_pct = normPct(body.commission_pct);
  /* B2B 账户（批发/代发）不拿返佣，花名册里commission_pct 一律锁 0 */
  if (out.track && out.track !== 'affiliate') out.commission_pct = 0;
  if (body.first_order_fixed != null) out.first_order_fixed = normFixed(body.first_order_fixed);
  if (body.first_gift != null) out.first_gift = clean(body.first_gift, 80);
  /* PIN：传 4 位数字则改，传空串表示清除（网红就不再能查业绩） */
  if (body.pin != null) {
    const p = normPin(body.pin);
    if (p) out.pin = p;
    else if (String(body.pin).trim() === '') out.pin = '';
  }
  if (body.note != null) out.note = clean(body.note, 600);
  if (body.status != null) {
    const s = clean(body.status, 20);
    if (PARTNER_STATUSES.indexOf(s) > -1) out.status = s;
  }
  if (body.code != null) {
    const c = normCode(body.code);
    if (c) out.code = c;
  }
  return out;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();
  await ensurePartnerSchema(env);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const code = normCode(body && body.code);
  if (!code) return json({ ok: false, error: 'need_code' }, 422);

  const f = pickFields(body);
  if (!f.name) return json({ ok: false, error: 'need_name' }, 422);

  const exists = await env.DB.prepare('SELECT id FROM partners WHERE code = ?').bind(code).first();
  if (exists && exists.id) return json({ ok: false, error: 'code_exists' }, 409);

  const now = new Date().toISOString();
  const cols = [
    'code', 'name', 'platform', 'handle', 'country',
    'track', 'commission_pct', 'first_order_fixed', 'first_gift',
    'pin',
    'status', 'note', 'created_at', 'updated_at',
  ];
  const vals = [
    code,
    f.name || '',
    f.platform || '',
    f.handle || '',
    f.country || '',
    f.track || 'affiliate',
    f.track && f.track !== 'affiliate' ? 0 : (f.commission_pct == null ? 10 : f.commission_pct),
    f.first_order_fixed == null ? 0 : f.first_order_fixed,
    f.first_gift || '',
    f.pin || makePin(),
    f.status || 'active',
    f.note || '',
    now,
    now,
  ];
  const stmt = env.DB.prepare(
    'INSERT INTO partners (' + cols.join(',') + ') VALUES (' + cols.map(() => '?').join(',') + ')'
  );
  const res = await stmt.bind.apply(stmt, vals).run();
  return json({
    ok: true,
    id: (res && res.meta && res.meta.last_row_id) || 0,
    code: code,
    pin: vals[cols.indexOf('pin')],
  });
}

export async function onRequestPatch(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();
  await ensurePartnerSchema(env);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const id = Number(body && body.id);
  if (!id) return json({ ok: false, error: 'need_id' }, 422);

  const f = pickFields(body);
  /* 把已有伙伴切成 B2B 轨道时，即使没传 commission_pct 也强制清零 */
  if (f.track && f.track !== 'affiliate') f.commission_pct = 0;
  const sets = [];
  const args = [];
  Object.keys(f).forEach((k) => {
    sets.push(k + ' = ?');
    args.push(f[k]);
  });
  if (!sets.length) return json({ ok: false, error: 'nothing_to_update' }, 422);

  /* 改 code 时先查重，避免撞号 */
  if (f.code) {
    const dup = await env.DB.prepare('SELECT id FROM partners WHERE code = ? AND id != ?')
      .bind(f.code, id)
      .first();
    if (dup && dup.id) return json({ ok: false, error: 'code_exists' }, 409);
  }

  sets.push('updated_at = ?');
  args.push(new Date().toISOString());
  args.push(id);

  const stmt = env.DB.prepare('UPDATE partners SET ' + sets.join(', ') + ' WHERE id = ?');
  const res = await stmt.bind.apply(stmt, args).run();
  return json({ ok: true, changed: (res && res.meta && res.meta.changes) || 0 });
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();
  await ensurePartnerSchema(env);

  const id = Number(new URL(request.url).searchParams.get('id'));
  if (!id) return json({ ok: false, error: 'need_id' }, 422);

  /* 只删伙伴档案；历史单上已快照的 partner_code / commission_pct 保留，账不会消失 */
  const stmt = env.DB.prepare('DELETE FROM partners WHERE id = ?');
  const res = await stmt.bind(id).run();
  return json({ ok: true, deleted: (res && res.meta && res.meta.changes) || 0 });
}
