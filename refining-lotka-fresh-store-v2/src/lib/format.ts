const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Latin digits → Persian digits (the storefront writes every number in Persian). */
export function faNum(value: number | string): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** 148000 → «۱۴۸٬۰۰۰» (Persian digits with the Arabic thousands separator) */
export function faThousands(value: number): string {
  const rounded = Math.round(value);
  return faNum(rounded.toLocaleString("en-US")).replace(/,/g, "٬");
}

export function priceLabel(value: number, currency = "تومان"): string {
  return `${faThousands(value)} ${currency}`;
}

export function stockLabel(unit: string, stock: number): string {
  if (stock <= 0) return "ناموجود";
  if (stock < 10) return `فقط ${faNum(stock)} ${unit} مانده`;
  return `${faNum(stock)} ${unit} موجود`;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(d);
}
