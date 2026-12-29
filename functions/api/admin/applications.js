/**
 * /api/admin/applications —— 后台「合作申请」面板接口
 *
 * 鉴权：请求头 x-admin-key，或 ?key=xxx（口令在 Pages 环境变量 ADMIN_KEY）
 *
 *   GET    /api/admin/applications?status=new&q=anna&limit=50&offset=0
 *          → { ok, total, counts:{new,contacted,approved,rejected}, rows:[...] }
 *   PATCH  /api/admin/applications   body {id, status?, admin_note?, track?}
 *   POST   /api/admin/applications   body {id, action:'approve', commission_pct?, pin?}
 *          → 生成 pf 码 + PIN，写入 partners，回填申请行
 *          → { ok, code, pin, link, text }
 */
import { json, clean, adminKeyOk } from '../../_lib/leads.js';
import { ensurePartnerSchema, makePin, normPct, normCode } from '../../_lib/partners.js';
import {
  ensureApplicationSchema,
  APP_STATUSES,
  normAppStatus,
  normAppTrack,
  suggestCode,
  PLATFORM_LABEL,
  FOLLOWER_LABEL,
  FOCUS_LABEL,
} from '../../_lib/applications.js';

/** 2026-12-29 Eddy 定：Affiliate Program 返佣维持 10%，仅终端客直购单；B2B 轨道恒 0% */
const DEFAULT_PCT = 10;

function unauthorized() {
  return json({ ok: false, error: 'unauthorized' }, 401);
}
function noDb() {
  return json({ ok: false, error: 'not_configured' }, 503);
}

/* ---------------- 列表 ---------------- */

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();

  await ensureApplicationSchema(env);
  /* 下面的列表要 LEFT JOIN partners 取 PIN，表得先存在 */
  await ensurePartnerSchema(env);

  const url = new URL(request.url);
  const status = clean(url.searchParams.get('status'), 20);
  const q = clean(url.searchParams.get('q'), 60);
  const limit = Math.min(Math.max(Number(url.searchParams.get('limit')) || 50, 1), 200);
  const offset = Math.max(Number(url.searchParams.get('offset')) || 0, 0);

  const where = [];
  const args = [];
  if (status && APP_STATUSES.indexOf(status) > -1) {
    where.push('a.status = ?');
    args.push(status);
  }
  if (q) {
    where.push(
      '(a.name LIKE ? OR a.contact LIKE ? OR a.email LIKE ? OR a.handle LIKE ? OR a.country LIKE ? OR a.audience LIKE ? OR a.pitch LIKE ?)'
    );
    const like = '%' + q + '%';
    args.push(like, like, like, like, like, like, like);
  }
  const whereSql = where.length ? ' WHERE ' + where.join(' AND ') : '';

  const totalStmt = env.DB.prepare('SELECT COUNT(*) AS n FROM partner_applications a' + whereSql);
  const totalRow = await totalStmt.bind.apply(totalStmt, args).first();

  /* 通过过的申请把 PIN 一起带出来，后台就能随时复制话术给网红，不用另开一张表查 */
  const listStmt = env.DB.prepare(
    'SELECT a.*, p.pin AS partner_pin, p.commission_pct AS partner_pct ' +
      'FROM partner_applications a LEFT JOIN partners p ON p.id = a.partner_id' +
      whereSql +
      ' ORDER BY a.id DESC LIMIT ? OFFSET ?'
  );
  const rows = await listStmt.bind.apply(listStmt, args.concat([limit, offset])).all();

  const countRows = await env.DB.prepare(
    'SELECT status, COUNT(*) AS n FROM partner_applications GROUP BY status'
  ).all();

  const counts = { new: 0, contacted: 0, approved: 0, rejected: 0 };
  ((countRows && countRows.results) || []).forEach((r) => {
    counts[r.status] = Number(r.n) || 0;
  });

  return json({
    ok: true,
    total: (totalRow && Number(totalRow.n)) || 0,
    counts: counts,
    rows: (rows && rows.results) || [],
  });
}

