/**
 * functions/_lib/quotes.js —— 网站报价单（购物车清单）的存储与导出
 *
 * 为什么要有这张表：
 *   以前网站是纯静态的，客户在购物车拼的清单只存在他自己浏览器里。
 *   链接发出去、客户点没点、要不要货 —— 商家这边完全不知道。
 *   这张表把「客户点了 Pay on Alipay」这件事落库，后台就能查看 / 筛选 / 导出。
 *
 * 设计要点：
 *   · ref    = 清单指纹（前端 Q-YYYYMMDD-XXXX），同一份清单同一天永远同号
 *   · cid    = 浏览器匿名 ID（localStorage），用来区分「不同的人拼了同一份清单」
 *   · 唯一键 (ref, cid)：同一个人反复点不会刷出一堆重复单，只累加 hits
 *   · items_json 存整份清单快照，商品下架也不会丢
 */

import { clean, nowIso, json } from './leads.js';

export const QUOTE_STATUSES = ['new', 'quoted', 'won', 'lost'];

export const QUOTE_STATUS_LABEL = {
  new: '新清单',
  quoted: '已报价',
  won: '已成交',
  lost: '已放弃',
};

/* ---------------- 建表 ---------------- */

let schemaReady = null;

export async function ensureQuoteSchema(env) {
  if (!env || !env.DB) throw new Error('no_db');
  if (!schemaReady) {
    schemaReady = (async () => {
      await env.DB.exec(
        'CREATE TABLE IF NOT EXISTS quotes (' +
          'id INTEGER PRIMARY KEY AUTOINCREMENT,' +
          "ref TEXT NOT NULL DEFAULT ''," +
          "cid TEXT NOT NULL DEFAULT ''," +
          "created_at TEXT NOT NULL," +
          "updated_at TEXT NOT NULL," +
          "status TEXT NOT NULL DEFAULT 'new'," +
          "currency TEXT NOT NULL DEFAULT 'USD'," +
          'items_total REAL NOT NULL DEFAULT 0,' +
          'est_total REAL NOT NULL DEFAULT 0,' +
          'n_items INTEGER NOT NULL DEFAULT 0,' +
          'units INTEGER NOT NULL DEFAULT 0,' +
          "items_json TEXT NOT NULL DEFAULT '[]'," +
          "country TEXT NOT NULL DEFAULT ''," +
          "phone TEXT NOT NULL DEFAULT ''," +
          "address TEXT NOT NULL DEFAULT ''," +
          "email TEXT NOT NULL DEFAULT ''," +
          "lang TEXT NOT NULL DEFAULT ''," +
          "page TEXT NOT NULL DEFAULT ''," +
          "referrer TEXT NOT NULL DEFAULT ''," +
          "ua TEXT NOT NULL DEFAULT ''," +
          "ip_hash TEXT NOT NULL DEFAULT ''," +
          'hits INTEGER NOT NULL DEFAULT 1,' +
          'pay_views INTEGER NOT NULL DEFAULT 0,' +
          "admin_note TEXT NOT NULL DEFAULT ''" +
          ')'
      );
      /* 老表补列：已有 quotes 表没有 phone，幂等迁移，重复执行报 duplicate 就忽略 */
      try {
        await env.DB.exec("ALTER TABLE quotes ADD COLUMN phone TEXT NOT NULL DEFAULT ''");
      } catch (e) {
        if (!/duplicate column/i.test(String(e && e.message))) throw e;
      }
      /* 2026-12-12：收货地址，支付页新表单写入 */
      try {
        await env.DB.exec("ALTER TABLE quotes ADD COLUMN address TEXT NOT NULL DEFAULT ''");
      } catch (e) {
        if (!/duplicate column/i.test(String(e && e.message))) throw e;
      }
      /* 2026-12-12：支付页表单的 email（选填） */
      try {
        await env.DB.exec("ALTER TABLE quotes ADD COLUMN email TEXT NOT NULL DEFAULT ''");
      } catch (e) {
        if (!/duplicate column/i.test(String(e && e.message))) throw e;
      }
      await env.DB.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_quotes_key ON quotes(ref, cid)');
      await env.DB.exec('CREATE INDEX IF NOT EXISTS idx_quotes_created ON quotes(created_at)');
      await env.DB.exec('CREATE INDEX IF NOT EXISTS idx_quotes_status ON quotes(status)');
      await env.DB.exec('CREATE INDEX IF NOT EXISTS idx_quotes_ip ON quotes(ip_hash)');
    })().catch((e) => {
      schemaReady = null;
      throw e;
    });
  }
  return schemaReady;
}

/* ---------------- 入参清洗 ---------------- */

