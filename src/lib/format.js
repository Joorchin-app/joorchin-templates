/**
 * قالب‌بندی مبلغ و مدت — نمایش یکدست پول (تومان) و سررسید در کل اپ.
 */

import { faNum } from "./fa-num.js";
import { diffInDays, todayKey } from "./jalali.js";

/** «۲۵۰٬۰۰۰٬۰۰۰ تومان» */
export function formatToman(amount) {
  return `${faNum(Math.round(Number(amount) || 0))} تومان`;
}

/** خلاصهٔ مبلغ برای فضاهای کوچک — «۲٫۵ میلیارد تومان» / «۴۵۰ میلیون تومان». */
export function formatCompact(amount) {
  const n = Number(amount) || 0;
  const abs = Math.abs(n);
  if (abs >= 1e9) {
    return `${faNum(n / 1e9, { maximumFractionDigits: 1 })} میلیارد تومان`;
  }
  if (abs >= 1e6) {
    return `${faNum(n / 1e6, { maximumFractionDigits: 1 })} میلیون تومان`;
  }
  return formatToman(n);
}

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/**
 * تبدیل ارقام فارسی/عربی به لاتین و حذف جداکننده‌ها — برای ورودی مبلغ.
 * @returns {string} فقط ارقام لاتین
 */
export function digitsOnly(input) {
  return String(input ?? "")
    .split("")
    .map((ch) => {
      const fa = FA_DIGITS.indexOf(ch);
      if (fa > -1) return String(fa);
      const ar = AR_DIGITS.indexOf(ch);
      if (ar > -1) return String(ar);
      return ch;
    })
    .filter((ch) => ch >= "0" && ch <= "9")
    .join("");
}

const ONES = ["", "یک", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه"];
const TEENS = [
  "ده",
  "یازده",
  "دوازده",
  "سیزده",
  "چهارده",
  "پانزده",
  "شانزده",
  "هفده",
  "هجده",
  "نوزده",
];
const TENS = ["", "", "بیست", "سی", "چهل", "پنجاه", "شصت", "هفتاد", "هشتاد", "نود"];
const HUNDREDS = [
  "",
  "صد",
  "دویست",
  "سیصد",
  "چهارصد",
  "پانصد",
  "ششصد",
  "هفتصد",
  "هشتصد",
  "نهصد",
];
const SCALES = ["", " هزار", " میلیون", " میلیارد", " هزار میلیارد"];

function threeDigitsToWords(n) {
  const parts = [];
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (h) parts.push(HUNDREDS[h]);
  if (rest >= 10 && rest < 20) {
    parts.push(TEENS[rest - 10]);
  } else {
    const t = Math.floor(rest / 10);
    const o = rest % 10;
    if (t) parts.push(TENS[t]);
    if (o) parts.push(ONES[o]);
  }
  return parts.join(" و ");
}

/** مبلغ به حروف — «قلم به رقم»؛ ورودی غیرمعتبر یا بیش از ۱۵ رقم → رشتهٔ خالی. */
export function amountWords(value) {
  const n = Math.floor(Math.abs(Number(value) || 0));
  if (!Number.isFinite(n) || n <= 0) return "";
  const chunks = [];
  let rest = n;
  while (rest > 0) {
    chunks.push(rest % 1000);
    rest = Math.floor(rest / 1000);
  }
  if (chunks.length > SCALES.length) return "";
  const words = [];
  for (let i = chunks.length - 1; i >= 0; i -= 1) {
    if (!chunks[i]) continue;
    words.push(threeDigitsToWords(chunks[i]) + SCALES[i]);
  }
  return words.join(" و ");
}

/** @typedef {{kind:'overdue'|'today'|'tomorrow'|'soon'|'later'|'none', days:number, label:string}} DueInfo */

/**
 * وضعیت سررسید نسبت به امروز — برچسب کوتاه و نوع برای رنگ‌بندی.
 * @param {string} dueKey کلید تاریخ سررسید
 * @param {string=} today currentKey اختیاری
 */
export function dueInfo(dueKey, today = todayKey()) {
  if (!dueKey) return { kind: "none", days: 0, label: "" };
  const days = diffInDays(dueKey, today);
  if (days < 0) return { kind: "overdue", days, label: `${faNum(-days)} روز تأخیر` };
  if (days === 0) return { kind: "today", days, label: "سررسید امروز" };
  if (days === 1) return { kind: "tomorrow", days, label: "سررسید فردا" };
  if (days <= 7) return { kind: "soon", days, label: `${faNum(days)} روز مانده` };
  return { kind: "later", days, label: "" };
}