/* ---------------- 改状态 / 备注 ---------------- */

export async function onRequestPatch(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();
  await ensureApplicationSchema(env);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const id = Number(body && body.id);
  if (!id) return json({ ok: false, error: 'need_id' }, 422);

  const sets = [];
  const args = [];
  if (body.status != null) {
    const st = normAppStatus(body.status);
    sets.push('status = ?');
    args.push(st);
    /* 一进终态就记审核时间，方便后台按时间回看 */
    if (st === 'approved' || st === 'rejected') {
      sets.push("reviewed_at = ?");
      args.push(new Date().toISOString());
    }
  }
  if (body.admin_note != null) {
    sets.push('admin_note = ?');
    args.push(clean(body.admin_note, 600));
  }
  /* 老申请/填错轨道的申请：通过前可直接改轨道，不必拒掉重提 */
  if (body.track != null) {
    sets.push('track = ?');
    args.push(normAppTrack(body.track));
  }
  if (!sets.length) return json({ ok: false, error: 'nothing_to_update' }, 422);

  args.push(id);
  const stmt = env.DB.prepare(
    'UPDATE partner_applications SET ' + sets.join(', ') + ' WHERE id = ?'
  );
  await stmt.bind.apply(stmt, args).run();

  return json({ ok: true, id: id });
}

