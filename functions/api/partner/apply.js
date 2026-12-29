/**
 * POST /api/partner/apply —— 招募页「申请成为合作伙伴」表单
 *
 * 防垃圾三重（与 /api/inquiry 同一套思路）：
 *   1) 蜜罐字段 fax：真人看不见，机器人会填 → 静默返回成功
 *   2) 时间陷阱：表单渲染到提交 < 1.5 秒 → 丢弃
 *   3) 同 IP 10 分钟最多 3 条（IP 只存加盐哈希，不留明文）
 *
 * 环境变量：
 *   DB（D1 绑定，必需） / IP_SALT（可选）
 *   RESEND_API_KEY + NOTIFY_TO（可选，有新申请就发信）
 */
import { json, clean } from '../../_lib/leads.js';
import {
  ensureApplicationSchema,
  buildApplication,
  ipGuard,
  notifyApplication,
} from '../../_lib/applications.js';

export async function onRequestPost(context) {
  const request = context.request;
  const env = context.env || {};

  /* ---------- 1. 解析 ---------- */
  let body = null;
  const ct = (request.headers.get('content-type') || '').toLowerCase();
  try {
    if (ct.indexOf('application/json') > -1) {
      body = await request.json();
    } else {
      const fd = await request.formData();
      body = {};
      fd.forEach((v, k) => {
        body[k] = typeof v === 'string' ? v : '';
      });
    }
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'bad_request' }, 400);

  /* ---------- 2. 蜜罐 + 时间陷阱 ---------- */
  if (clean(body.fax, 80)) return json({ ok: true, id: 0 });
  const ts = Number(body.ts || 0);
  if (!ts || Date.now() - ts < 1500) return json({ ok: true, id: 0 });

  /* ---------- 3. 校验 ---------- */
  const built = buildApplication(body, request);
  if (!built.ok) return json({ ok: false, error: built.error }, 422);
  const app = built.data;

  /* ---------- 4. 没绑库时告诉前端去走 WhatsApp ---------- */
  if (!env.DB) return json({ ok: false, error: 'not_configured' }, 503);

  try {
    await ensureApplicationSchema(env);

    /* ---------- 5. 限流 ---------- */
    const guard = await ipGuard(env, request);
    if (guard.limited) return json({ ok: false, error: 'rate_limited' }, 429);
    app.ip_hash = guard.hash;

    /* ---------- 6. 入库 ---------- */
    const cols = [
      'created_at', 'status', 'track', 'company', 'shop_url', 'monthly_volume',
      'name', 'contact_type', 'contact', 'email', 'country',
      'platform', 'handle', 'followers', 'audience', 'focus', 'pitch', 'lang',
      'page', 'referrer', 'ua', 'ip_hash',
    ];
    const stmt = env.DB.prepare(
      'INSERT INTO partner_applications (' +
        cols.join(',') +
        ') VALUES (' +
        cols.map(() => '?').join(',') +
        ')'
    );
    const out = await stmt.bind.apply(stmt, cols.map((c) => app[c])).run();
    const id = (out && out.meta && out.meta.last_row_id) || 0;

    try {
      await notifyApplication(env, app);
    } catch (e) {
      /* 邮件失败不影响申请入库 */
    }

    return json({ ok: true, id: id });
  } catch (e) {
    return json({ ok: false, error: 'server_error' }, 500);
  }
}

export async function onRequestGet() {
  return json({ ok: false, error: 'method_not_allowed' }, 405);
}
