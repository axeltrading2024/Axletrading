/**
 * functions/_lib/applications.js —— 合作申请（招募落地页收上来的那份表）
 *
 * 为什么单独一张表，不塞进 leads：
 *   1) 字段完全不同。申请单要平台、账号、粉丝量、受众地区，这些塞进 leads
 *      的 product/category 里会把「品类统计」和「CSV 导出」搞脏。
 *   2) 生命周期不同。lead 走 新→已联系→已报价→成交；申请走 待审→已联系→已通过→已拒。
 *   3) 通过之后要落成一条正式的 partners 记录（带 pf 码和 PIN），得留 partner_id 回指。
 *
 * 所有 SQL 都走参数绑定，不拼字符串。
 */

import { clean, nowIso, isoAgo, sha256Hex, looksLikeContact } from './leads.js';

/* ---------------- 枚举 ---------------- */

export const APP_STATUSES = ['new', 'contacted', 'approved', 'rejected'];

/** 2026-12-29：单表单第一题选轨道；affiliate 拿 10% 返佣，wholesale/dropship 走 B2B 账户阶梯价 */
export const APP_TRACKS = ['affiliate', 'wholesale', 'dropship'];
export const APP_TRACK_LABEL = {
  affiliate: 'Affiliate · 返佣',
  wholesale: 'Reselling · 转售账户',
  dropship: 'Dropship · 代发账户',
};

export function normAppTrack(v) {
  const s = clean(v, 20).toLowerCase();
  return APP_TRACKS.indexOf(s) > -1 ? s : 'affiliate';
}

export const APP_STATUS_LABEL = {
  new: '待处理',
  contacted: '已联系',
  approved: '已通过',
  rejected: '已拒绝',
};

export const PLATFORMS = ['tiktok', 'instagram', 'youtube', 'other'];

export const PLATFORM_LABEL = {
  tiktok: 'TikTok',
  instagram: 'Instagram',
  youtube: 'YouTube',
  other: 'Other',
};

/** 粉丝量用档位而不是数字：网红填表耐心极短，下拉能省一半打字 */
export const FOLLOWER_BANDS = ['lt10k', '10k-50k', '50k-200k', '200k+', 'na'];

export const FOLLOWER_LABEL = {
  lt10k: 'Under 10K',
  '10k-50k': '10K – 50K',
  '50k-200k': '50K – 200K',
  '200k+': '200K+',
  na: 'Prefer not to say',
};

export const FOCUS_OPTIONS = ['watches', 'perfume', 'tech', 'mixed', 'other'];

export const FOCUS_LABEL = {
  watches: 'Watches',
  perfume: 'Perfume',
  tech: 'Tech & audio',
  mixed: 'Mixed / lifestyle',
  other: 'Other',
};

export function normPlatform(v) {
  const s = clean(v, 20).toLowerCase();
  return PLATFORMS.indexOf(s) > -1 ? s : 'other';
}

export function normBand(v) {
  const s = clean(v, 20).toLowerCase();
  return FOLLOWER_BANDS.indexOf(s) > -1 ? s : 'na';
}

export function normFocus(v) {
  const s = clean(v, 20).toLowerCase();
  return FOCUS_OPTIONS.indexOf(s) > -1 ? s : '';
}

export function normAppStatus(v) {
  const s = clean(v, 20);
  return APP_STATUSES.indexOf(s) > -1 ? s : 'new';
}

/* ---------------- 建表 ---------------- */

let appSchemaReady = null;

