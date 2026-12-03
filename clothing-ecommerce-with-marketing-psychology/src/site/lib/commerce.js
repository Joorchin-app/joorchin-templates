import { money } from "./format";
const FREE_SHIPPING_THRESHOLD = 25e3;
const EXPRESS_SHIPPING = 1800;
const STANDARD_SHIPPING = 800;
const GIFT_THRESHOLD = 4e4;
const BUNDLE_DISCOUNT = 0.15;
const HOLD_SECONDS = 10 * 60;
const QUANTITY_TIERS = [
  { min: 2, percentOff: 0.1 },
  { min: 3, percentOff: 0.15 }
];
function tierFor(unitPrice, qty) {
  const tier = [...QUANTITY_TIERS].reverse().find((t) => qty >= t.min);
  const percentOff = tier?.percentOff ?? 0;
  const unit = Math.round(unitPrice * (1 - percentOff));
  return { percentOff, unit, total: unit * qty, saved: (unitPrice - unit) * qty };
}
function tierQuote(unitPrice) {
  return QUANTITY_TIERS.map((t) => ({
    ...t,
    unit: Math.round(unitPrice * (1 - t.percentOff)),
    label: `${t.min}+`
  }));
}
function bundleQuote(unitPrices) {
  const list = unitPrices.reduce((a, b) => a + b, 0);
  const bundle = Math.round(list * (1 - BUNDLE_DISCOUNT));
  return { list, bundle, saved: list - bundle };
}
function shippingFor(subtotal, method) {
  if (method === "express") return EXPRESS_SHIPPING;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}
function freeShippingProgress(subtotal) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  return {
    remaining,
    percent: Math.min(100, Math.round(subtotal / FREE_SHIPPING_THRESHOLD * 100)),
    unlocked: remaining === 0,
    label: remaining === 0 ? "Free standard shipping unlocked" : `Add ${money(remaining)} for free standard shipping`
  };
}
function giftProgress(subtotal) {
  const remaining = Math.max(0, GIFT_THRESHOLD - subtotal);
  return {
    remaining,
    percent: Math.min(100, Math.round(subtotal / GIFT_THRESHOLD * 100)),
    unlocked: remaining === 0,
    label: remaining === 0 ? "Free Kestrel Leather Tote unlocked" : `Add ${money(remaining)} and the Kestrel Tote is on us`
  };
}
function discountFor(code, subtotal) {
  const table = {
    FIRST10: { percentOff: 0.1, minSpend: 0, note: "10% off your first order" },
    JOURNAL20: { percentOff: 0.2, minSpend: 3e4, note: "20% off orders over $300" }
  };
  const found = table[code.trim().toUpperCase()];
  if (!found) return { ok: false, reason: "That code is not recognised." };
  if (subtotal < found.minSpend)
    return {
      ok: false,
      reason: `Needs a subtotal of ${money(found.minSpend)} \u2014 you are ${money(found.minSpend - subtotal)} away.`
    };
  const amount = Math.round(subtotal * found.percentOff);
  return { ok: true, code: code.trim().toUpperCase(), amount, note: found.note };
}
function installments(cents, parts = 4) {
  return {
    parts,
    each: Math.round(cents / parts),
    label: `${money(Math.round(cents / parts), true)} \xD7 ${parts}`,
    detail: `interest-free, 1 of ${parts} paid today`
  };
}
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}
function liveViewers(slug, at = Date.now()) {
  const bucket = Math.floor(at / 6e5);
  return 9 + hash(`${slug}:${bucket}`) % 38;
}
function toastBuyer(slug, at = Date.now()) {
  const names = ["Maya", "Jordan", "Elena", "Chris", "Noor", "Sam", "Tara", "Luis", "Ada", "Rob"];
  const bucket = Math.floor(at / 36e5);
  return names[hash(`${slug}:toast:${bucket}`) % names.length];
}
function lowStockTone(stock) {
  if (stock === 0) return "sold out";
  if (stock <= 3) return "critical";
  if (stock <= 6) return "low";
  return "healthy";
}
const stockLine = (stock) => stock === 0 ? "Sold out \u2014 join the restock list" : stock <= 3 ? `Only ${stock} left \u2014 ${stock === 1 ? "someone" : "others"} have it in their bag` : stock <= 6 ? `Low stock \u2014 ${stock} left in this size` : "In stock, ships within 24 hours";
export {
  BUNDLE_DISCOUNT,
  EXPRESS_SHIPPING,
  FREE_SHIPPING_THRESHOLD,
  GIFT_THRESHOLD,
  HOLD_SECONDS,
  QUANTITY_TIERS,
  STANDARD_SHIPPING,
  bundleQuote,
  discountFor,
  freeShippingProgress,
  giftProgress,
  installments,
  liveViewers,
  lowStockTone,
  shippingFor,
  stockLine,
  tierFor,
  tierQuote,
  toastBuyer
};
