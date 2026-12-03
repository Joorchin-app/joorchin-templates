/* ------------------------------------------------------------------ */
/* Mock API — replaces the Next.js API routes.                         */
/* Cart / wishlist persist to localStorage; checkout / reviews /       */
/* newsletter operate on seed data + localStorage.                     */
/* ------------------------------------------------------------------ */

import {
  variantStock,
  variantById,
  productById,
  getOrder,
} from "./data";
import type { CartLine, Cart } from "./cart";
import type { OrderRow } from "./data";

const CART_KEY = "jt_cart_v1";
const WISH_KEY = "jt_wishlist_v1";
const ORDERS_KEY = "jt_orders_v1";
const SUBS_KEY = "jt_subscribers_v1";

export const CART_COOKIE = "jt_cart";
export const SID_COOKIE = "jt_sid";
export const HOLD_SECONDS = 10 * 60;

export function delay<T>(value: T, ms = 120): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/* ------------------------------ helpers ------------------------------ */

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

function ensureCartId(): string {
  let id = localStorage.getItem(CART_COOKIE);
  if (!id) {
    id = `cart-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
    localStorage.setItem(CART_COOKIE, id);
  }
  return id;
}

function getSid(): string {
  let sid = localStorage.getItem(SID_COOKIE);
  if (!sid) {
    sid = `sid-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(SID_COOKIE, sid);
  }
  return sid;
}

function emptyCart(): Cart {
  return { id: "", lines: [], count: 0, subtotal: 0, savings: 0, holdSecondsLeft: 0 };
}

export function readCartId(): string | null {
  return localStorage.getItem(CART_COOKIE);
}

export function readSessionId(): string {
  return getSid();
}

export function ensureCart(): string {
  return ensureCartId();
}

export function loadCart(cartId: string | null): Cart {
  if (!cartId) return emptyCart();
  const items = readJSON<Array<{ variantId: number; qty: number }>>(CART_KEY, []);
  const lines: CartLine[] = [];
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
      total: p.price * item.qty,
    });
  }
  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const savings = lines.reduce((a, l) => a + (l.compareAt ? (l.compareAt - l.price) * l.qty : 0), 0);
  const count = lines.reduce((a, l) => a + l.qty, 0);
  return { id: cartId, lines, count, subtotal, savings, holdSecondsLeft: HOLD_SECONDS };
}