export async function ensureApplicationSchema(env) {
  if (!env || !env.DB) throw new Error('no_db');
  if (!appSchemaReady) {
    appSchemaReady = (async () => {
      await env.DB.exec(
        'CREATE TABLE IF NOT EXISTS partner_applications (' +
          'id INTEGER PRIMARY KEY AUTOINCREMENT,' +
          "created_at TEXT NOT NULL," +
          "status TEXT NOT NULL DEFAULT 'new'," +
          "name TEXT NOT NULL DEFAULT ''," +
          "contact_type TEXT NOT NULL DEFAULT 'whatsapp'," +
          "contact TEXT NOT NULL DEFAULT ''," +
          "email TEXT NOT NULL DEFAULT ''," +
          "country TEXT NOT NULL DEFAULT ''," +
          "platform TEXT NOT NULL DEFAULT 'other'," +
          "handle TEXT NOT NULL DEFAULT ''," +
          "followers TEXT NOT NULL DEFAULT 'na'," +
          "audience TEXT NOT NULL DEFAULT ''," +
          "focus TEXT NOT NULL DEFAULT ''," +
          "pitch TEXT NOT NULL DEFAULT ''," +
          "lang TEXT NOT NULL DEFAULT ''," +
          "page TEXT NOT NULL DEFAULT ''," +
          "referrer TEXT NOT NULL DEFAULT ''," +
          "ua TEXT NOT NULL DEFAULT ''," +
          "ip_hash TEXT NOT NULL DEFAULT ''," +
          "admin_note TEXT NOT NULL DEFAULT ''," +
          'partner_id INTEGER NOT NULL DEFAULT 0,' +
          "partner_code TEXT NOT NULL DEFAULT ''," +
          "reviewed_at TEXT NOT NULL DEFAULT ''" +
          ')'
      );
      await env.DB.exec(
        'CREATE INDEX IF NOT EXISTS idx_pa_created ON partner_applications(created_at)'
      );
      await env.DB.exec(
        'CREATE INDEX IF NOT EXISTS idx_pa_status ON partner_applications(status)'
      );
      await env.DB.exec(
        'CREATE INDEX IF NOT EXISTS idx_pa_ip ON partner_applications(ip_hash)'
      );
      /* 单表单轨道与 B2B 字段：老表幂等补列 */
      const cols = [
        ["track", "TEXT NOT NULL DEFAULT 'affiliate'"],
        ["company", "TEXT NOT NULL DEFAULT ''"],
        ["shop_url", "TEXT NOT NULL DEFAULT ''"],
        ["monthly_volume", "TEXT NOT NULL DEFAULT ''"],
      ];
      for (const [name, type] of cols) {
        try {
          await env.DB.exec('ALTER TABLE partner_applications ADD COLUMN ' + name + ' ' + type);
        } catch (e) {
          if (!/duplicate column/i.test(String(e && e.message))) throw e;
        }
      }
    })().catch((e) => {
      appSchemaReady = null;
      throw e;
    });
  }
  return appSchemaReady;
}

/* ---------------- 限流 ---------------- */

/** 申请比询价更稀有：同 IP 10 分钟 3 条就够拦机器人了 */
export const LIMIT_PER_IP = 3;
export const LIMIT_WINDOW_SEC = 600;

export async function ipGuard(env, request) {
  const ip = request.headers.get('cf-connecting-ip') || '';
  if (!ip) return { hash: '', limited: false };
  const hash = await sha256Hex(ip + (env.IP_SALT || 'eddysupply'));
  const hit = await env.DB.prepare(
    'SELECT COUNT(*) AS n FROM partner_applications WHERE ip_hash = ? AND created_at > ?'
  )
    .bind(hash, isoAgo(LIMIT_WINDOW_SEC))
    .first();
  return { hash: hash, limited: !!hit && Number(hit.n) >= LIMIT_PER_IP };
}

/* ---------------- 申请单清洗 ---------------- */

/**
 * 校验并整理一条申请。
 * @returns {{ ok:boolean, error?:string, data?:object }}
 */
