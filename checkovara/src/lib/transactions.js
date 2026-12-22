/**
 * تراکنش‌های درآمد و هزینه — ثبت درآمدها و هزینه‌های دورهای (تکرارشونده) و
 * یک‌باره، با محاسبهٔ ارزش ماه جاری بر اساس ماه شمسی. چک‌ها طرف حساب یک‌باره‌اند
 * و در صفحهٔ چک‌ها لحاظ می‌شوند؛ این فایل همهٔ منطق تراکنش‌ها را محفوظ می‌کند.
 * جزییات با سرور (SDK پلتفرم) انجام می‌شود؛ بدون identity نوشتاری در دسترس نیست.
 */

import {
  createEntity,
  deleteEntity,
  listEntities,
  updateEntity,
  APP_ID,
} from "@/api/joorchin";
import { formatCompact } from "./format.js";
import {
  addDaysToKey,
  dateKey,
  jalaliMonthLength,
  parseDateKey,
  shiftJalaliMonth,
  todayKey,
  toGregorian,
  toJalali,
} from "./jalali.js";

const MAX_ROWS = 1000;
const AVERAGE_MONTH_DAYS = 30.44;

/** @typedef {'income'|'expense'} TransactionKind */
/** @typedef {'one-time'|'weekly'|'monthly'|'yearly'} Recurrence */

export const TRANSACTION_KINDS = /** @type {TransactionKind[]} */ (["income", "expense"]);
export const TRANSACTION_RECURRENCES = /** @type {Recurrence[]} */ ([
  "one-time",
  "weekly",
  "monthly",
  "yearly",
]);

export const KIND_META = {
  income: { label: "درآمد", plural: "درآمدها" },
  expense: { label: "هزینه", plural: "هزینه‌ها" },
};

export const RECURRENCE_LABELS = {
  "one-time": "یک‌باره",
  weekly: "هفتگی",
  monthly: "ماهانه",
  yearly: "سالانه",
};

/* -------------------------------------------------------------------------- */
/*  نرمال‌سازی شکل داده                                                        */
/* -------------------------------------------------------------------------- */

function normDate(value) {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  const parsed = new Date(value);
  if (!Number.isNaN(parsed.getTime())) return dateKey(parsed);
  return "";
}

/**
 * یک ردیف خام (از سرور یا فروشگاه محلی) را به شکل یکدست اپ تبدیل می‌کند.
 * @param {any} raw
 */
export function normalizeTransaction(raw) {
  const kind = raw?.kind === "expense" ? "expense" : "income";
  const recurrence = TRANSACTION_RECURRENCES.includes(raw?.recurrence)
    ? raw.recurrence
    : "one-time";
  return {
    id: String(raw?._id ?? raw?.id ?? ""),
    kind,
    recurrence,
    amount: Math.max(0, Math.round(Number(raw?.amount) || 0)),
    note: raw?.note ? String(raw.note) : "",
    date: normDate(raw?.date),
    createdAt: raw?.createdAt ?? raw?.created_at ?? null,
    updatedAt: raw?.updatedAt ?? raw?.updated_at ?? null,
  };
}

function toServerPayload(tx) {
  return {
    kind: tx.kind,
    recurrence: tx.recurrence,
    amount: tx.amount,
    date: tx.date,
    note: tx.note,
  };
}

/* -------------------------------------------------------------------------- */
/*  خواندن/نوشتن                                                                */
/* -------------------------------------------------------------------------- */

export function isLocalMode() { return false; }

function requireIdentity() {
  if (!APP_ID) throw new Error("برای ذخیره تراکنش، ابتدا برنامه را در جورچین راه‌اندازی کنید.");
}

export async function fetchTransactions() {
  if (!APP_ID) return [];
  const rows = await listEntities("transaction", { limit: MAX_ROWS });
  return rows.map(normalizeTransaction).filter((t) => t.id);
}

