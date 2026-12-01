/**
 * عدد فارسی — یک نقطهٔ واحد برای قالب‌بندی اعداد با ارقام فارسی.
 * همهٔ نمایش‌های عددی اپ از همین توابع استفاده می‌کنند تا خروجی یکدست بماند.
 */

const defaultFmt = new Intl.NumberFormat("fa-IR");

/**
 * قالب‌بندی عدد با ارقام فارسی و جداکنندهٔ هزارگان.
 * @param {number|string} value
 * @param {Intl.NumberFormatOptions=} options
 */
export function faNum(value, options) {
  const n = typeof value === "string" ? Number(value) || 0 : value;
  if (typeof n !== "number" || !Number.isFinite(n)) return "۰";
  if (!options) {
    try {
      return defaultFmt.format(n);
    } catch {
      /* fall through */
    }
  }
  try {
    return new Intl.NumberFormat("fa-IR", options).format(n);
  } catch {
    return String(n);
  }
}

/**
 * عدد صحیح بدون جداکنندهٔ هزارگان — برای سال، شمارهٔ روز ماه و شناسه‌ها.
 * @param {number|string} value
 */
export function faInt(value) {
  return faNum(value, { useGrouping: false });
}

export default faNum;
