/**
 * Persian display helpers for the PetCare landing page.
 * Money always goes through the platform's `@/lib/money` formatter so the
 * server's currency unit is the single source of truth.
 */
import { formatMoney } from "@/lib/money";
import { FREE_SHIPPING_TOMAN } from "@/content/petcare";

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Latin digits → Persian digits (۰-۹). */
export function toFa(value) {
  return String(value ?? "").replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

/** 1250000 → "۱٬۲۵۰٬۰۰۰" */
export function formatNumber(value) {
  return new Intl.NumberFormat("fa-IR").format(Number(value) || 0);
}

/** Price of a catalog item or cart line in its own currency. */
export function formatPrice(item) {
  return formatMoney(item?.price ?? item?.unitPrice, item?.currency);
}

/** Whole-number discount percentage, or 0 when there is no compare-at price. */
export function discountPercent(price, compareAtPrice) {
  const priceValue = Number(price) || 0;
  const compareValue = Number(compareAtPrice) || 0;
  if (compareValue <= priceValue || compareValue <= 0) return 0;
  return Math.round(((compareValue - priceValue) / compareValue) * 100);
}

/**
 * Free-shipping threshold in the cart's own currency.
 * The shop's threshold is ۱٬۵۰۰٬۰۰۰ Toman; rial carts are 10× that.
 */
export function freeShippingThreshold(currency) {
  const code = String(currency || "IRT").toUpperCase();
  return code === "IRR" ? FREE_SHIPPING_TOMAN * 10 : FREE_SHIPPING_TOMAN;
}

/** Two-digit Persian number for countdown tiles. */
export function padFa(value) {
  return toFa(String(Math.max(0, Number(value) || 0)).padStart(2, "0"));
}