export async function saveTransaction(tx) {
  requireIdentity();
  const payload = toServerPayload(tx);
  const saved = tx.id
    ? await updateEntity("transaction", tx.id, payload)
    : await createEntity("transaction", payload);
  return normalizeTransaction(saved);
}

export async function removeTransaction(id) {
  requireIdentity();
  await deleteEntity("transaction", id);
  return id;
}

/* -------------------------------------------------------------------------- */
/*  محاسبات دوره‌ای                                                            */
/* -------------------------------------------------------------------------- */

/**
 * تعداد دفعات رخداد تراکنش در یک ماه شمسی خاص.
 *  یک‌باره: ۱ فقط اگر تاریخش در همین ماه باشد.
 *  ماهانه: همیشه ۱ (یک روز ثابت از هر ماه).
 *  سالانه: ۱ فقط در ماه شمسی تاریخ شروع.
 *  هفتگی: تعداد روزهای ماه که فاصلهٔ آن‌ها با تاریخ شروع مضربی از ۷ روز است.
 *
 * @returns {number}
 */
export function occurrencesInJalaliMonth(tx, jy, jm) {
  const anchor = parseDateKey(tx?.date);
  if (!anchor || !Number.isFinite(jy) || !Number.isFinite(jm)) return 0;
  const a = toJalali(anchor);
  if (tx?.recurrence === "one-time") {
    return a.jy === jy && a.jm === jm ? 1 : 0;
  }
  if (tx?.recurrence === "monthly") {
    const jd = Math.min(a.jd, jalaliMonthLength(jy, jm));
    const key = dateKey(toGregorian(jy, jm, jd));
    return key >= dateKey(anchor) ? 1 : 0;
  }
  if (tx?.recurrence === "yearly") {
    return a.jy === jy && a.jm === jm ? 1 : 0;
  }
  if (tx?.recurrence === "weekly") {
    const length = jalaliMonthLength(jy, jm);
    const first = toGregorian(jy, jm, 1);
    let count = 0;
    for (let d = 0; d < length; d += 1) {
      const day = new Date(first);
      day.setDate(day.getDate() + d);
      const delta = Math.round((day.getTime() - anchor.getTime()) / 86400000);
      if (delta >= 0 && delta % 7 === 0) count += 1;
    }
    return count;
  }
  return 0;
}

/**
 * تاریخ بعدیِ رخداد تراکنش دورهای (یا تاریخ تکی در حالت یک‌باره).
 * @returns {string|null} کلید میلادی YYYY-MM-DD
 */
export function nextOccurrence(tx, today = todayKey()) {
  if (!tx?.date) return null;
  const anchor = parseDateKey(tx.date);
  if (!anchor) return null;
  const todayDate = parseDateKey(today);
  if (!todayDate) return tx.date;
  if (tx.recurrence === "one-time") return tx.date;
  if (tx.recurrence === "weekly") {
    const delta = Math.round((todayDate.getTime() - anchor.getTime()) / 86400000);
    if (delta < 0) return tx.date;
    const k = Math.ceil(delta / 7);
    return addDaysToKey(tx.date, k * 7);
  }
  const a = toJalali(anchor);
  const tj = toJalali(todayDate);
  if (tx.recurrence === "monthly") {
    for (let i = 0; i < 13; i += 1) {
      const { jy, jm } = shiftJalaliMonth(tj.jy, tj.jm, i);
      const jd = Math.min(a.jd, jalaliMonthLength(jy, jm));
      const key = dateKey(toGregorian(jy, jm, jd));
      if (key >= today) return key;
    }
    return null;
  }
  // سالانه — ماه و روز ثابت، از سال جاری شروع می‌کند تا رخداد آینده پیدا شود
  for (let i = 0; i < 3; i += 1) {
    const jy = tj.jy + i;
    const jd = Math.min(a.jd, jalaliMonthLength(jy, a.jm));
    const key = dateKey(toGregorian(jy, a.jm, jd));
    if (key >= today) return key;
  }
  return null;
}