/* ---------------- 通过并建码 ---------------- */

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!adminKeyOk(request, env)) return unauthorized();
  if (!env.DB) return noDb();

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  const id = Number(body && body.id);
  if (!id) return json({ ok: false, error: 'need_id' }, 422);
  if (clean(body.action, 20) !== 'approve') {
    return json({ ok: false, error: 'bad_action' }, 422);
  }

  await ensureApplicationSchema(env);
  await ensurePartnerSchema(env);

  const app = await env.DB.prepare('SELECT * FROM partner_applications WHERE id = ?')
    .bind(id)
    .first();
  if (!app) return json({ ok: false, error: 'not_found' }, 404);

  /* 已经建过码：直接把现有结果还回去，不重复建 */
  if (Number(app.partner_id) > 0) {
    const p = await env.DB.prepare('SELECT id, code, pin, track, commission_pct FROM partners WHERE id = ?')
      .bind(app.partner_id)
      .first();
    if (p && p.id) {
      const isB2B = p.track && p.track !== 'affiliate';
      return json({
        ok: true,
        id: Number(p.id),
        code: p.code,
        pin: p.pin,
        track: p.track || 'affiliate',
        pct: Number(p.commission_pct) || 0,
        link: isB2B
          ? 'https://eddytrading.com/?acct=' + encodeURIComponent(p.code) + '&track=' + encodeURIComponent(p.track)
          : 'https://eddytrading.com/?pf=' + p.code,
        reused: true,
        text: isB2B
          ? messageForB2B(app, p.code, p.track)
          : messageFor(app, p.code, p.pin, Number(p.commission_pct) || DEFAULT_PCT),
      });
    }
  }

  /* 1) pf 码：先按昵称推，撞了就加 -2 -3 */
  let base = normCode(clean(body.code, 24)) || suggestCode(app.name, app.id);
  let code = base;
  for (let i = 2; i <= 30; i++) {
    const dup = await env.DB.prepare('SELECT id FROM partners WHERE code = ?').bind(code).first();
    if (!dup || !dup.id) break;
    code = base + '-' + i;
  }
  const dupFinal = await env.DB.prepare('SELECT id FROM partners WHERE code = ?').bind(code).first();
  if (dupFinal && dupFinal.id) return json({ ok: false, error: 'code_exists' }, 409);

  /* 2) 轨道与佣金：申请表选的 track 决定建什么码；B2B 恒 0% 返佣 */
  const pin = clean(body.pin, 4).replace(/\D/g, '').slice(0, 4) || makePin();
  const track = normAppTrack(app.track);
  const isB2B = track !== 'affiliate';
  const pct = isB2B ? 0 : (body.commission_pct == null ? DEFAULT_PCT : normPct(body.commission_pct));

  /* 3) 写 partners */
  const now = new Date().toISOString();
  const noteBits = [];
  if (app.company) noteBits.push('Company: ' + app.company);
  if (app.shop_url) noteBits.push('Shop: ' + app.shop_url);
  if (app.monthly_volume) noteBits.push('Est. monthly volume: ' + app.monthly_volume);
  if (app.handle) noteBits.push((PLATFORM_LABEL[app.platform] || app.platform) + ' ' + app.handle);
  if (app.followers) noteBits.push(FOLLOWER_LABEL[app.followers] || app.followers);
  if (app.audience) noteBits.push(app.audience);
  if (app.focus) noteBits.push(FOCUS_LABEL[app.focus] || app.focus);
  if (app.pitch) noteBits.push(app.pitch.slice(0, 200));
  if (app.contact) noteBits.push('联系：' + app.contact);
  const note = ('来自合作申请 #' + app.id + ' ｜ ' + noteBits.join(' ｜ ')).slice(0, 600);

  const pcols = [
    'code', 'name', 'platform', 'handle', 'country',
    'track', 'commission_pct', 'first_order_fixed', 'first_gift',
    'pin', 'status', 'note', 'created_at', 'updated_at',
  ];
  const pvals = [
    code,
    app.name || '',
    PLATFORM_LABEL[app.platform] || app.platform || '',
    app.handle || '',
    '',
    track,
    pct,
    0,
    '',
    pin,
    'active',
    note,
    now,
    now,
  ];
  const pstmt = env.DB.prepare(
    'INSERT INTO partners (' + pcols.join(',') + ') VALUES (' + pcols.map(() => '?').join(',') + ')'
  );
  const pres = await pstmt.bind.apply(pstmt, pvals).run();
  const partnerId = (pres && pres.meta && pres.meta.last_row_id) || 0;

  /* 4) 回填申请行 */
  const ustmt = env.DB.prepare(
    "UPDATE partner_applications SET status = 'approved', partner_id = ?, partner_code = ?, reviewed_at = ? WHERE id = ?"
  );
  await ustmt.bind(partnerId, code, now, app.id).run();

  const link = isB2B
    ? 'https://eddytrading.com/?acct=' + encodeURIComponent(code) + '&track=' + encodeURIComponent(track)
    : 'https://eddytrading.com/?pf=' + code;

  /* 5) 互斥规则：同一个人开新账户后，旧账户自动作废（不写进客户话术） */
  const revoked = await revokePreviousAccounts(env, app, code, partnerId);

  return json({
    ok: true,
    id: partnerId,
    code: code,
    pin: pin,
    track: track,
    pct: pct,
    link: link,
    dash: isB2B ? '' : 'https://eddytrading.com/partner.html',
    text: isB2B ? messageForB2B(app, code, track) : messageFor(app, code, pin, pct),
    revoked: revoked,
  });
}

/**
 * 2026-12-29 Eddy 定：Affiliate Program 与 B2B account 二选一；
 * B2B 内 Reselling 与 Dropshipping 也二选一。同一联系方式/邮箱的新申请通过后，
 * 名下所有旧伙伴账户自动归档（status = archived），旧链接立即失效。
 * 只写后台，不出现在发给客户的话术里。
 */