export function setQty(cartId: string, variantId: number, qty: number) {
  const items = readJSON<Array<{ variantId: number; qty: number }>>(CART_KEY, []);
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

export function addMany(cartId: string, entries: Array<{ variantId: number; qty: number }>) {
  for (const e of entries) setQty(cartId, e.variantId, e.qty);
}

export function clearCart(cartId: string) {
  writeJSON(CART_KEY, []);
}

export function touchHold(): number {
  return HOLD_SECONDS;
}

/* ------------------------------ API: cart ---------------------------- */

export async function cartGet(): Promise<{
  count: number;
  subtotal: number;
  savings: number;
  holdSecondsLeft: number;
  lines: CartLine[];
}> {
  const cartId = readCartId();
  const cart = loadCart(cartId);
  return delay({
    count: cart.count,
    subtotal: cart.subtotal,
    savings: cart.savings,
    holdSecondsLeft: cart.holdSecondsLeft,
    lines: cart.lines,
  });
}

export async function cartPost(body: {
  variantId?: number;
  qty?: number;
  entries?: Array<{ variantId: number; qty: number }>;
}): Promise<{ ok: true; count: number; subtotal: number; lines: CartLine[] } | { error: string }> {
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

export async function cartPatch(body: {
  variantId: number;
  qty: number;
}): Promise<{ ok: true; count: number; subtotal: number; lines: CartLine[] }> {
  const cartId = ensureCart();
  setQty(cartId, Number(body.variantId), Number(body.qty));
  const cart = loadCart(cartId);
  return delay({ ok: true, count: cart.count, subtotal: cart.subtotal, lines: cart.lines });
}

export async function cartDelete(): Promise<{ ok: true; count: number; subtotal: number; lines: CartLine[] }> {
  const cartId = readCartId();
  if (cartId) clearCart(cartId);
  return delay({ ok: true, count: 0, subtotal: 0, lines: [] });
}

export async function cartPut(): Promise<{ ok: true; holdSecondsLeft: number }> {
  ensureCart();
  return delay({ ok: true, holdSecondsLeft: touchHold() });
}

function checkVariant(variantId: number, qty: number): string | null {
  const stock = variantStock(variantId);
  const v = variantById(variantId);
  if (!v) return "That size is no longer available.";
  if (stock < qty) return `Only ${stock} left in size ${v.size} — adjust your bag.`;
  return null;
}

/* ------------------------------ API: wishlist ------------------------- */

function readWishlist(): number[] {
  return readJSON<number[]>(WISH_KEY, []);
}

function writeWishlist(ids: number[]) {
  writeJSON(WISH_KEY, ids);
}

export async function wishlistGet(): Promise<{ ids: number[] }> {
  return delay({ ids: readWishlist() });
}

export async function wishlistPost(body: {
  productId: number;
  on: boolean;
}): Promise<{ ok: true; ids: number[] } | { error: string }> {
  const ids = new Set(readWishlist());
  if (body.on) {
    ids.add(Number(body.productId));
  } else {
    ids.delete(Number(body.productId));
  }
  writeWishlist([...ids]);
  return delay({ ok: true, ids: [...ids] });
}

/* ------------------------------ API: newsletter ---------------------- */

export async function newsletterPost(body: {
  email: string;
  source: string;
}): Promise<{ ok: true; total: number } | { error: string }> {
  const value = String(body.email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    return delay({ error: "Enter a valid email address." });
  }
  const subs = readJSON<string[]>(SUBS_KEY, []);
  if (subs.includes(value)) {
    return delay({ error: "You are already on the list." });
  }
  subs.push(value);
  writeJSON(SUBS_KEY, subs);
  return delay({ ok: true, total: subs.length });
}

/* ------------------------------ API: reviews -------------------------- */

export type NewReview = {
  productId: number;
  rating: number;
  author: string;
  title: string;
  body: string;
  location?: string;
  fit?: string;
  verified?: boolean;
};

export async function reviewPost(body: NewReview): Promise<
  { ok: true; review: ReturnType<typeof makeReview> } | { error: string }
> {
  const productId = Number(body.productId);
  const rating = Number(body.rating);
  const author = String(body.author ?? "").trim();
  const title = String(body.title ?? "").trim();
  const text = String(body.body ?? "").trim();
  if (!productId || !rating || rating < 1 || rating > 5) {
    return delay({ error: "Choose a rating between 1 and 5." });
  }
  if (author.length < 2) return delay({ error: "Add your name." });
  if (title.length < 3) return delay({ error: "Add a short headline." });
  if (text.length < 15) return delay({ error: "Tell us a little more (15 characters minimum)." });

  const review = makeReview(body);
  const key = `jt_reviews_${productId}`;
  const reviews = readJSON<Array<ReturnType<typeof makeReview>>>(key, []);
  reviews.unshift(review);
  writeJSON(key, reviews);
  return delay({ ok: true, review });
}

function makeReview(body: NewReview) {
  return {
    id: Math.floor(Math.random() * 100000) + 1,
    productId: body.productId,
    author: body.author,
    location: String(body.location ?? "").trim() || "United States",
    rating: body.rating,
    title: body.title,
    body: body.body,
    fit: body.fit ?? null,
    verified: body.verified ?? false,
    helpful: 0,
    createdAt: new Date().toISOString(),
  };
}

export function getStoredReviews(productId: number) {
  return readJSON<Array<ReturnType<typeof makeReview>>>(`jt_reviews_${productId}`, []);
}

/* ------------------------------ API: checkout ------------------------ */

import { discountFor, shippingFor, GIFT_THRESHOLD } from "./commerce";
import { money } from "./format";

function genOrderId(): string {
  const hex = Math.random().toString(16).slice(2, 6).toUpperCase();
  return `JT-${hex}`;
}

export async function checkoutPost(body: {
  email: string;
  name: string;
  phone?: string;
  address1: string;
  address2?: string;
  city: string;
  postcode: string;
  country: string;
  shipping: string;
  discountCode?: string;
}): Promise<{ ok: true; orderId: string; total: number } | { error: string }> {
  const cartId = readCartId();
  const cart = loadCart(cartId);
  if (!cart.lines.length) {
    return delay({ error: "Your bag is empty." });
  }

  const email = String(body.email ?? "").trim();
  const name = String(body.name ?? "").trim();
  const address1 = String(body.address1 ?? "").trim();
  const city = String(body.city ?? "").trim();
  const postcode = String(body.postcode ?? "").trim();
  const country = String(body.country ?? "United States").trim();
  const method = body.shipping === "express" ? "express" : "standard";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return delay({ error: "Enter a valid email address." });
  if (name.length < 2) return delay({ error: "Enter the name on the order." });
  if (address1.length < 4) return delay({ error: "Enter a street address." });
  if (!city) return delay({ error: "Enter a city." });
  if (!postcode) return delay({ error: "Enter a postal code." });

  for (const line of cart.lines) {
    const stock = variantStock(line.variantId);
    if (stock < line.qty) {
      return delay({ error: `Only ${Math.max(0, stock)} left of ${line.name} (${line.size}).` });
    }
  }

  let discountAmount = 0;
  let appliedCode: string | null = null;
  const rawCode = String(body.discountCode ?? "").trim();
  if (rawCode) {
    const d = discountFor(rawCode, cart.subtotal);
    if (!d.ok) return delay({ error: d.reason });
    discountAmount = d.amount;
    appliedCode = d.code;
  }

  const discounted = Math.max(0, cart.subtotal - discountAmount);
  const shipping = shippingFor(discounted, method as "standard" | "express");
  const total = discounted + shipping;
  const orderId = genOrderId();

  // persist order
  const orders = readJSON<OrderRow[]>(ORDERS_KEY, []);
  const itemRows = cart.lines.map((l, i) => ({
    id: i + 1,
    orderId,
    productId: l.productId,
    name: l.name,
    size: l.size,
    price: l.price,
    qty: l.qty,
    image: l.image,
  }));
  // gift over threshold
  if (discounted >= GIFT_THRESHOLD) {
    const tote = productById(7);
    if (tote && !cart.lines.some((l) => l.productId === tote.id)) {
      const giftVariant = tote.variants.find((v) => v.stock > 0);
      if (giftVariant) {
        itemRows.push({
          id: itemRows.length + 1,
          orderId,
          productId: tote.id,
          name: `${tote.name} — gift over ${money(GIFT_THRESHOLD)}`,
          size: giftVariant.size,
          price: 0,
          qty: 1,
          image: tote.image,
        });
      }
    }
  }
  orders.push({
    id: orderId,
    email,
    name,
    phone: body.phone ? String(body.phone) : null,
    address1,
    address2: body.address2 ? String(body.address2) : null,
    city,
    postcode,
    country,
    shippingMethod: method,
    shippingCost: shipping,
    discountCode: appliedCode,
    discountAmount,
    subtotal: cart.subtotal,
    total,
    status: "confirmed",
    createdAt: new Date(),
    items: itemRows,
  });
  writeJSON(ORDERS_KEY, orders);

  // decrement stock
  for (const line of cart.lines) {
    const v = variantById(line.variantId);
    if (v) {
      const p = productById(v.productId);
      if (p) {
        const variant = p.variants.find((x) => x.id === line.variantId);
        if (variant) variant.stock = Math.max(0, variant.stock - line.qty);
      }
    }
  }

  if (cartId) clearCart(cartId);

  return delay({ ok: true, orderId, total });
}

export async function orderGet(id: string): Promise<OrderRow | null> {
  const orders = readJSON<OrderRow[]>(ORDERS_KEY, []);
  return delay(orders.find((o) => o.id === id) ?? getOrder(id) ?? null);
}

export { getOrder };