/**
 * مبلغ ماهانهٔ تقریبی یک تراکنش تکرارشونده (برای نمایش در فرم و فهرست).
 * هفتگی: میانگین روزهای ماه ÷ ۷ ضرب در مبلغ؛ سالانه: مبلغ ÷ ۱۲؛ ماهانه: مبلغ.
 * یک‌باره: ۰ (در ماه خودش لحاظ می‌شود).
 */
export function monthlyEquivalent(tx) {
  if (!tx) return 0;
  if (tx.recurrence === "monthly") return tx.amount;
  if (tx.recurrence === "weekly") return Math.round(tx.amount * (AVERAGE_MONTH_DAYS / 7));
  if (tx.recurrence === "yearly") return Math.round(tx.amount / 12);
  return 0;
}

/**
 * جمع‌بندی تراکنش‌ها برای ماه جاری (شمسی).
 * @returns {{monthKey: string, income: number, expense: number, netMonth: number,
 *   incomeCount: number, expenseCount: number, oneTimeIncome: number, oneTimeExpense: number,
 *   recurringIncome: number, recurringExpense: number}}
 */
export function summarizeTransactions(transactions, today = todayKey()) {
  const todayDate = parseDateKey(today) ?? new Date();
  const tj = toJalali(todayDate);
  const monthKey = `${tj.jy}-${tj.jm}`;
  const result = {
    monthKey,
    income: 0,
    expense: 0,
    netMonth: 0,
    incomeCount: 0,
    expenseCount: 0,
    oneTimeIncome: 0,
    oneTimeExpense: 0,
    recurringIncome: 0,
    recurringExpense: 0,
  };
  for (const tx of transactions ?? []) {
    if (!tx || !tx.amount) continue;
    const n = occurrencesInJalaliMonth(tx, tj.jy, tj.jm);
    if (!n) continue;
    const value = tx.amount * n;
    const isOneTime = tx.recurrence === "one-time";
    if (tx.kind === "income") {
      result.income += value;
      result.incomeCount += 1;
      if (isOneTime) result.oneTimeIncome += value;
      else result.recurringIncome += value;
    } else {
      result.expense += value;
      result.expenseCount += 1;
      if (isOneTime) result.oneTimeExpense += value;
      else result.recurringExpense += value;
    }
  }
  result.netMonth = result.income - result.expense;
  return result;
}

/**
 * خالص کلی: خالص ماه جاری (درآمدها منهای هزینه‌ها) به علاوه خالص چک‌های در جریان
 * (دریافتی منهای پرداختی).
 * @param {Array} transactions
 * @param {object} chequeStats خروجی summarize(cheques) از lib/cheques
 */
export function overallNet(transactions, chequeStats, today = todayKey()) {
  const monthly = summarizeTransactions(transactions, today);
  const chequeNet = (chequeStats?.inPending?.sum ?? 0) - (chequeStats?.outPending?.sum ?? 0);
  return {
    monthly,
    chequeNet,
    net: monthly.netMonth + chequeNet,
  };
}

/**
 * مبلغ با علامت برای نمایش — مثبت «+»، منفی «−»، صفر بدون علامت.
 * @param {number} amount
 */
export function formatSignedAmount(amount) {
  const value = Math.round(Number(amount) || 0);
  const sign = value > 0 ? "+ " : value < 0 ? "− " : "";
  return `${sign}${formatCompact(Math.abs(value))}`;
}

/**
 * متن وضعیت خالص — مثلاً «مثبت» یا «منفی» همراه با توضیح.
 * @param {number} net
 */
export function netVerdict(net) {
  const value = Math.round(Number(net) || 0);
  if (value > 0) return { label: "مثبت", direction: "positive" };
  if (value < 0) return { label: "منفی", direction: "negative" };
  return { label: "متعادل", direction: "neutral" };
}

