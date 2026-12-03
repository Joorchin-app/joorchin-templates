/** Cheques use the delivered visitor SDK. Failed writes never fall back to local data. */

import {
  createEntity,
  deleteEntity,
  listEntities,
  updateEntity,
} from "@/api/joorchin";
import {
  addDaysToKey,
  dateKey,
  diffInDays,
  parseDateKey,
  todayKey,
} from "./jalali.js";

const ENTITY = "cheque";
const LS_LIST_KEY = "checkovara-cheques-v1";
const LS_SEED_KEY = "checkovara-cheques-seeded-v1";
const MAX_ROWS = 1000;

/** @typedef {'pending'|'cleared'|'bounced'|'cancelled'} ChequeStatus */
/** @typedef {'in'|'out'} ChequeDirection */

export const CHEQUE_STATUS_KEYS = /** @type {ChequeStatus[]} */ ([
  "pending",
  "cleared",
  "bounced",
  "cancelled",
]);

export const STATUS_META = {
  pending: { label: "در جریان" },
  cleared: { label: "پاس شده" },
  bounced: { label: "برگشتی" },
  cancelled: { label: "باطل شده" },
};

export const DIRECTION_META = {
  in: { label: "دریافتی", action: "دریافت" },
  out: { label: "پرداختی", action: "پرداخت" },
};

/** بانک‌های پرکاربرد برای پیشنهاد در فرم (ورود آزاد هم ممکن است). */
export const BANKS = [
  "بانک ملی ایران",
  "بانک صادرات ایران",
  "بانک تجارت",
  "بانک ملت",
  "بانک سپه",
  "بانک کشاورزی",
  "بانک توسعه صادرات",
  "بانک مسکن",
  "بانک رفاه کارگران",
  "بانک پست بانک",
  "بانک انصار",
  "بانک سامان",
  "بانک پاسارگاد",
  "بانک سرمایه",
  "بانک کارآفرین",
  "بانک آینده",
  "بانک شهر",
  "بانک دی",
  "بانک ایران‌زمین",
  "بانک خراسان",
  "بانک گردشگری",
  "بانک خاورمیانه",
  "بانک مهر ایران",
  "بانک کوثر",
  "بانک مرکزی",
];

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
 */
export function normalizeCheque(raw) {
  const direction = raw?.direction === "out" ? "out" : "in";
  const status = CHEQUE_STATUS_KEYS.includes(raw?.status)
    ? raw.status
    : "pending";
  return {
    id: String(raw?._id ?? raw?.id ?? ""),
    direction,
    status,
    amount: Math.max(0, Math.round(Number(raw?.amount) || 0)),
    currency: "IRT",
    bank: raw?.bank ? String(raw.bank) : "",
    number: raw?.number != null && raw?.number !== "" ? String(raw.number) : "",
    counterparty: raw?.counterparty ? String(raw.counterparty) : "",
    note: raw?.note ? String(raw.note) : "",
    issueDate: normDate(raw?.issueDate),
    dueDate: normDate(raw?.dueDate),
    createdAt: raw?.createdAt ?? raw?.created_at ?? null,
    updatedAt: raw?.updatedAt ?? raw?.updated_at ?? null,
  };
}

function toServerPayload(cheque) {
  return {
    direction: cheque.direction,
    status: cheque.status,
    amount: cheque.amount,
    currency: cheque.currency,
    bank: cheque.bank,
    number: cheque.number,
    counterparty: cheque.counterparty,
    note: cheque.note,
    issueDate: cheque.issueDate,
    dueDate: cheque.dueDate,
  };
}

/* -------------------------------------------------------------------------- */
/*  تشخیص حالت داده: سرور یا فروشگاه محلی                                      */
/* -------------------------------------------------------------------------- */

export function isLocalMode() { return false; }
function requireIdentity() { if (!import.meta.env.VITE_APP_ID) throw new Error("برای ذخیره چک، ابتدا برنامه را در جورچین راه‌اندازی کنید."); }
export async function fetchCheques() { if (!import.meta.env.VITE_APP_ID) return []; const rows=await listEntities(ENTITY,{limit:MAX_ROWS}); return rows.map(normalizeCheque).filter(c=>c.id); }
export async function saveCheque(cheque) { requireIdentity(); const payload=toServerPayload(cheque); const saved=cheque.id ? await updateEntity(ENTITY,cheque.id,payload) : await createEntity(ENTITY,payload); return normalizeCheque(saved); }
export async function removeCheque(id) { requireIdentity(); await deleteEntity(ENTITY,id); return id; }

/* -------------------------------------------------------------------------- */
/*  خلاصه‌ها و مشتقات برای داشبورد                                             */
/* -------------------------------------------------------------------------- */

const sumOf = (list) => list.reduce((total, c) => total + c.amount, 0);

/**
 * آمار کلی چک‌ها برای کارت‌های داشبورد.
 */
export function summarize(cheques, today = todayKey()) {
  const pending = (cheques ?? []).filter((c) => c.status === "pending");
  const inPending = pending.filter((c) => c.direction === "in");
  const outPending = pending.filter((c) => c.direction === "out");
  const withDue = pending.filter((c) => parseDateKey(c.dueDate));
  const overdue = withDue.filter((c) => c.dueDate < today);
  const week = withDue.filter((c) => c.dueDate >= today && diffInDays(c.dueDate, today) <= 7);
  const bounced = (cheques ?? []).filter((c) => c.status === "bounced");
  const cleared = (cheques ?? []).filter((c) => c.status === "cleared");
  return {
    inPending: { list: inPending, count: inPending.length, sum: sumOf(inPending) },
    outPending: { list: outPending, count: outPending.length, sum: sumOf(outPending) },
    week: { count: week.length, sum: sumOf(week) },
    overdue: { count: overdue.length, sum: sumOf(overdue) },
    bounced: { count: bounced.length, sum: sumOf(bounced) },
    cleared: { count: cleared.length, sum: sumOf(cleared) },
    net: sumOf(inPending) - sumOf(outPending),
  };
}

/**
 * گروه‌بندی چک‌های در جریان بر اساس روز سررسید (فقط از امروز تا N روز بعد).
 * @returns {Array<{key:string, list:Array}>} مرتب بر اساس روز
 */
export function groupPendingByDue(cheques, { fromToday = true, days = 30 } = {}) {
  const today = todayKey();
  const map = new Map();
  for (const cheque of cheques ?? []) {
    if (cheque.status !== "pending" || !cheque.dueDate) continue;
    if (fromToday && cheque.dueDate < today) continue;
    const delta = diffInDays(cheque.dueDate, today);
    if (delta > days) continue;
    const bucket = map.get(cheque.dueDate);
    if (bucket) bucket.push(cheque);
    else map.set(cheque.dueDate, [cheque]);
  }
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .map(([key, list]) => ({ key, list }));
}
