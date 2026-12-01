import type { Locale } from "@/i18n/config";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export const toPersianDigits = (input: string | number): string =>
  String(input).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]);

export const isRtl = (locale: Locale) => locale === "fa";

/** Locale-aware number; Persian uses Persian numerals. */
export const formatNumber = (value: number, locale: Locale): string => {
  if (locale === "fa") return toPersianDigits(String(value));
  return new Intl.NumberFormat("en-US").format(value);
};

/**
 * Menu prices: `$68` in English, `۶۸ دلار` in Persian.
 * Whole-dollar prices drop the cents in both locales.
 */
export const formatPrice = (cents: number, locale: Locale = "en"): string => {
  const whole = cents % 100 === 0;
  const amount = whole ? String(cents / 100) : (cents / 100).toFixed(2);
  if (locale === "fa") {
    return `${toPersianDigits(amount)} ${whole ? "دلار" : "دلار"}`;
  }
  return `$${amount}`;
};

/** 24h clock in Persian (`۱۹:۳۰`), 12h clock in English (`7:30 PM`). */
export const formatClock = (hhmm: string, locale: Locale = "en"): string => {
  const [h, m] = hhmm.split(":").map(Number);
  if (locale === "fa") {
    return toPersianDigits(`${String(h).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}`);
  }
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};

/** Persian readers get the Solar Hijri calendar via Intl. */
export const formatDate = (
  iso: string,
  locale: Locale = "en",
  opts?: Intl.DateTimeFormatOptions,
): string => {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  const resolved: Intl.DateTimeFormatOptions = opts ?? { weekday: "long", month: "long", day: "numeric" };
  try {
    return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", resolved).format(d);
  } catch {
    return d.toLocaleDateString("en-US", resolved);
  }
};

export const formatShortDate = (iso: string, locale: Locale) =>
  formatDate(iso, locale, { weekday: "short", month: "short", day: "numeric" });

export const formatLongDate = (iso: string, locale: Locale) => formatDate(iso, locale);
