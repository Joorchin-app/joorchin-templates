import { saveSubscriber, commerceMessage } from "@/site/services";
import {
  variantStock,
  variantById,
  productById,
  getOrder
} from "./data";
const CART_KEY = "jt_cart_v1";
const WISH_KEY = "jt_wishlist_v1";
const ORDERS_KEY = "jt_orders_v1";
const SUBS_KEY = "jt_subscribers_v1";
const CART_COOKIE = "jt_cart";
const SID_COOKIE = "jt_sid";
const HOLD_SECONDS = 10 * 60;
function delay(value, ms = 120) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}
function ensureCartId() {
  let id = localStorage.getItem(CART_COOKIE);
  if (!id) {
    id = `cart-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
    localStorage.setItem(CART_COOKIE, id);
  }
  return id;
}
function getSid() {
  let sid = localStorage.getItem(SID_COOKIE);
  if (!sid) {
    sid = `sid-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(SID_COOKIE, sid);
  }
  return sid;
}
function emptyCart() {
  return { id: "", lines: [], count: 0, subtotal: 0, savings: 0, holdSecondsLeft: 0 };
}
function readCartId() {
  return localStorage.getItem(CART_COOKIE);
}
function readSessionId() {
  return getSid();
}
function ensureCart() {
  return ensureCartId();
}
function loadCart(cartId) {
  if (!cartId) return emptyCart();
  const items = readJSON(CART_KEY, []);
  const lines = [];
  for (const item of items) {
    const v = variantById(item.variantId);
    if (!v) continue;
    const p = productById(v.productId);
    if (!p) continue;
    const variant = p.variants.find((x) => x.id === item.variantId);
    if (!variant) continue;
    lines.push({
      variantId: item.variantId,
      productId: p.id,
      slug: p.slug,
      name: p.name,
      line: p.line,
      colorName: p.colorName,
      colorHex: p.colorHex,
      size: variant.size,
      sku: variant.sku,
      price: p.price,
      compareAt: p.compareAt,
      image: p.image,
      stock: variant.stock,
      qty: item.qty,
      total: p.price * item.qty
    });
  }
  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const savings = lines.reduce((a, l) => a + (l.compareAt ? (l.compareAt - l.price) * l.qty : 0), 0);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  return { id: cartId, lines, count, subtotal, savings, holdSecondsLeft: HOLD_SECONDS };
}
function setQty(cartId, variantId, qty) {
  const items = readJSON(CART_KEY, []);
  const idx = items.findIndex((i) => i.variantId === variantId);
  if (qty <= 0) {
    if (idx >= 0) items.splice(idx, 1);
  } else if (idx >= 0) {
    items[idx].qty = qty;
  } else {
    items.push({ variantId, qty });
  }
  writeJSON(CART_KEY, items);
}
function addMany(cartId, entries) {
  for (const e of entries) setQty(cartId, e.variantId, e.qty);
}
function clearCart(cartId) {
  writeJSON(CART_KEY, []);
}
function touchHold() {
  return HOLD_SECONDS;
}
async function cartGet() {
  const cartId = readCartId();
  const cart = loadCart(cartId);
  return delay({
    count: cart.count,
    subtotal: cart.subtotal,
    savings: cart.savings,
    holdSecondsLeft: cart.holdSecondsLeft,
    lines: cart.lines
  });
}
async function cartPost(body) {
  const cartId = ensureCart();
  if (Array.isArray(body.entries)) {
    for (const e of body.entries) {
      const problem = checkVariant(e.variantId, e.qty ?? 1);
      if (problem) return delay({ error: problem });
    }
    addMany(cartId, body.entries);
  } else {
    const variantId = Number(body.variantId);
    const qty = Number(body.qty ?? 1);
    if (!variantId) return delay({ error: "Missing variant" });
    const problem = checkVariant(variantId, qty);
    if (problem) return delay({ error: problem });
    setQty(cartId, variantId, qty);
  }
  const cart = loadCart(cartId);
  return delay({ ok: true, count: cart.count, subtotal: cart.subtotal, lines: cart.lines });
}
async function cartPatch(body) {
  const cartId = ensureCart();
  setQty(cartId, Number(body.variantId), Number(body.qty));
  const cart = loadCart(cartId);
  return delay({ ok: true, count: cart.count, subtotal: cart.subtotal, lines: cart.lines });
}
async function cartDelete() {
  const cartId = readCartId();
  if (cartId) clearCart(cartId);
  return delay({ ok: true, count: 0, subtotal: 0, lines: [] });
}
async function cartPut() {
  ensureCart();
  return delay({ ok: true, holdSecondsLeft: touchHold() });
}
function checkVariant(variantId, qty) {
  const stock = variantStock(variantId);
  const v = variantById(variantId);
  if (!v) return "That size is no longer available.";
  if (stock < qty) return `Only ${stock} left in size ${v.size} \u2014 adjust your bag.`;
  return null;
}
function readWishlist() {
  return readJSON(WISH_KEY, []);
}
function writeWishlist(ids) {
  writeJSON(WISH_KEY, ids);
}
async function wishlistGet() {
  return delay({ ids: readWishlist() });
}
async function wishlistPost(body) {
  const ids = new Set(readWishlist());
  if (body.on) {
    ids.add(Number(body.productId));
  } else {
    ids.delete(Number(body.productId));
  }
  writeWishlist([...ids]);
  return delay({ ok: true, ids: [...ids] });
}
async function newsletterPost({email,source}) { await saveSubscriber(email,source); return {ok:true};
}
async function reviewPost() { return {error:"Reviews require ecommerce product provisioning and moderation setup."};
}
function makeReview(body) {
  return {
    id: Math.floor(Math.random() * 1e5) + 1,
    productId: body.productId,
    author: body.author,
    location: String(body.location ?? "").trim() || "United States",
    rating: body.rating,
    title: body.title,
    body: body.body,
    fit: body.fit ?? null,
    verified: body.verified ?? false,
    helpful: 0,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function getStoredReviews(productId) {
  return readJSON(`jt_reviews_${productId}`, []);
}
import { discountFor, shippingFor, GIFT_THRESHOLD } from "./commerce";
import { money } from "./format";
function genOrderId() {
  const hex = Math.random().toString(16).slice(2, 6).toUpperCase();
  return `JT-${hex}`;
}
async function checkoutPost() { return {error:commerceMessage};
}
async function orderGet() { return null;
}
export {
  CART_COOKIE,
  HOLD_SECONDS,
  SID_COOKIE,
  addMany,
  cartDelete,
  cartGet,
  cartPatch,
  cartPost,
  cartPut,
  checkoutPost,
  clearCart,
  delay,
  ensureCart,
  getOrder,
  getStoredReviews,
  loadCart,
  newsletterPost,
  orderGet,
  readCartId,
  readSessionId,
  reviewPost,
  setQty,
  touchHold,
  wishlistGet,
  wishlistPost
};