/** 报价号只允许 Q-YYYYMMDD-XXXX 这类安全字符，防止有人往里塞脚本或超长串 */
export function normRef(v) {
  const s = String(v || '').trim().toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9\-_]{3,39}$/.test(s)) return '';
  return s;
}

/** 浏览器匿名 ID：只留十六进制/短横线 */
export function normCid(v) {
  return String(v || '').replace(/[^a-z0-9\-]/gi, '').slice(0, 40).toLowerCase();
}

/** 主要贸易市场的号码号段规则（national number 部分，不含国家码）。
    与 pay.html 前端 CC_RULES 保持一致；未收录的国家码走宽松规则（8~15 位）。 */
const CC_RULES = {
  '1': /^[2-9]\d{9}$/, '7': /^[349]\d{9}$/, '20': /^1[0-2]\d{8}$/, '27': /^[1-8]\d{8}$/,
  '30': /^6\d{9}$/, '31': /^6\d{8}$/, '32': /^4\d{8}$/, '33': /^[67]\d{8}$/,
  '34': /^[679]\d{8}$/, '36': /^[237]\d{8}$/, '39': /^3\d{8,9}$/, '40': /^7\d{8}$/,
  '41': /^7\d{8}$/, '43': /^6\d{8,10}$/, '44': /^7\d{9}$/, '45': /^[2-9]\d{7}$/,
  '46': /^7\d{8}$/, '47': /^[49]\d{7}$/, '48': /^[5-8]\d{8}$/, '49': /^1[5-7]\d{8,9}$/,
  '212': /^6\d{8}$/, '234': /^[789]\d{9}$/, '254': /^[17]\d{8}$/,
  '351': /^[29]\d{8}$/, '352': /^6\d{8}$/, '353': /^8\d{8}$/, '358': /^4\d{7,9}$/,
  '370': /^6\d{7}$/, '371': /^2\d{7}$/, '372': /^[3-5]\d{6,7}$/, '380': /^[679]\d{8}$/,
  '385': /^9\d{8}$/, '386': /^[3-7]\d{7}$/, '420': /^[67]\d{8}$/, '421': /^9\d{8}$/,
  '51': /^9\d{8}$/, '52': /^[1-9]\d{9}$/, '55': /^[1-9]{2}9\d{8}$/, '56': /^9\d{8}$/, '57': /^3\d{9}$/,
  '60': /^1\d{8,9}$/, '61': /^4\d{8}$/, '62': /^8\d{8,11}$/, '63': /^9\d{9}$/,
  '64': /^2\d{7,9}$/, '65': /^[89]\d{7}$/, '66': /^[689]\d{8}$/,
  '81': /^[789]0\d{8}$/, '82': /^1\d{8,9}$/, '84': /^[35789]\d{8}$/, '86': /^1[3-9]\d{9}$/,
  '90': /^5\d{9}$/, '91': /^[6-9]\d{9}$/, '92': /^3\d{9}$/, '94': /^7\d{8}$/,
  '880': /^1\d{9}$/, '965': /^[569]\d{7}$/, '966': /^5\d{8}$/, '968': /^[79]\d{7}$/,
  '971': /^5\d{8}$/, '972': /^5\d{8}$/, '973': /^3\d{7}$/, '974': /^[3-7]\d{7}$/,
};

/** true=通过 / false=国家码已收录但号段不符 / null=国家码未收录 */
function checkNational(d) {
  let hit = false;
  for (let len = 3; len >= 1; len--) {
    if (d.length <= len + 5) continue;
    const cc = d.slice(0, len);
    if (!Object.prototype.hasOwnProperty.call(CC_RULES, cc)) continue;
    hit = true;
    if (CC_RULES[cc].test(d.slice(len))) return true;
  }
  return hit ? false : null;
}

/** WhatsApp 号码：必须带国家码 +；按国家码校验号段（挡住 +86 265816816 这类）；
    未收录国家码走 8~15 位宽松规则；拒绝全相同/纯顺序。与付款页前端一致。 */
export function normPhone(v) {
  const s = String(v || '').trim();
  if (s.charAt(0) !== '+') return '';
  const d = s.slice(1).replace(/\D/g, '');
  if (d.length < 8 || d.length > 15) return '';
  if (d.charAt(0) === '0') return '';
  if (/^(\d)\1+$/.test(d)) return '';
  let up = true, down = true;
  for (let i = 1; i < d.length; i++) {
    const df = Number(d.charAt(i)) - Number(d.charAt(i - 1));
    if (df !== 1) up = false;
    if (df !== -1) down = false;
  }
  if (up || down) return '';
  if (checkNational(d) === false) return '';
  return '+' + d;
}

export function normCurrency(v) {
  const s = String(v || '').trim().toUpperCase();
  return /^[A-Z]{3}$/.test(s) ? s : 'USD';
}