export function buildApplication(body, request) {
  const name = clean(body.name, 80);
  const contact = clean(body.contact, 120);
  const email = clean(body.email, 120);

  if (name.length < 1) return { ok: false, error: 'need_name' };
  /* 联系方式：WhatsApp 必填且要像号码；邮箱栏填了就得像邮箱 */
  if (!looksLikeContact(contact)) return { ok: false, error: 'need_contact' };
  /* 2026-12-29 Eddy 定：所有合作申请 email 必填，便于后续身份识别与互斥作废 */
  if (!email) return { ok: false, error: 'need_email' };
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
    return { ok: false, error: 'bad_email' };
  }

  const handle = clean(body.handle, 80);
  let pitch = clean(body.pitch, 1000);
  const track = normAppTrack(body.track);
  const company = clean(body.company, 120);
  const shopUrl = clean(body.shop_url || body.shopUrl, 200);
  const monthlyVolume = clean(body.monthly_volume || body.monthlyVolume, 80);

  /* B2B 申请把关键字段也写进自我介绍开头，后台旧版卡片无需改版即可看到 */
  if (track !== 'affiliate') {
    const bits = [];
    if (company) bits.push('Company: ' + company);
    if (shopUrl) bits.push('Shop: ' + shopUrl);
    if (monthlyVolume) bits.push('Est. monthly volume: ' + monthlyVolume);
    const head = '[' + (track === 'dropship' ? 'Dropship B2B' : 'Reselling B2B') + ']' +
      (bits.length ? ' ' + bits.join(' | ') : '');
    pitch = pitch ? head + '\n' + pitch : head;
  }

  const data = {
    created_at: nowIso(),
    status: 'new',
    track: track,
    company: company,
    shop_url: shopUrl,
    monthly_volume: monthlyVolume,
    name: name,
    contact_type: /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(contact) ? 'email' : 'whatsapp',
    contact: contact,
    email: email,
    country: clean(body.country, 60),
    platform: normPlatform(body.platform),
    handle: handle,
    followers: normBand(body.followers),
    audience: clean(body.audience, 120),
    focus: normFocus(body.focus),
    pitch: pitch,
    lang: clean(body.lang, 8),
    page: clean(body.page, 200),
    referrer: clean(request.headers.get('referer'), 300),
    ua: clean(request.headers.get('user-agent'), 300),
    ip_hash: '',
    admin_note: '',
    partner_id: 0,
    partner_code: '',
    reviewed_at: '',
  };
  return { ok: true, data: data };
}

/* ---------------- 邮件通知 ---------------- */

/**
 * 有新申请就发信（只在配了 RESEND_API_KEY + NOTIFY_TO 时）。
 * 发不出去不影响入库，调用处包了 try。
 */
export async function notifyApplication(env, a) {
  if (!env.RESEND_API_KEY || !env.NOTIFY_TO) return false;
  const platform = PLATFORM_LABEL[a.platform] || a.platform;
  const who = a.handle ? platform + ' ' + a.handle : platform;
  const lines = [
    '轨道：' + (APP_TRACK_LABEL[a.track] || 'Affiliate · 返佣'),
    '称呼：' + (a.name || '-'),
    '公司：' + (a.company || '-'),
    '店铺：' + (a.shop_url || '-'),
    '预计月量：' + (a.monthly_volume || '-'),
    '联系方式：' + (a.contact_type === 'email' ? '邮箱 ' : 'WhatsApp ') + a.contact,
    '邮箱：' + (a.email || '-'),
    '平台账号：' + who,
    '粉丝量：' + (FOLLOWER_LABEL[a.followers] || a.followers),
    '受众地区：' + (a.audience || '-'),
    '内容方向：' + (FOCUS_LABEL[a.focus] || '-'),
    '自我介绍：' + (a.pitch || '-'),
    '语言：' + (a.lang || '-'),
    '来源页：' + (a.page || '-'),
    '时间：' + a.created_at,
    '',
    '去后台处理：https://eddytrading.com/admin.html → 合作申请',
  ];
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: 'Bearer ' + env.RESEND_API_KEY,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: env.NOTIFY_FROM || 'EddySupply <onboarding@resend.dev>',
      to: [env.NOTIFY_TO],
      subject: '新合作申请[' + (APP_TRACK_LABEL[a.track] || 'Affiliate') + '] · ' + (a.name || '未填称呼') + ' · ' + who,
      text: lines.join('\n'),
    }),
  });
  return res.ok;
}

/* ---------------- 通过后建码 ---------------- */

/**
 * 由昵称推一个 pf 码：Anna K. → anna-k；中文/符号全部清掉后为空，就退回 app-<id>。
 * 只做建议，最终唯一性由 admin 接口去重。
 */
export function suggestCode(name, id) {
  let s = String(name || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 20);
  if (!s || s.length < 2) s = 'app-' + String(id || 0);
  if (!/^[a-z0-9][a-z0-9\-_]{1,23}$/.test(s)) s = 'app-' + String(id || 0);
  return s;
}

