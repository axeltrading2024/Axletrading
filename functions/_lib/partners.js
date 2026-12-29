/**
 * functions/_lib/partners.js —— 分销伙伴（网红）与合作佣金的数据层
 *
 * 为什么单独一张表：
 *   quotes 里原有的 ref 是「清单指纹」（Q-日期-四位），跟网红码完全是两回事。
 *   网红码必须独立：一个人可以有很多张清单，一张清单也可能被多个人打开。
 *   混用会把账算串，所以这里另起 partners 表，用 code（pf 码）作为唯一键。
 *
 * 归因规则（与前端约定）：
 *   · 客户点 ?pf=anna 进站 → 前端把 anna 存 localStorage，30 天有效
 *   · 之后 30 天内首次提交清单时带上 pf → 这条单记 partner_code = anna，并快照当时的比例
 *   · 已有 partner_code 的单不再被覆盖（首次归因优先），避免一个人被多个网红分账
 *   · 客户在 WhatsApp 里说「Anna 介绍的」→ 后台手动指认来源，同样快照比例
 *
 * 佣金规则：
 *   · 基座统一用 items_total（商品货值），不含运费 —— 运费不是我们的收入
 *   · 首单若设了 first_order_fixed（如 €15），该网红的「第一张成交单」用固定额
 *   · 其余按 commission_pct 计算
 *   · 比例在归因那一刻快照进单里（commission_pct 字段），以后改比例不影响历史账
 *
 * 佣金状态：
 *   none 未成交 / pending 成交待付 / settled 已付 / void 作废（退款、退单）
 */

import { clean, nowIso, json, safeEqual } from './leads.js';

export const PARTNER_STATUSES = ['active', 'paused', 'archived'];

/** 账户轨道：affiliate 才有返佣；wholesale / dropship 只走账户阶梯价，佣金恒 0 */
export const PARTNER_TRACKS = ['affiliate', 'wholesale', 'dropship'];
export const PARTNER_TRACK_LABEL = {
  affiliate: 'Affiliate · 返佣',
  wholesale: 'Reselling · 转售账户（单笔数量）',
  dropship: 'Dropship · 代发账户（月度累计）',
};

/** 北京时间（UTC+8）月份键 YYYY-MM，月度累计档位次月 1 日归零 */
export function bjMonthKey(d) {
  const dt = d ? new Date(d) : new Date();
  return new Date(dt.getTime() + 8 * 3600000).toISOString().slice(0, 7);
}

export function normTrack(v) {
  const s = clean(v, 20).toLowerCase();
  return PARTNER_TRACKS.indexOf(s) > -1 ? s : 'affiliate';
}

export const PARTNER_STATUS_LABEL = {
  active: '合作中',
  paused: '已暂停',
  archived: '已归档',
};

export const COMMISSION_STATUSES = ['none', 'pending', 'settled', 'void'];

export const COMMISSION_STATUS_LABEL = {
  none: '未成交',
  pending: '待结算',
  settled: '已结算',
  void: '已作废',
};

/** 佣金比例上下限：25% 毛利下超过 7.5% 就吃掉三成毛利，这里硬顶到 15% 防手误 */
export const PCT_MIN = 0;
export const PCT_MAX = 15;

/* ---------------- 建表 ---------------- */

let partnerSchemaReady = null;

