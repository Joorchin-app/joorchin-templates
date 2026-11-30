import { money } from "./format";

/* ------------------------------------------------------------------ */
/* Money thresholds — every one of these drives a psychological cue     */
/* ------------------------------------------------------------------ */

export const FREE_SHIPPING_THRESHOLD = 25000; // $250 — loss-aversion progress bar
export const EXPRESS_SHIPPING = 1800;
export const STANDARD_SHIPPING = 800;
export const GIFT_THRESHOLD = 40000; // $400 — reciprocity / free gift
export const BUNDLE_DISCOUNT = 0.15;
export const HOLD_SECONDS = 10 * 60; // scarcity: cart hold timer

/** Quantity decoy: the more you take, the less each one costs. */
export const QUANTITY_TIERS: Array<{ min: number; percentOff: number }> = [
  { min: 2, percentOff: 0.1 },
  { min: 3, percentOff: 0.15 },
];

export function tierFor(unitPrice: number, qty: number) {
  const tier = [...QUANTITY_TIERS].reverse().find((t) => qty >= t.min);
  const percentOff = tier?.percentOff ?? 0;
  const unit = Math.round(unitPrice * (1 - percentOff));
  return { percentOff, unit, total: unit * qty, saved: (unitPrice - unit) * qty };
}

export function tierQuote(unitPrice: number) {
  return QUANTITY_TIERS.map((t) => ({
    ...t,
    unit: Math.round(unitPrice * (1 - t.percentOff)),
    label: `${t.min}+`,
  }));
}

/** Frequently-bought-together bundle price. */
export function bundleQuote(unitPrices: number[]) {
  const list = unitPrices.reduce((a, b) => a + b, 0);
  const bundle = Math.round(list * (1 - BUNDLE_DISCOUNT));
  return { list, bundle, saved: list - bundle };
}

export function shippingFor(subtotal: number, method: "standard" | "express") {
  if (method === "express") return EXPRESS_SHIPPING;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}

export function freeShippingProgress(subtotal: number) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  return {
    remaining,
    percent: Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)),
    unlocked: remaining === 0,
    label:
      remaining === 0
        ? "Free standard shipping unlocked"
        : `Add ${money(remaining)} for free standard shipping`,
  };
}

export function giftProgress(subtotal: number) {
  const remaining = Math.max(0, GIFT_THRESHOLD - subtotal);
  return {
    remaining,
    percent: Math.min(100, Math.round((subtotal / GIFT_THRESHOLD) * 100)),
    unlocked: remaining === 0,
    label:
      remaining === 0
        ? "Free Kestrel Leather Tote unlocked"
        : `Add ${money(remaining)} and the Kestrel Tote is on us`,
  };
}

export function discountFor(code: string, subtotal: number) {
  const table: Record<string, { percentOff: number; minSpend: number; note: string }> = {
    FIRST10: { percentOff: 0.1, minSpend: 0, note: "10% off your first order" },
    JOURNAL20: { percentOff: 0.2, minSpend: 30000, note: "20% off orders over $300" },
  };
  const found = table[code.trim().toUpperCase()];
  if (!found) return { ok: false as const, reason: "That code is not recognised." };
  if (subtotal < found.minSpend)
    return {
      ok: false as const,
      reason: `Needs a subtotal of ${money(found.minSpend)} — you are ${money(found.minSpend - subtotal)} away.`,
    };
  const amount = Math.round(subtotal * found.percentOff);
  return { ok: true as const, code: code.trim().toUpperCase(), amount, note: found.note };
}

/** Installment anchor — Buy-now-pay-later framing. */
export function installments(cents: number, parts = 4) {
  return {
    parts,
    each: Math.round(cents / parts),
    label: `${money(Math.round(cents / parts), true)} × ${parts}`,
    detail: `interest-free, 1 of ${parts} paid today`,
  };
}

/* ------------------------------------------------------------------ */
/* Live cues — deterministic so SSR and client agree                    */
/* ------------------------------------------------------------------ */

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** "17 people are looking at this right now" — stable within a 10-min window. */
export function liveViewers(slug: string, at: number = Date.now()): number {
  const bucket = Math.floor(at / 600000);
  return 9 + (hash(`${slug}:${bucket}`) % 38);
}

/** A buyer name for the live purchase toast. */
export function toastBuyer(slug: string, at: number = Date.now()) {
  const names = ["Maya", "Jordan", "Elena", "Chris", "Noor", "Sam", "Tara", "Luis", "Ada", "Rob"];
  const bucket = Math.floor(at / 3600000);
  return names[hash(`${slug}:toast:${bucket}`) % names.length];
}

export function lowStockTone(stock: number) {
  if (stock === 0) return "sold out" as const;
  if (stock <= 3) return "critical" as const;
  if (stock <= 6) return "low" as const;
  return "healthy" as const;
}

export const stockLine = (stock: number) =>
  stock === 0
    ? "Sold out — join the restock list"
    : stock <= 3
      ? `Only ${stock} left — ${stock === 1 ? "someone" : "others"} have it in their bag`
      : stock <= 6
        ? `Low stock — ${stock} left in this size`
        : "In stock, ships within 24 hours";
