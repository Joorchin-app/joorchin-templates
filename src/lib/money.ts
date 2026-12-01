import type { Locale } from "@/lib/i18n";

/**
 * Single source of price display. Course prices are authored in US dollars, so both
 * languages show the same amount and only the formatting changes: "$49" / "۴۹ دلار".
 * No currency conversion is invented.
 */
export const CURRENCY = "USD";

export function formatMoney(usd: number, locale: Locale): string {
  const value = Number.isFinite(usd) ? usd : 0;
  if (locale === "fa") return `${new Intl.NumberFormat("fa-IR").format(value)} دلار`;
  return `$${new Intl.NumberFormat("en-US").format(value)}`;
}
