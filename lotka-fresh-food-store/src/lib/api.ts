/* ------------------------------------------------------------------ */
/* Mock API — replaces the Next.js API routes.                         */
/* Auth / orders / messages persist to localStorage.                   */
/* ------------------------------------------------------------------ */

import { joorchinStatus } from "./joorchin";
import { getProducts } from "./data";

const OTP_STORE = "lotka_otp_v1";
const SESSION_STORE = "lotka_session_v1";
const ORDERS_STORE = "lotka_orders_v1";
const MESSAGES_STORE = "lotka_messages_v1";
const SUBSCRIBERS_STORE = "lotka_subscribers_v1";

export type User = {
  sub: string;
  phone: string;
  fullName: string | null;
  exp: number;
};

export type OrderItem = {
  productSlug: string;
  nameFa: string;
  variant: string | null;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type Order = {
  id: string;
  orderNumber: string;
  phone: string;
  fullName: string;
  address: string | null;
  city: string;
  note: string | null;
  deliveryMethod: string;
  paymentMethod: string;
  status: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  gatewayRef: string | null;
  gateway: string;
  createdAt: string;
  items: OrderItem[];
};

export function delay<T>(value: T, ms = 150): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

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

function genOrderNumber(): string {
  const hex = Math.random().toString(16).slice(2, 6).toUpperCase();
  return `LT-${hex}`;
}

/* ------------------------------ joorchin status ----------------------- */

export async function joorchinStatusGet(): Promise<{
  configured: boolean;
  serverUrl: string | null;
  appId: string | null;
  mode: "live" | "local";
  base: string;
  setup: string | null;
}> {
  return delay(joorchinStatus());
}

/* ------------------------------ auth ----------------------------------- */

function genOtp(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function genSub(): string {
  return `user-${Math.random().toString(36).slice(2, 10)}`;
}

export async function authRequestOtp(body: {
  phone: string;
}): Promise<{ ok: true; devCode?: string; error?: never } | { ok: false; error: string }> {
  const phone = String(body.phone ?? "").trim();
  if (!/^0\d{10}$/.test(phone)) {
    return delay({ ok: false, error: "شمارهٔ موبایل نامعتبر است" });
  }
  const code = genOtp();
  const store = readJSON<Record<string, { code: string; expiresAt: number }>>(OTP_STORE, {});
  store[phone] = { code, expiresAt: Date.now() + 5 * 60 * 1000 };
  writeJSON(OTP_STORE, store);

  const status = joorchinStatus();
  // In local mode, return the code so the UI can display it
  const result: { ok: true; devCode?: string } = { ok: true };
  if (status.mode === "local") result.devCode = code;
  return delay(result);
}

export async function authVerifyOtp(body: {
  phone: string;
  otp: string;
  fullName?: string;
}): Promise<{ ok: true; user: User } | { ok: false; error: string }> {
  const phone = String(body.phone ?? "").trim();
  const otp = String(body.otp ?? "").trim();
  if (!/^0\d{10}$/.test(phone)) {
    return delay({ ok: false, error: "شمارهٔ موبایل نامعتبر است" });
  }
  const store = readJSON<Record<string, { code: string; expiresAt: number }>>(OTP_STORE, {});
  const entry = store[phone];
  if (!entry) return delay({ ok: false, error: "کد قبلاً ارسال نشده است" });
  if (entry.expiresAt < Date.now()) {
    delete store[phone];
    writeJSON(OTP_STORE, store);
    return delay({ ok: false, error: "کد منقضی شد، دوباره ارسال کنید" });
  }
  if (entry.code !== otp) {
    return delay({ ok: false, error: "کد درست نیست" });
  }
  delete store[phone];
  writeJSON(OTP_STORE, store);

  const sub = genSub();
  const user: User = {
    sub,
    phone,
    fullName: body.fullName?.trim() || null,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  writeJSON(SESSION_STORE, user);
  return delay({ ok: true, user });
}

export async function authMe(): Promise<{ user: User | null }> {
  const user = readJSON<User | null>(SESSION_STORE, null);
  if (!user || user.exp < Date.now()) {
    if (user) localStorage.removeItem(SESSION_STORE);
    return delay({ user: null });
  }
  return delay({ user });
}

export async function authLogout(): Promise<{ ok: true }> {
  localStorage.removeItem(SESSION_STORE);
  return delay({ ok: true });
}

/* ------------------------------ orders -------------------------------- */

export async function ordersList(): Promise<{ orders: Order[] }> {
  return delay({ orders: readJSON<Order[]>(ORDERS_STORE, []) });
}

export async function ordersCreate(body: {
  lines: Array<{ slug: string; variant: string; qty: number; unitPrice: number }>;
  customer: { fullName: string; phone: string; address: string; city: string; note: string };
  deliveryMethod: string;
  paymentMethod: string;
}): Promise<{ ok: true; order: Order; paymentUrl: string } | { ok: false; error: string }> {
  const lines = body.lines;
  if (!lines.length) return delay({ ok: false, error: "سبد خرید خالی است" });
  if (!body.customer.fullName?.trim()) return delay({ ok: false, error: "نام کامل را وارد کنید" });
  if (!/^0\d{10}$/.test(body.customer.phone)) return delay({ ok: false, error: "شمارهٔ موبایل نامعتبر است" });

  const subtotal = lines.reduce((s, l) => s + l.unitPrice * l.qty, 0);
  const discount =
    subtotal >= 5000000 ? Math.round(subtotal * 0.12) : subtotal >= 2500000 ? Math.round(subtotal * 0.07) : 0;
  const deliveryFee =
    body.deliveryMethod === "pickup" || subtotal >= 2000000 ? 0 : 89000;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const orderNumber = genOrderNumber();
  const order: Order = {
    id: `ord-${Math.random().toString(36).slice(2, 10)}`,
    orderNumber,
    phone: body.customer.phone,
    fullName: body.customer.fullName,
    address: body.customer.address || null,
    city: body.customer.city || "لاهیجان",
    note: body.customer.note || null,
    deliveryMethod: body.deliveryMethod,
    paymentMethod: body.paymentMethod,
    status: body.paymentMethod === "online" ? "awaiting_payment" : "confirmed",
    subtotal,
    discount,
    deliveryFee,
    total,
    gatewayRef: null,
    gateway: body.paymentMethod === "online" ? "simulated" : "cod",
    createdAt: new Date().toISOString(),
    items: lines.map((l) => ({
      productSlug: l.slug,
      nameFa: l.nameFa ?? l.slug,
      variant: l.variant || null,
      quantity: l.qty,
      unitPrice: l.unitPrice,
      lineTotal: l.unitPrice * l.qty,
    })),
  };

  // Lookup display names from the seed catalog
  const bySlug = new Map(getProducts().map((p) => [p.slug, p.nameFa]));
  order.items = order.items.map((it) => ({
    ...it,
    nameFa: bySlug.get(it.productSlug) ?? it.nameFa,
  }));

  const orders = readJSON<Order[]>(ORDERS_STORE, []);
  orders.unshift(order);
  writeJSON(ORDERS_STORE, orders);

  return delay({
    ok: true,
    order,
    paymentUrl: `/checkout/success?order=${orderNumber}&gateway=${order.gateway}`,
  });
}

export async function ordersConfirm(body: {
  orderNumber: string;
}): Promise<{ ok: true; order: Order | null } | { ok: false; error: string }> {
  const orderNumber = String(body.orderNumber ?? "").trim();
  const orders = readJSON<Order[]>(ORDERS_STORE, []);
  const order = orders.find((o) => o.orderNumber === orderNumber);
  if (!order) return delay({ ok: false, error: "سفارش پیدا نشد" });
  order.status = "paid";
  order.gatewayRef = `SIM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  writeJSON(ORDERS_STORE, orders);
  return delay({ ok: true, order });
}

export async function orderGet(orderNumber: string): Promise<Order | null> {
  const orders = readJSON<Order[]>(ORDERS_STORE, []);
  return delay(orders.find((o) => o.orderNumber === orderNumber) ?? null);
}

/* ------------------------------ contact -------------------------------- */

export async function contactPost(body: {
  name: string;
  phone: string;
  subject?: string;
  body: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const text = String(body.body ?? "").trim();
  if (name.length < 2) return delay({ ok: false, error: "نام را وارد کنید" });
  if (!/^0\d{10}$/.test(phone)) return delay({ ok: false, error: "شمارهٔ موبایل نامعتبر است" });
  if (text.length < 5) return delay({ ok: false, error: "متن پیام خیلی کوتاه است" });
  const messages = readJSON<unknown[]>(MESSAGES_STORE, []);
  messages.push({
    name,
    phone,
    subject: body.subject || null,
    body: text,
    createdAt: new Date().toISOString(),
  });
  writeJSON(MESSAGES_STORE, messages);
  return delay({ ok: true });
}