async function revokePreviousAccounts(env, app, newCode, excludePartnerId) {
  const keys = [];
  const contact = clean(app.contact, 120);
  const email = clean(app.email, 120).toLowerCase();
  if (contact) keys.push(contact);
  if (email && email !== contact) keys.push(email);
  if (!keys.length) return [];

  const skipId = Number(excludePartnerId) || 0;
  const ids = new Set();
  for (const k of keys) {
    const r1 = await env.DB.prepare(
      "SELECT partner_id FROM partner_applications WHERE status = 'approved' " +
      "AND partner_id > 0 AND id != ? AND (contact = ? OR (email != '' AND lower(email) = ?))"
    )
      .bind(app.id, k, k)
      .all()
      .catch(() => null);
    ((r1 && r1.results) || []).forEach((row) => ids.add(Number(row.partner_id)));

    /* 排除本次刚建的新账户，否则 note 里的联系方式会把新账户自己归档 */
    const r2 = await env.DB.prepare('SELECT id FROM partners WHERE note LIKE ? AND id != ?')
      .bind('%联系：' + k + '%', skipId)
      .all()
      .catch(() => null);
    ((r2 && r2.results) || []).forEach((row) => ids.add(Number(row.id)));
  }

  const revoked = [];
  const now = new Date().toISOString();
  for (const pid of ids) {
    if (!pid || pid === skipId) continue;
    const row = await env.DB.prepare('SELECT id, code, status, note FROM partners WHERE id = ?')
      .bind(pid)
      .first()
      .catch(() => null);
    if (!row || row.status === 'archived') continue;
    const note = String(row.note || '').slice(0, 560) + ' ｜已作废：新账户 ' + newCode + ' 开通';
    await env.DB.prepare(
      "UPDATE partners SET status = 'archived', note = ?, updated_at = ? WHERE id = ? AND status != 'archived'"
    )
      .bind(note, now, pid)
      .run()
      .catch(() => {});
    if (row.code) revoked.push(row.code);
  }
  return revoked;
}

/** B2B 账户开通话术：阶梯价走账户链接，不叠 10% 返佣 */
function messageForB2B(app, code, track) {
  const name = (app && app.name) || 'there';
  const mode = track === 'dropship'
    ? 'Your account tier is based on paid units accumulated during the calendar month — it resets on the 1st of each month.'
    : 'Your account tier is based on the quantity in each single order.';
  return [
    'Hi ' + name + ', your B2B account is ready 🎉',
    '',
    'Your account code: ' + code,
    'Your account link: https://eddytrading.com/?acct=' + encodeURIComponent(code) + '&track=' + encodeURIComponent(track),
    'Please keep this link for your own use — do not share it with end customers.',
    '',
    'How it works:',
    '· Public catalogue prices stay the same for everyone; your link unlocks account-only tier pricing inside your account.',
    '· ' + mode,
    '· Tiers at 12 / 48 / 144 pcs — perfumes, watches, bags & home appliances: −10% / −15% / −20%; all other products: −3% / −5% / −10%. Below the threshold, standard price applies.',
    '· Send us the product, quantity and shipping address; we confirm goods + freight, then pack and ship (neutral packing available for dropship).',
  ].join('\n');
}

/** 通过后直接可粘贴给网红的一段英文话术 */
function messageFor(app, code, pin, pct) {
  const name = (app && app.name) || 'there';
  const rate = Number(pct) || DEFAULT_PCT;
  return [
    'Hi ' + name + ', you are in 🎉',
    '',
    'Your affiliate code: ' + code,
    'Your link: https://eddytrading.com/?pf=' + code,
    'Your PIN: ' + pin + '  →  see your earnings any time at https://eddytrading.com/partner',
    '',
    'How it works:',
    '· ' + rate + '% of the product value on end-customer orders placed directly on eddytrading.com through your link — shipping never counted.',
    '· The click is tracked for 30 days — post once, it keeps working for a month.',
    '· Paid monthly by bank transfer or Wise, once your total reaches €100.',
    '· Same retail prices as everyone else sees. The commission comes from us, not from your audience.',
    '· If you buy to resell or dropship, ask us for a B2B account instead.',
    '',
    'We handle stock, packing, shipping, customs and after-sales. You post, we deliver.',
  ].join('\n');
}
