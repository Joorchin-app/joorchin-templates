/**
 * لایهٔ دادهٔ چک‌ها — تنها مرز بین صفحات و منبع داده.
 *
 * منبع اصلی، entity API جورچین است (`listEntities('Cheque')` و…). اگر بک‌اند
 * در دسترس نباشد (پیش‌نمایش محلی، بک‌اند در حال راه‌اندازی، خطای شبکه)، اپ به یک
 * فروشگاه محلی روی localStorage با دادهٔ نمونه سوییچ می‌کند تا رابط کاربری همیشه
 * قابل استفاده بماند؛ حالت فعال با `isLocalMode()` خواندنی است و در UI با
 * برچسب «داده‌های نمونه» شفاف اعلام می‌شود.
 */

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

const ENTITY = "Cheque";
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

let detectedMode = /** @type {'server'|'local'|null} */ (null);

/** آیا داده‌ها از فروشگاه محلی (نمونه) می‌آیند؟ */
export function isLocalMode() {
  return detectedMode === "local";
}

async function detectMode() {
  if (detectedMode) return detectedMode;
  try {
    await listEntities(ENTITY, { limit: 1 });
    detectedMode = "server";
  } catch (error) {
    // ۴۰۱/۴۰۳ یعنی بک‌اند واقعی هست و فقط اجازهٔ دسترسی لازم است —
    // در آن حالت به دادهٔ نمونه سوییچ نمی‌کنیم تا دادهٔ واقعی قربانی نشود.
    detectedMode = error?.status === 401 || error?.status === 403 ? "server" : "local";
  }
  return detectedMode;
}

/* -------------------------------------------------------------------------- */
/*  فروشگاه محلی + دادهٔ نمونه                                                  */
/* -------------------------------------------------------------------------- */

function seedList() {
  const base = todayKey();
  const rel = (days) => addDaysToKey(base, days);
  const seed = [
    { direction: "in", amount: 120000000, status: "pending", bank: "بانک تجارت", number: "554102", counterparty: "محمود رضایی", issueDate: rel(-8), dueDate: rel(1), note: "فروش کالا — چک سه‌ماهه" },
    { direction: "out", amount: 35000000, status: "pending", bank: "بانک ملت", number: "187421", counterparty: "شرکت بازرگانی پویا", issueDate: rel(-25), dueDate: rel(2), note: "خرید مواد اولیه — قسط اول" },
    { direction: "out", amount: 95000000, status: "pending", bank: "بانک صادرات ایران", number: "991203", counterparty: "مسکن آریا (اجارهٔ محل کار)", issueDate: rel(-40), dueDate: rel(6), note: "اجارهٔ دی‌ماه" },
    { direction: "in", amount: 210000000, status: "pending", bank: "بانک پاسارگاد", number: "778154", counterparty: "شرکت فناوری داده‌کاوان", issueDate: rel(-15), dueDate: rel(9), note: "" },
    { direction: "out", amount: 250000000, status: "pending", bank: "بانک شهر", number: "441090", counterparty: "شهرداری — عوارض ساخت", issueDate: rel(-5), dueDate: rel(14), note: "" },
    { direction: "in", amount: 66000000, status: "pending", bank: "بانک مهر ایران", number: "118753", counterparty: "کافی‌شاپ درخشان", issueDate: rel(-2), dueDate: rel(21), note: "چک ۹۰ روزه" },
    { direction: "in", amount: 40000000, status: "pending", bank: "بانک سرمایه", number: "661244", counterparty: "آرش مرادی", issueDate: rel(-1), dueDate: rel(28), note: "" },
    { direction: "out", amount: 72000000, status: "pending", bank: "بانک تجارت", number: "990172", counterparty: "شرکت حمل‌ونقل سپیدار", issueDate: rel(-10), dueDate: rel(-1), note: "معوقه — پیگیری شود" },
    { direction: "out", amount: 45500000, status: "bounced", bank: "بانک ملی ایران", number: "210447", counterparty: "تأمین قطعات صبا", issueDate: rel(-65), dueDate: rel(-3), note: "برگشتی به علت کسری موجودی" },
    { direction: "in", amount: 54000000, status: "bounced", bank: "بانک آینده", number: "905512", counterparty: "شرکت پخش نگین", issueDate: rel(-55), dueDate: rel(-8), note: "نیازمند پیگیری فوری" },
    { direction: "in", amount: 78000000, status: "cleared", bank: "بانک سامان", number: "330219", counterparty: "آقای حسینی", issueDate: rel(-45), dueDate: rel(-12), note: "" },
    { direction: "out", amount: 12000000, status: "cleared", bank: "بانک کشاورزی", number: "612034", counterparty: "بیمه ایران — قسط خودرو", issueDate: rel(-70), dueDate: rel(-20), note: "" },
    { direction: "out", amount: 18500000, status: "cancelled", bank: "بانک دی", number: "233871", counterparty: "فروشگاه لوازم یدکی مهر", issueDate: rel(-80), dueDate: rel(-30), note: "چک باطل شد" },
  ];
  return seed.map((item, index) => ({
    ...item,
    id: `demo-${index + 1}`,
    currency: "IRT",
    createdAt: new Date().toISOString(),
  }));
}

