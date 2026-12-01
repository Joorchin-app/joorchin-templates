/** Shared helpers for cheque pages (labels, digits, dates). */

export const DIRECTION_LABELS = { receivable: 'دریافتنی', payable: 'پرداختنی' };
export const STATUS_LABELS = {
  pending: 'در انتظار',
  cashed: 'وصول‌شده',
  bounced: 'برگشتی',
  cancelled: 'باطل‌شده',
};

const FA = '۰۱۲۳۴۵۶۷۸۹';
const AR = '٠١٢٣٤٥٦٧٨٩';

export function toLatinDigits(input) {
  return String(input ?? '')
    .replace(/[۰-۹]/g, (d) => String(FA.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(AR.indexOf(d)));
}

/** Parse a user-typed amount (Persian/Latin digits, separators) → number or NaN. */
export function parseAmount(input) {
  const cleaned = toLatinDigits(input).replace(/[,٬،\s]/g, '');
  if (!cleaned || !/^\d+(\.\d+)?$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

export const faNum = (n) => new Intl.NumberFormat('fa-IR').format(n);

export function parseDay(value) {
  const m = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

export function daysUntil(value) {
  const d = parseDay(value);
  if (!d) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((d.getTime() - today.getTime()) / 86400000);
}

export function fmtDate(value) {
  const d = parseDay(value);
  return d ? new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(d) : '—';
}

export function dueText(value) {
  const n = daysUntil(value);
  if (n === null) return '';
  if (n === 0) return 'امروز';
  if (n === 1) return 'فردا';
  return n > 0 ? `${faNum(n)} روز دیگر` : `${faNum(-n)} روز گذشته`;
}

export function isAuthError(error) {
  return error?.status === 401;
}

/** 403: signed in but not permitted — show a denied message, not the login prompt. */
export function isForbiddenError(error) {
  return error?.status === 403;
}

/** Validate cheque form values → { field: message }. */
export function validateCheque(values) {
  const errors = {};
  if (!String(values.title || '').trim()) errors.title = 'عنوان چک را وارد کنید.';
  else if (String(values.title).length > 120) errors.title = 'عنوان حداکثر ۱۲۰ نویسه باشد.';
  if (!values.direction) errors.direction = 'نوع چک را انتخاب کنید.';
  const amount = parseAmount(values.amount);
  if (!String(values.amount || '').trim()) errors.amount = 'مبلغ چک را وارد کنید.';
  else if (!Number.isFinite(amount) || amount < 1) errors.amount = 'مبلغ باید عددی بزرگ‌تر از صفر (به ریال) باشد.';
  if (!values.dueDate) errors.dueDate = 'تاریخ سررسید را انتخاب کنید.';
  else if (!parseDay(values.dueDate)) errors.dueDate = 'تاریخ سررسید معتبر نیست.';
  if (String(values.counterparty || '').length > 120) errors.counterparty = 'نام طرف حساب حداکثر ۱۲۰ نویسه باشد.';
  if (String(values.note || '').length > 1000) errors.note = 'توضیحات حداکثر ۱۰۰۰ نویسه باشد.';
  return errors;
}
