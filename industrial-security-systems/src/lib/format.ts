const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Convert any latin digits inside a value to Persian digits. */
export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** Group with commas then convert to Persian digits. */
export function faNumber(value: number): string {
  return toFa(value.toLocaleString("en-US"));
}

/** Price in Toman, e.g. ۱۳,۵۰۰,۰۰۰ تومان */
export function toman(value: number): string {
  return `${faNumber(value)} تومان`;
}

/** Short million display used in charts / chips: ۱۳.۵ میلیون */
export function million(value: number): string {
  const m = value / 1_000_000;
  return toFa(m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)) + " میلیون";
}

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

/** Very light Iranian-mobile-number validation. */
export function isPersianPhone(raw: string) {
  const digits = raw
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[\s-]/g, "");
  return /^0\d{9,10}$/.test(digits);
}
