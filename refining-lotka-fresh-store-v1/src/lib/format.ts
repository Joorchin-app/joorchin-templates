const FA = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Latin digits → Persian digits (used everywhere numbers are shown). */
export function faNum(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => FA[Number(d)]);
}

/** 1480000 → «۱٬۴۸۰٬۰۰۰» */
export function faInt(value: number): string {
  return faNum(Math.round(value).toLocaleString("en-US"));
}

/** Price with its unit, right-aligned and tabular. */
export function toman(value: number, currency = "تومان"): string {
  return `${faInt(value)} ${currency}`;
}

export function faDate(input: string | Date | undefined): string {
  if (!input) return "—";
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function stars(rating: number): string {
  return faNum((rating / 10).toFixed(1));
}
