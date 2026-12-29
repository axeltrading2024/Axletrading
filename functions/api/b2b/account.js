/**
 * GET /api/b2b/account?code=xxx —— B2B 账户信息（批发 / 代发）
 *
 * 前端带 ?acct= 进站后调用，拿到权威账户类型与当月累计件数：
 *   · track = wholesale → 前端按单笔下单数量给档
 *   · track = dropship  → 前端按「本月已付款累计 + 本单数量」给档
 * 跨北京时间每月 1 日 00:00 自动归零 month_units；只统计后台标记 won（已付款）的订单。
 * 只读为主（跨月归零是幂等写），查不到或停用的码返回 ok:false，前端静默回退原价。
 */
import { json, clean } from '../../_lib/leads.js';
import {
  ensurePartnerSchema,
  normCode,
  bjMonthKey,
  acctLink,
} from '../../_lib/partners.js';

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!env || !env.DB) return json({ ok: false, error: 'not_configured' }, 503);

  let code = '';
  try {
    code = normCode(new URL(request.url).searchParams.get('code'));
  } catch (e) {}
  if (!code) return json({ ok: false, error: 'need_code' }, 422);

  try {
    await ensurePartnerSchema(env);
    const p = await env.DB.prepare(
      "SELECT code, name, track, month_key, month_units, status FROM partners WHERE code = ? AND status = 'active'"
    )
      .bind(code)
      .first();
    if (!p || (p.track !== 'wholesale' && p.track !== 'dropship')) {
      return json({ ok: false, error: 'not_b2b' }, 404);
    }

    const mk = bjMonthKey();
    let units = Math.max(0, Number(p.month_units) || 0);
    if ((p.month_key || '') !== mk) {
      /* 跨月归零：新月份从 0 重新统计 */
      units = 0;
      await env.DB.prepare(
        'UPDATE partners SET month_key = ?, month_units = 0, updated_at = ? WHERE id = ?'
      )
        .bind(mk, new Date().toISOString(), p.id)
        .run()
        .catch(() => {});
    }

    /* 用已付款（won）订单再核一次当月累计，兜住手工改数或漏记 */
    const sum = await env.DB.prepare(
      "SELECT COALESCE(SUM(units), 0) AS n FROM quotes " +
      "WHERE acct_code = ? AND status = 'won' AND substr(datetime(created_at, '+8 hours'), 1, 7) = ?"
    )
      .bind(code, mk)
      .first()
      .catch(() => null);
    const paidUnits = Math.max(0, Number(sum && sum.n) || 0);
    units = Math.max(units, paidUnits);

    const origin = new URL(request.url).origin;
    return json({
      ok: true,
      account: {
        code: p.code,
        name: clean(p.name, 80),
        track: p.track,
        month_key: mk,
        month_units: units,
        link: acctLink(origin, p.code),
      },
    });
  } catch (e) {
    return json({ ok: false, error: 'server_error' }, 500);
  }
}
