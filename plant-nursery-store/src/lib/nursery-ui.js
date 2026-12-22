/**
 * Small display helpers shared by the nursery pages.
 * Digits are display-only Persian (fa-IR); form inputs keep Latin digits.
 */
export function faNum(value) {
  const n = Number(value);
  return new Intl.NumberFormat("fa-IR").format(Number.isFinite(n) ? n : 0);
}

export function faPercent(value) {
  return new Intl.NumberFormat("fa-IR", { style: "percent" }).format(Number(value) || 0);
}

/** One React Query key for getCart(); invalidate it after every cart write. */
export const CART_QUERY_KEY = ["nursery-cart"];

/** Path for a plugin-provided route, honouring the preview base. */
export function pluginPath(path) {
  const base = String(import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
  const clean = String(path || "/");
  return `${base}${clean.startsWith("/") ? clean : `/${clean}`}`;
}

/** Fill a plugin route template such as a product-detail pattern. */
export function fillRoute(pattern, value) {
  return String(pattern || "").replace(/:[A-Za-z]+/g, encodeURIComponent(String(value ?? "")));
}

/** Replace Latin digits in an already-formatted string with Persian digits. */
export function faDigitsText(value) {
  return String(value ?? "").replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