export async function ensurePartnerSchema(env) {
  if (!env || !env.DB) throw new Error('no_db');
  if (!partnerSchemaReady) {
    partnerSchemaReady = (async () => {
      await env.DB.exec(
        'CREATE TABLE IF NOT EXISTS partners (' +
          'id INTEGER PRIMARY KEY AUTOINCREMENT,' +
          "code TEXT NOT NULL DEFAULT ''," +
          "name TEXT NOT NULL DEFAULT ''," +
          "platform TEXT NOT NULL DEFAULT ''," +
          "handle TEXT NOT NULL DEFAULT ''," +
          "country TEXT NOT NULL DEFAULT ''," +
          'commission_pct REAL NOT NULL DEFAULT 10,' +
          'first_order_fixed REAL NOT NULL DEFAULT 0,' +
          "first_gift TEXT NOT NULL DEFAULT ''," +
          "pin TEXT NOT NULL DEFAULT ''," +
          "status TEXT NOT NULL DEFAULT 'active'," +
          "note TEXT NOT NULL DEFAULT ''," +
          "created_at TEXT NOT NULL," +
          "updated_at TEXT NOT NULL" +
          ')'
      );
      await env.DB.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_partners_code ON partners(code)');
      await env.DB.exec('CREATE INDEX IF NOT EXISTS idx_partners_status ON partners(status)');

      /* partners 补列：表可能是在没有这些字段的版本建好的，幂等补上 */
      const pCols = [
        ["first_gift", "TEXT NOT NULL DEFAULT ''"],
        ["pin", "TEXT NOT NULL DEFAULT ''"],
        ["track", "TEXT NOT NULL DEFAULT 'affiliate'"],
        ["month_key", "TEXT NOT NULL DEFAULT ''"],
        ["month_units", "INTEGER NOT NULL DEFAULT 0"],
      ];
      for (const [name, type] of pCols) {
        try {
          await env.DB.exec('ALTER TABLE partners ADD COLUMN ' + name + ' ' + type);
        } catch (e) {
          if (!/duplicate column/i.test(String(e && e.message))) throw e;
        }
      }

      /* quotes 补归因字段：全部幂等，重复执行报 duplicate 就忽略 */
      const cols = [
        ["partner_code", "TEXT NOT NULL DEFAULT ''"],
        ["partner_name", "TEXT NOT NULL DEFAULT ''"],
        ["commission_pct", 'REAL NOT NULL DEFAULT 0'],
        ["commission_base", 'REAL NOT NULL DEFAULT 0'],
        ["commission_amt", 'REAL NOT NULL DEFAULT 0'],
        ["commission_status", "TEXT NOT NULL DEFAULT 'none'"],
        ["first_gift", "TEXT NOT NULL DEFAULT ''"],
        ["attributed_at", "TEXT NOT NULL DEFAULT ''"],
        ["acct_code", "TEXT NOT NULL DEFAULT ''"],
        ["acct_track", "TEXT NOT NULL DEFAULT ''"],
        ["acct_month_units", "INTEGER NOT NULL DEFAULT 0"],
      ];
      /* quotes 表在「没开报价功能」的环境里可能不存在（本地模拟器就是如此）。
         不存在就整段跳过，别为了补几个列把建伙伴的动作也拖挂。 */
      const hasQuotes = await env.DB.prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'quotes'"
      )
        .first()
        .catch(() => null);
      if (hasQuotes) {
        for (const [name, type] of cols) {
          try {
            await env.DB.exec('ALTER TABLE quotes ADD COLUMN ' + name + ' ' + type);
          } catch (e) {
            if (!/duplicate column/i.test(String(e && e.message))) throw e;
          }
        }
        await env.DB.exec(
          'CREATE INDEX IF NOT EXISTS idx_quotes_partner ON quotes(partner_code)'
        );
        await env.DB.exec(
          'CREATE INDEX IF NOT EXISTS idx_quotes_acct ON quotes(acct_code, status)'
        );
      }
    })().catch((e) => {
      partnerSchemaReady = null;
      throw e;
    });
  }
  return partnerSchemaReady;
}

/* ---------------- 入参清洗 ---------------- */

/** pf 码：小写字母数字与 - _，2~24 位。短一点方便口播、写进帖子里 */
export function normCode(v) {
  const s = String(v == null ? '' : v).trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9\-_]{1,23}$/.test(s)) return '';
  return s;
}

