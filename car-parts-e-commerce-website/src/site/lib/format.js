const CURRENCY_LABEL = "\u062A\u0648\u0645\u0627\u0646";
const TOMAN_PER_CENT = 100;
const FA_DIGITS = ["\u06F0", "\u06F1", "\u06F2", "\u06F3", "\u06F4", "\u06F5", "\u06F6", "\u06F7", "\u06F8", "\u06F9"];
function toFa(value) {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}
function tomanFromCents(cents) {
  return Math.round(cents * TOMAN_PER_CENT);
}
function tomanToCents(toman) {
  return Math.round(toman / TOMAN_PER_CENT);
}
function formatMoney(cents) {
  return `${formatAmount(cents)} ${CURRENCY_LABEL}`;
}
function formatToman(cents) {
  return formatAmount(cents);
}
function formatAmount(cents) {
  return toFa(new Intl.NumberFormat("en-US").format(tomanFromCents(cents)));
}
function formatNumber(value) {
  return toFa(new Intl.NumberFormat("en-US").format(value));
}
function formatDate(value) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}
function formatDateTime(value) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}
function formatPercent(value) {
  return toFa(String(value));
}
function discountPercent(priceCents, compareAtCents) {
  if (!compareAtCents || compareAtCents <= priceCents) return null;
  return Math.round((compareAtCents - priceCents) / compareAtCents * 100);
}
const CONDITION_LABELS = {
  new: "\u0646\u0648",
  oem: "\u0627\u0635\u0644 (OE)",
  refurb: "\u0628\u0627\u0632\u0633\u0627\u0632\u06CC \u06A9\u0627\u0631\u062E\u0627\u0646\u0647\u200C\u0627\u06CC"
};
function conditionLabel(value) {
  return CONDITION_LABELS[value] ?? value;
}
const STOCK_LABELS = {
  inStock: "\u0645\u0648\u062C\u0648\u062F \u062F\u0631 \u0627\u0646\u0628\u0627\u0631",
  backorder: "\u067E\u06CC\u0634\u200C\u0633\u0641\u0627\u0631\u0634",
  lowStock: (count) => `\u062A\u0646\u0647\u0627 ${formatNumber(count)} \u0639\u062F\u062F \u0628\u0627\u0642\u06CC \u0645\u0627\u0646\u062F\u0647`
};
function stockLabel(stock) {
  if (stock === 0) return STOCK_LABELS.backorder;
  if (stock <= 12) return STOCK_LABELS.lowStock(stock);
  return STOCK_LABELS.inStock;
}
export {
  CURRENCY_LABEL,
  FA_DIGITS,
  STOCK_LABELS,
  TOMAN_PER_CENT,
  conditionLabel,
  discountPercent,
  formatAmount,
  formatDate,
  formatDateTime,
  formatMoney,
  formatNumber,
  formatPercent,
  formatToman,
  stockLabel,
  toFa,
  tomanFromCents,
  tomanToCents
};
