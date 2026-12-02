import { asset } from "@/lib/joorchin";

const FA = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** تبدیل ارقام انگلیسی به فارسی */
export function fa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA[Number(d)]);
}

/** جداکنندهٔ هزارگان + ارقام فارسی */
export function faNum(value: number): string {
  return fa(Math.round(value).toLocaleString("en-US"));
}

/** قیمت به تومان، فارسی‌شده */
export function toman(value: number): string {
  return `${faNum(value)} تومان`;
}

/** برچسب کوتاه قیمت (بدون واژهٔ تومان) */
export function priceTag(value: number): string {
  return faNum(value);
}

/** درصد امتیاز: 48 → ۴٫۸ */
export function faRating(v: number): string {
  return fa((v / 10).toFixed(1)).replace(".", "٫");
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

/**
 * مسیر تصویر — از `asset()` در src/lib/joorchin.ts استفاده می‌کند تا
 * هیچ مسیر ریشه‌ای هاردکد نشود (J-T rule 3) و زیر /app/<id>/ هم درست بار شود.
 */
export function img(src: string | null | undefined, fallback = "images/hero-catch.jpg"): string {
  if (!src) return asset(fallback);
  return asset(src);
}