export function num(v, max) {
  const n = Number(v);
  if (!isFinite(n) || n < 0) return 0;
  const lim = max == null ? 100000000 : max;
  return Math.round(Math.min(n, lim) * 100) / 100;
}

/** 阶梯价折扣系数：夹在 0.01~1，非法/缺省按 1（无折扣） */
function clampFactor(v) {
  const n = Number(v);
  if (!isFinite(n) || n <= 0 || n > 1) return 1;
  return Math.round(n * 1000) / 1000;
}

/** 清单条目：只留需要的字段，剪断超长值 */
export function cleanItems(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const it of raw.slice(0, 60)) {
    if (!it || typeof it !== 'object') continue;
    const name = clean(it.name, 160);
    if (!name) continue;
    out.push({
      name: name,
      variant: clean(it.variant, 80),
      brand: clean(it.brand, 60),
      model: clean(it.model, 60),
      qty: Math.max(1, Math.min(Number(it.qty) || 1, 100000)),
      price: clean(it.price, 30),
      id: clean(it.id, 80),
      unitPrice: clean(it.unitPrice, 30),
      lineTotal: clean(it.lineTotal, 30),
      factor: clampFactor(it.factor),
    });
  }
  return out;
}

/* ---------------- CSV ---------------- */

function csvCell(v) {
  const s = v == null ? '' : String(v);
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

/** 明细商品小计（不含运费）：优先用折后 lineTotal，退回 单价×数量。
 *  不能用 items_total —— 付款页补明细时曾把它写成含运费总额，字段不可信。 */
export function goodsSumFromItems(items) {
  let s = 0;
  for (const it of items || []) {
    const lt = numberFromPrice(it.lineTotal);
    if (lt != null && lt > 0) { s += lt; continue; }
    const pv = numberFromPrice(it.price);
    if (pv != null) s += pv * (Number(it.qty) || 0);
  }
  return Math.round(s * 100) / 100;
}

/** 汇总表：一行 = 一张报价单 */
export function quotesSummaryCsv(rows) {
  const head = [
    '报价号', '时间', '更新时间', '状态', '币种',
    '商品小计', '估算总额', '品项数', '总件数',
    '目的国', 'WhatsApp', '邮箱', '收货地址', '查看次数', '付款页打开', '清单', '备注',
  ];
  const out = [head.join(',')];
  for (const r of rows) {
    let items = [];
    try { items = JSON.parse(r.items_json || '[]'); } catch (e) {}
    const list = items
      .map((it) => (it.qty || 1) + '× ' + it.name + (it.variant ? ' (' + it.variant + ')' : ''))
      .join(' | ');
    out.push([
      r.ref,
      r.created_at,
      r.updated_at,
      QUOTE_STATUS_LABEL[r.status] || r.status,
      r.currency,
      goodsSumFromItems(items),
      r.est_total,
      r.n_items,
      r.units,
      r.country,
      r.phone || '',
      r.email || '',
      r.address || '',
      r.hits,
      r.pay_views,
      list,
      r.admin_note,
    ].map(csvCell).join(','));
  }
  return '\ufeff' + out.join('\r\n') + '\r\n';
}

/** 明细表：一行 = 一个品项（直接往订单/ERP 里导） */
export function quotesDetailCsv(rows) {
  const head = [
    '报价号', '时间', '状态', '币种', '序号',
    '产品名称', '规格', '品牌', '型号', '数量', '单价', '行小计', '产品ID',
  ];
  const out = [head.join(',')];
  for (const r of rows) {
    let items = [];
    try { items = JSON.parse(r.items_json || '[]'); } catch (e) {}
    if (!items.length) {
      out.push([
        r.ref, r.created_at, QUOTE_STATUS_LABEL[r.status] || r.status,
        r.currency, '', '(清单为空)', '', '', '', '', '', '', '',
      ].map(csvCell).join(','));
      continue;
    }
    items.forEach((it, i) => {
      const pv = numberFromPrice(it.price);
      out.push([
        r.ref,
        r.created_at,
        QUOTE_STATUS_LABEL[r.status] || r.status,
        r.currency,
        i + 1,
        it.name,
        it.variant,
        it.brand,
        it.model,
        it.qty,
        it.price,
        pv == null ? '' : Math.round(pv * it.qty * 100) / 100,
        it.id,
      ].map(csvCell).join(','));
    });
  }
  return '\ufeff' + out.join('\r\n') + '\r\n';
}

/** 从 "€12.50" / "$18" 这种字符串里取数字 */
export function numberFromPrice(s) {
  const m = String(s == null ? '' : s).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  if (!m) return null;
  const n = Number(m[0]);
  return isFinite(n) ? n : null;
}

export { json };