function readLocal() {
  let mustSeed = false;
  let list = null;
  try {
    if (!localStorage.getItem(LS_SEED_KEY)) {
      mustSeed = true;
    } else {
      const raw = localStorage.getItem(LS_LIST_KEY);
      list = raw ? JSON.parse(raw) : [];
    }
  } catch {
    list = [];
  }
  if (mustSeed || !Array.isArray(list)) {
    list = seedList();
    try {
      localStorage.setItem(LS_LIST_KEY, JSON.stringify(list));
      localStorage.setItem(LS_SEED_KEY, "1");
    } catch {
      /* حافظهٔ خصوصی/محدود — داده در حافظهٔ نشست باقی می‌ماند */
    }
  }
  return list.map(normalizeCheque);
}

function writeLocal(list) {
  try {
    localStorage.setItem(LS_LIST_KEY, JSON.stringify(list));
  } catch {
    /* بی‌صدا — نمایش فقط خواندنی می‌شود */
  }
}

function localSave(cheque) {
  const list = readLocal();
  let saved;
  if (cheque.id && list.some((c) => c.id === cheque.id)) {
    saved = {
      ...normalizeCheque(cheque),
      updatedAt: new Date().toISOString(),
    };
    writeLocal(list.map((c) => (c.id === saved.id ? saved : c)));
  } else {
    const id = cheque.id || `local-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
    saved = {
      ...normalizeCheque({ ...cheque, id }),
      createdAt: new Date().toISOString(),
    };
    writeLocal([saved, ...list]);
  }
  return saved;
}

function localDelete(id) {
  writeLocal(readLocal().filter((c) => c.id !== id));
  return id;
}

/* -------------------------------------------------------------------------- */
/*  API عمومی صفحات                                                            */
/* -------------------------------------------------------------------------- */

/** فهرست همهٔ چک‌ها (نرمال‌شده). */
export async function fetchCheques() {
  const mode = await detectMode();
  if (mode === "server") {
    const rows = await listEntities(ENTITY, { limit: MAX_ROWS });
    return rows.map(normalizeCheque).filter((c) => c.id);
  }
  return readLocal();
}

/**
 * ثبت چک جدید یا ذخیرهٔ ویرایش‌ها (حضور `id` یعنی ویرایش).
 * @param {Record<string, unknown> & {id?: string}} cheque
 */
export async function saveCheque(cheque) {
  const mode = await detectMode();
  if (mode === "server") {
    const payload = toServerPayload(cheque);
    const saved = cheque.id
      ? await updateEntity(ENTITY, cheque.id, payload)
      : await createEntity(ENTITY, payload);
    return normalizeCheque(saved);
  }
  return localSave(cheque);
}

/** حذف قطعی یک چک. */
export async function removeCheque(id) {
  const mode = await detectMode();
  if (mode === "server") {
    await deleteEntity(ENTITY, id);
    return id;
  }
  return localDelete(id);
}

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
