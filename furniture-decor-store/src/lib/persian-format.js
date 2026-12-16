import { DEFAULT_CURRENCY } from "./money.js";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const EASTERN_ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const LATIN_DIGITS = "0123456789";

export function toPersianDigits(value) {
  return String(value ?? "").replace(/[0-9]/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function toLatinDigits(value) {
  return String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => LATIN_DIGITS[PERSIAN_DIGITS.indexOf(digit)])
    .replace(/[٠-٩]/g, (digit) => LATIN_DIGITS[EASTERN_ARABIC_DIGITS.indexOf(digit)]);
}

export function formatPersianNumber(value, options = {}) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";
  const formatted = new Intl.NumberFormat("fa-IR-u-nu-arabext", {
    maximumFractionDigits: 0,
    ...options,
  }).format(number);
  return toPersianDigits(formatted);
}

/** Formats a backend money value for display only; never use this value in SDK writes. */
export function formatToman(amount, currency = DEFAULT_CURRENCY) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return "قیمت در دسترس نیست";

  const code = String(currency || DEFAULT_CURRENCY).toUpperCase();
  if (code === "IRR") {
    return `${formatPersianNumber(Math.round(value / 10))} تومان`;
  }
  if (code === "IRT" || code === "TOMAN") {
    return `${formatPersianNumber(value)} تومان`;
  }
  return "واحد پول فروشگاه برای نمایش تومان تنظیم نشده است";
}

export function formatJalaliDate(value, options = {}) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "تاریخ در دسترس نیست";
  return toPersianDigits(
    new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", {
      dateStyle: "medium",
      ...options,
    }).format(date),
  );
}

export function hasPersianText(value) {
  return /(?:[\u0621-\u064a]|[\u066e-\u06d3]|[\u06fa-\u06fc])/u.test(String(value ?? ""));
}

export function normalizePersianSearch(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\p{M}/gu, "")
    .replace(/\u0640|\u200b|\u200c|\u200d|\ufeff/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function productImage(product) {
  if (!Array.isArray(product?.images)) return "";
  return product.images.find((url) => typeof url === "string" && url.trim()) || "";
}
