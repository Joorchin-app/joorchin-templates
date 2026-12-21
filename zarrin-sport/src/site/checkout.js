/**
 * Pure checkout helpers for the storefront. No React, no SDK imports — the
 * checkout page composes these with the delivered ecommerce SDK, and the
 * template tests exercise them directly in Node.
 *
 * Boundary: totals are NEVER computed here or in the browser. The server
 * snapshots prices and recomputes subtotal, tax, shipping and discount at
 * checkout; the pages only render the values the server returns.
 */

export function emptyAddress() {
  return {
    province: "",
    city: "",
    line1: "",
    building: "",
    unit: "",
    postalCode: "",
  };
}

export function emptyCustomer() {
  return { name: "", phone: "", email: "" };
}

export function emptyCheckout() {
  return {
    address: emptyAddress(),
    customer: emptyCustomer(),
    shippingMethodId: "",
    paymentMethod: "",
    pickupLocationId: "",
  };
}

/** A field is filled when it holds a non-empty, trimmed string. */
export function filled(value) {
  return typeof value === "string" && value.trim() !== "";
}

export function addressComplete(address) {
  return (
    address &&
    filled(address.province) &&
    filled(address.city) &&
    filled(address.line1) &&
    filled(address.postalCode)
  );
}

export function customerComplete(customer) {
  return (
    customer && filled(customer.name) && filled(customer.phone) && filled(customer.email)
  );
}

/**
 * The place-order gate. The cart must hold server lines, the shopper must
 * have picked a delivery method and a payment method, and the validated form
 * must have no field errors. Validation messages still come from the server
 * on submit — this only prevents obviously incomplete submissions.
 * @param {{items?: Array, total?: number}|null|undefined} cart
 * @param {{address: object, customer: object}} form
 * @param {string} shippingMethodId
 * @param {string} paymentMethod
 * @param {Record<string, string>} [fieldErrors]
 * @returns {boolean}
 */
export function canPlaceOrder(cart, form, shippingMethodId, paymentMethod, fieldErrors = {}) {
  if (!cart || !Array.isArray(cart.items) || cart.items.length === 0) return false;
  if (!filled(shippingMethodId)) return false;
  if (!filled(paymentMethod)) return false;
  if (!form || !addressComplete(form.address) || !customerComplete(form.customer)) return false;
  return Object.values(fieldErrors).every((message) => !message);
}

const PAYMENT_LABELS = {
  online: { en: "Online payment", fa: "پرداخت آنلاین" },
  cod: { en: "Cash on delivery", fa: "پرداخت هنگام دریافت" },
  cardtocard: { en: "Card to card", fa: "کارت به کارت" },
};

/** Label for a payment method key; unknown keys fall back to the raw key. */
export function paymentLabel(method, lang) {
  const row = PAYMENT_LABELS[String(method || "").toLowerCase()];
  return row ? row[lang] ?? row.en : String(method || "");
}

/**
 * Find the label of a chosen shipping method among the server's methods.
 * The server owns the method list — this only picks the display name.
 * @param {Array<{id?: string, name?: string, label?: string}>} methods
 * @param {string} methodId
 * @param {string} lang
 * @returns {string}
 */
export function shippingLabel(methods, methodId, lang) {
  const row = (Array.isArray(methods) ? methods : []).find(
    (m) => m && String(m.id ?? m.methodId ?? "") === String(methodId || ""),
  );
  if (!row) return "";
  if (typeof row.label === "string" && row.label) {
    return row.label[lang] ?? row.label.en ?? row.label;
  }
  return row.name || "";
}

/** Methods the server actually offers, as an ordered list of keys. */
export function availablePaymentMethods(methods) {
  const row = methods && typeof methods === "object" ? methods : {};
  const list = [];
  if (row.online) list.push("online");
  if (row.cod) list.push("cod");
  if (row.cardtocard) list.push("cardtocard");
  return list;
}
