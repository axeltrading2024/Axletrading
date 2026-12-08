/**
 * /api/partner/stats —— 网红自助查业绩（只读，公开接口）
 *
 * 为什么单独一个接口：
 *   后台那几个 /api/admin/* 都要 ADMIN_KEY，不可能发给网红。
 *   她只应该看到「自己的」成交与佣金，绝不能看到客户电话、国家、清单内容。
 *
 * 鉴权：code（pf 码）+ 4 位 pin。两者都对才返回。
 *   · 错误一律回 401 且文案相同，不区分「码不存在」和「PIN 错了」，防枚举
 *   · 按 IP 限流：10 分钟最多 20 次尝试，防止脚本穷举 4 位数字
 *   · 只认状态 active 的伙伴；暂停/归档后她自己也就查不到了（与归因口径一致）
 *
 * 返回（只含已成交单，未成交的不给看，避免预期落差）：
 *   {
 *     ok, partner:{name,code,commission_pct,first_order_fixed},
 *     summary: { EUR:{orders,won,goods,pending,settled,void}, USD:{...} },
 *     month:   { ym, ...同上（只统计本月成交） },
 *     rows:    [{ d, goods, amt, st, cur }]   // 最近 100 条
 *   }
 *
 * 刻意不返回：ref、cid、country、phone、items_json、页面来源、IP。
 */

import { json, clean, sha256Hex, safeEqual, isoAgo } from '../../_lib/leads.js';
import { ensurePartnerSchema, normCode, normPin } from '../../_lib/partners.js';

const LIMIT_PER_IP = 20;        // 正常网红查业绩不会点 20 次
const LIMIT_WINDOW_SEC = 600;

/* 限流表：只存 ip 的哈希 + 时间，不留原始 IP。建表只跑一次（模块级缓存） */
let tryReady = null;
async function ensureTrySchema(env) {
  if (!tryReady) {
    tryReady = (async () => {
      await env.DB.exec(
        'CREATE TABLE IF NOT EXISTS partner_tries (' +
          'id INTEGER PRIMARY KEY AUTOINCREMENT,' +
          "ip_hash TEXT NOT NULL DEFAULT ''," +
          "ok INTEGER NOT NULL DEFAULT 0," +
          "ts TEXT NOT NULL DEFAULT ''" +
          ')'
      );
      await env.DB.exec('CREATE INDEX IF NOT EXISTS idx_ptries_ip ON partner_tries(ip_hash, ts)');
    })().catch((e) => {
      tryReady = null;
      throw e;
    });
  }
  return tryReady;
}

function bad() {
  return json({ ok: false, error: 'bad_credentials' }, 401);
}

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

  const code = normCode(body.code);
  const pin = normPin(body.pin);
  if (!code || !pin) return bad();

  await ensurePartnerSchema(env);
  await ensureTrySchema(env);

  /* --- 限流：先算 ip 哈希再查次数，超了就 429 --- */
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || '';
  const ipHash = await sha256Hex(String(ip) + (env.IP_SALT || 'eddysupply'));
  const hit = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM partner_tries WHERE ip_hash = ? AND ts > ?'
  )
    .bind(ipHash, isoAgo(LIMIT_WINDOW_SEC))
    .first();
  if (hit && Number(hit.n) >= LIMIT_PER_IP) {
    return json({ ok: false, error: 'rate_limited' }, 429);
  }

  /* --- 认证：码 + PIN 都对，且必须是合作中 --- */
  const partner = await env.DB.prepare(
    "SELECT * FROM partners WHERE code = ? AND status = 'active'"
  )
    .bind(code)
    .first();

  const pass = !!(partner && partner.pin && safeEqual(String(partner.pin), pin));

  /* 记一次尝试（成功也记，用于限流口径统一）；顺手清掉 1 小时前的旧记录 */
  try {
    await env.DB.prepare(
      'INSERT INTO partner_tries (ip_hash, ok, ts) VALUES (?, ?, ?)'
    )
      .bind(ipHash, pass ? 1 : 0, new Date().toISOString())
      .run();
    await env.DB.prepare('DELETE FROM partner_tries WHERE ts < ?')
      .bind(isoAgo(3600))
      .run();
  } catch (e) {
    /* 记账失败不影响主流程 */
  }

  if (!pass) return bad();

  /* --- 统计：全部只取已成交（status='won'）的单 --- */
  const agg = await env.DB.prepare(
    "SELECT currency, " +
      'COUNT(*) AS won, ' +
      'SUM(commission_base) AS goods, ' +
      "SUM(CASE WHEN commission_status = 'pending' THEN commission_amt ELSE 0 END) AS pending, " +
      "SUM(CASE WHEN commission_status = 'settled' THEN commission_amt ELSE 0 END) AS settled, " +
      "SUM(CASE WHEN commission_status = 'void' THEN commission_amt ELSE 0 END) AS void_amt " +
      "FROM quotes WHERE partner_code = ? AND status = 'won' " +
      'GROUP BY currency'
  )
    .bind(code)
    .all();

  const totalRow = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM quotes WHERE partner_code = ?'
  )
    .bind(code)
    .first();

  const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
  const summary = {};
  ((agg && agg.results) || []).forEach((r) => {
    const cur = clean(r.currency, 8) || 'EUR';
    summary[cur] = {
      won: Number(r.won) || 0,
      goods: r2(r.goods),
      pending: r2(r.pending),
      settled: r2(r.settled),
      void_amt: r2(r.void_amt),
    };
  });

  /* 本月（按成交单的创建月） */
  const now = new Date();
  const ym = now.toISOString().slice(0, 7);
  const monthStart = ym + '-01';
  const monthAgg = await env.DB.prepare(
    "SELECT currency, COUNT(*) AS won, SUM(commission_base) AS goods, " +
      'SUM(commission_amt) AS amt ' +
      "FROM quotes WHERE partner_code = ? AND status = 'won' AND created_at >= ? " +
      'GROUP BY currency'
  )
    .bind(code, monthStart)
    .all();

  const month = { ym: ym, byCur: {} };
  ((monthAgg && monthAgg.results) || []).forEach((r) => {
    const cur = clean(r.currency, 8) || 'EUR';
    month.byCur[cur] = {
      won: Number(r.won) || 0,
      goods: r2(r.goods),
      amt: r2(r.amt),
    };
  });

  /* 明细：最近 100 条已成交单。只给日期/货值/佣金/状态，无任何客户信息 */
  const list = await env.DB.prepare(
    "SELECT created_at, currency, commission_base, commission_amt, commission_status " +
      "FROM quotes WHERE partner_code = ? AND status = 'won' " +
      'ORDER BY created_at DESC LIMIT 100'
  )
    .bind(code)
    .all();

  const rows = ((list && list.results) || []).map((r) => ({
    d: String(r.created_at || '').slice(0, 10),
    cur: clean(r.currency, 8) || 'EUR',
    goods: r2(r.commission_base),
    amt: r2(r.commission_amt),
    st: clean(r.commission_status, 20) || 'pending',
  }));

  return json({
    ok: true,
    partner: {
      name: partner.name || partner.code || '',
      code: partner.code || '',
      commission_pct: Number(partner.commission_pct) || 0,
      first_order_fixed: Number(partner.first_order_fixed) || 0,
    },
    inquiries: Number((totalRow && totalRow.n) || 0),
    summary: summary,
    month: month,
    rows: rows,
  });
}

/* 只允许 POST：GET 直接挡掉，免得被当成普通链接爬 */
export async function onRequestGet() {
  return json({ ok: false, error: 'method_not_allowed' }, 405);
}
