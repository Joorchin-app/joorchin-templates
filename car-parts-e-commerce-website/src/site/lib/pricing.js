const FREE_SHIPPING_THRESHOLD_CENTS = 3e4;
const GROUND_SHIPPING_CENTS = 2500;
const EXPRESS_SHIPPING_CENTS = 7e3;
const TAX_RATE = 0.0825;
const TAX_LABEL = "\u0645\u0627\u0644\u06CC\u0627\u062A \u0628\u0631 \u0627\u0631\u0632\u0634 \u0627\u0641\u0632\u0648\u062F\u0647 (\u06F8\u066B\u06F2\u06F5\u066A)";
import { formatToman } from "@/site/lib/format";
const SHIPPING_LABELS = {
  ground: "\u067E\u0633\u062A \u067E\u06CC\u0634\u062A\u0627\u0632 (\u06F2 \u062A\u0627 \u06F5 \u0631\u0648\u0632 \u06A9\u0627\u0631\u06CC)",
  express: "\u0627\u0631\u0633\u0627\u0644 \u0627\u06A9\u0633\u067E\u0631\u0633 \u06CC\u06A9\u200C\u0631\u0648\u0632\u0647",
  pickup: "\u062A\u062D\u0648\u06CC\u0644 \u062D\u0636\u0648\u0631\u06CC \u0627\u0632 \u0634\u0639\u0628\u0647 \u2014 \u0631\u0627\u06CC\u06AF\u0627\u0646"
};
const SHIPPING_HINTS = {
  ground: `\u0628\u0631\u0627\u06CC \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC ${formatToman(FREE_SHIPPING_THRESHOLD_CENTS)} \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0633\u062A`,
  express: "\u0633\u0641\u0627\u0631\u0634 \u062A\u0627 \u0633\u0627\u0639\u062A \u06F1\u06F6 \u062B\u0628\u062A \u0634\u0648\u062F\u060C \u0641\u0631\u062F\u0627 \u062F\u0631 \u0627\u0646\u0628\u0627\u0631 \u0634\u0645\u0627\u0633\u062A",
  pickup: "\u0627\u0632 \u0646\u0632\u062F\u06CC\u06A9\u200C\u062A\u0631\u06CC\u0646 \u0634\u0639\u0628\u0647\u200C\u06CC \u06F3\u06F8 \u06AF\u0627\u0646\u0647\u200C\u06CC \u0645\u0627 \u062A\u062D\u0648\u06CC\u0644 \u0628\u06AF\u06CC\u0631\u06CC\u062F"
};
function shippingCentsFor(method, subtotalCents) {
  if (method === "pickup") return 0;
  if (method === "express") return subtotalCents > 0 ? EXPRESS_SHIPPING_CENTS : 0;
  if (subtotalCents === 0) return 0;
  return subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : GROUND_SHIPPING_CENTS;
}
function taxCentsFor(subtotalCents) {
  return Math.round(subtotalCents * TAX_RATE);
}
function orderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const noise = Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, "0");
  return `APX-${stamp}${noise}`;
}
export {
  EXPRESS_SHIPPING_CENTS,
  FREE_SHIPPING_THRESHOLD_CENTS,
  GROUND_SHIPPING_CENTS,
  SHIPPING_HINTS,
  SHIPPING_LABELS,
  TAX_LABEL,
  TAX_RATE,
  orderNumber,
  shippingCentsFor,
  taxCentsFor
};