export function normPct(v) {
  const n = Number(v);
  if (!isFinite(n) || n < 0) return 0;
  return Math.round(Math.min(n, PCT_MAX) * 100) / 100;
}

/** 首单固定额：0 表示不启用固定额，走比例 */
export function normFixed(v) {
  const n = Number(v);
  if (!isFinite(n) || n < 0) return 0;
  return Math.round(Math.min(n, 500) * 100) / 100;
}

/**
 * 查询 PIN：严格 4 位数字。
 * 只用于「网红看自己的业绩」这道轻门槛——防的是同行随手翻到链接，不是防黑客。
 * 所以限流（见 /api/partner/stats）比 PIN 本身更关键。
 */
export function normPin(v) {
  const s = String(v == null ? '' : v).replace(/\D/g, '');
  return /^\d{4}$/.test(s) ? s : '';
}

/** 生成一个随机 4 位 PIN（不含 0000 这种太容易被猜到又被当默认值的） */
export function makePin() {
  let s = '';
  for (let i = 0; i < 4; i++) s += Math.floor(Math.random() * 10);
  if (s === '0000') s = '2580';
  return s;
}

/** 校验 PIN，用安全比较避免时序差异 */
export function pinOk(partner, pin) {
  if (!partner) return false;
  const stored = String(partner.pin || '');
  const given = normPin(pin);
  if (!stored || !given) return false;
  return safeEqual(stored, given);
}

export function normPartnerStatus(v) {
  const s = clean(v, 20);
  return PARTNER_STATUSES.indexOf(s) > -1 ? s : 'active';
}

export function normCommissionStatus(v) {
  const s = clean(v, 20);
  return COMMISSION_STATUSES.indexOf(s) > -1 ? s : 'none';
}

/* ---------------- 佣金计算 ---------------- */

/**
 * 算一张单的佣金。
 * @param partner    partners 表里的一行（可为 null = 无来源）
 * @param base       佣金基座，商品货值（不含运费）
 * @param isFirstWon 这个网红在此之前是否还没有成交单
 * @returns {amt, pct, mode}
 */
export function calcCommission(partner, base, isFirstWon) {
  const b = Number(base) || 0;
  if (!partner || b <= 0) return { amt: 0, pct: 0, mode: 'none' };

  /* 硬锁：B2B 批发/代发账户不拿返佣，即使有人误把 commission_pct 改高也一律算 0 */
  if (partner.track && partner.track !== 'affiliate') {
    return { amt: 0, pct: 0, mode: 'b2b_locked' };
  }

  const pct = normPct(partner.commission_pct);
  const fixed = normFixed(partner.first_order_fixed);

  /* 首单奖励：只在「还没成交过」且确实设了固定额时才启用 */
  if (isFirstWon && fixed > 0) {
    return { amt: Math.round(Math.min(fixed, b) * 100) / 100, pct: pct, mode: 'first_fixed' };
  }
  return { amt: Math.round(b * pct) / 100, pct: pct, mode: 'pct' };
}

/** 该网红在此单之前是否已有成交单（排除当前这一单） */
export async function hasWonBefore(env, code, excludeId) {
  const row = await env.DB.prepare(
    "SELECT COUNT(*) AS n FROM quotes WHERE partner_code = ? AND status = 'won' AND id != ?"
  )
    .bind(code, Number(excludeId) || 0)
    .first();
  return Number((row && row.n) || 0) > 0;
}

/** 专属链接：站点根 + ?pf=码 */
export function partnerLink(origin, code) {
  const o = String(origin || '').replace(/\/+$/, '');
  return o + '/?pf=' + encodeURIComponent(code);
}

/** B2B 账户专属链接：站点根 + ?acct=码 */
export function acctLink(origin, code) {
  const o = String(origin || '').replace(/\/+$/, '');
  return o + '/?acct=' + encodeURIComponent(code);
}

/* ---------------- 导出 ---------------- */

export { json };
