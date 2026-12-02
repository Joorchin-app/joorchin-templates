/* همه مبالغ در پایگاه‌داده بر حسب «سنت» ذخیره می‌شوند و در نمایش به تومان
   تبدیل می‌شوند. هر سنت برابر ۱۰۰ تومان گرفته شده تا قیمت‌ها با بازار ایران
   هم‌خوان باشند: مثلاً دیسک ترمز ۱۸٬۹۰۰ سنت → ۱٬۸۹۰٬۰۰۰ تومان. */

export const CURRENCY_LABEL = "تومان";
export const TOMAN_PER_CENT = 100;
export const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFa(value: string | number) {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}

export function tomanFromCents(cents: number) {
  return Math.round(cents * TOMAN_PER_CENT);
}

/** تومان → سنت، برای فیلترهای قیمت. */
export function tomanToCents(toman: number) {
  return Math.round(toman / TOMAN_PER_CENT);
}

/** ۱٬۸۹۰٬۰۰۰ تومان */
export function formatMoney(cents: number) {
  return `${formatAmount(cents)} ${CURRENCY_LABEL}`;
}

/** فقط عدد، بدون «تومان»: ۱٬۸۹۰٬۰۰۰ */
export function formatToman(cents: number) {
  return formatAmount(cents);
}

/** ۱۸۹٬۰۰۰ */
export function formatAmount(cents: number) {
  return toFa(new Intl.NumberFormat("en-US").format(tomanFromCents(cents)));
}

/** ۱۴۲٬۰۰۰ */
export function formatNumber(value: number) {
  return toFa(new Intl.NumberFormat("en-US").format(value));
}

/** تاریخ شمسی: ۱۴ آبان ۱۴۰۴ */
export function formatDate(value: Date | string) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/** ساعت و تاریخ شمسی */
export function formatDateTime(value: Date | string) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatPercent(value: number) {
  return toFa(String(value));
}

export function discountPercent(priceCents: number, compareAtCents: number | null) {
  if (!compareAtCents || compareAtCents <= priceCents) return null;
  return Math.round(((compareAtCents - priceCents) / compareAtCents) * 100);
}

const CONDITION_LABELS: Record<string, string> = {
  new: "نو",
  oem: "اصل (OE)",
  refurb: "بازسازی کارخانه‌ای",
};

export function conditionLabel(value: string) {
  return CONDITION_LABELS[value] ?? value;
}

export const STOCK_LABELS = {
  inStock: "موجود در انبار",
  backorder: "پیش‌سفارش",
  lowStock: (count: number) => `تنها ${formatNumber(count)} عدد باقی مانده`,
};

export function stockLabel(stock: number) {
  if (stock === 0) return STOCK_LABELS.backorder;
  if (stock <= 12) return STOCK_LABELS.lowStock(stock);
  return STOCK_LABELS.inStock;
}
