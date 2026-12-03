// Client-side mock of the /api/* route handlers.
// Replaces fetch() calls to /api/{cart,search,newsletter,orders,reviews,support}
// with in-memory equivalents over the seed data + cart/order stores.
import {
  addCartLine,
  getCartLines,
  getOrderByNumber,
  getReviewsForPart,
  removeCartLine,
  saveOrder,
  searchSuggestions,
  updateCartLine,
  type CartLine,
  type OrderRecord,
} from "@/lib/data";
import { getSessionId } from "@/lib/session";
import { shippingCentsFor, taxCentsFor, type ShippingMethod } from "@/lib/pricing";

type CartResponse = {
  items: CartLine[];
  count: number;
  subtotalCents: number;
};

function cartResponse(): CartResponse {
  const sessionId = getSessionId({ create: true });
  const lines = getCartLines(sessionId);
  return {
    items: lines,
    count: lines.reduce((total, item) => total + item.quantity, 0),
    subtotalCents: lines.reduce((total, item) => total + item.lineTotalCents, 0),
  };
}

/* ---------------- cart ---------------- */

export function cartGet(): CartResponse {
  return cartResponse();
}

export function cartAdd(partId: number, quantity: number): CartResponse {
  const sessionId = getSessionId({ create: true }) as string;
  addCartLine(sessionId, partId, quantity);
  return cartResponse();
}

export function cartPatch(partId: number, quantity: number): CartResponse {
  const sessionId = getSessionId({ create: true }) as string;
  updateCartLine(sessionId, partId, quantity);
  return cartResponse();
}

export function cartDelete(partId?: number, clearAll?: boolean): CartResponse {
  const sessionId = getSessionId({ create: true }) as string;
  removeCartLine(sessionId, partId, clearAll);
  return cartResponse();
}

/* ---------------- search ---------------- */

export async function searchGet(term: string) {
  if (!term.trim() || term.trim().length < 2) return { items: [] };
  const parts = await searchSuggestions(term, 6);
  return {
    items: parts.map((part) => ({
      slug: part.slug,
      name: part.name,
      brandName: part.brandName,
      categoryName: part.categoryName,
      priceCents: part.priceCents,
      imageUrl: part.imageUrl,
    })),
  };
}

/* ---------------- newsletter ---------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function newsletterPost(email: string, source: string) {
  const normalized = (email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(normalized)) {
    return { ok: false as const, error: "نشانی ایمیل معتبر وارد کنید." };
  }
  return {
    ok: true as const,
    message: "در فهرست قرار گرفتید — قیمت‌های تعاونی هر سه‌شنبه ارسال می‌شود.",
  };
}

/* ---------------- orders ---------------- */

const EMAIL_RE_ORDER = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const METHODS: ShippingMethod[] = ["ground", "express", "pickup"];

export type OrderInput = {
  customerName?: string;
  email?: string;
  phone?: string;
  company?: string;
  address1?: string;
  city?: string;
  region?: string;
  postalCode?: string;
  country?: string;
  shippingMethod?: string;
  vehicle?: string;
};

export function ordersPost(input: OrderInput) {
  const name = (input.customerName ?? "").trim();
  const email = (input.email ?? "").trim().toLowerCase();
  const method = METHODS.includes(input.shippingMethod as ShippingMethod)
    ? (input.shippingMethod as ShippingMethod)
    : "ground";

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.customerName = "نام گیرنده را وارد کنید.";
  if (!EMAIL_RE_ORDER.test(email)) errors.email = "نشانی ایمیل معتبر وارد کنید.";
  if (!input.address1 || input.address1.trim().length < 4) errors.address1 = "نشانی خیابان را وارد کنید.";
  if (!input.city || input.city.trim().length < 2) errors.city = "نام شهر را وارد کنید.";
  if (!input.postalCode || input.postalCode.trim().length < 3) errors.postalCode = "کد پستی را وارد کنید.";
  if (Object.keys(errors).length > 0) {
    return { ok: false as const, errors };
  }

  const sessionId = getSessionId({ create: true }) as string;
  const lines = getCartLines(sessionId);
  if (lines.length === 0) {
    return { ok: false as const, error: "سبد خرید شما خالی است." };
  }

  const subtotalCents = lines.reduce((total, line) => total + line.lineTotalCents, 0);
  const shippingCents = shippingCentsFor(method, subtotalCents);
  const taxCents = taxCentsFor(subtotalCents);
  const number = orderNumber();

  const order: OrderRecord = {
    id: 0,
    orderNumber: number,
    sessionId,
    customerName: name.slice(0, 120),
    email,
    phone: (input.phone ?? "").slice(0, 40),
    company: (input.company ?? "").slice(0, 120),
    address1: (input.address1 ?? "").slice(0, 160),
    city: (input.city ?? "").slice(0, 96),
    region: (input.region ?? "").slice(0, 96),
    postalCode: (input.postalCode ?? "").slice(0, 32),
    country: (input.country ?? "ایران").slice(0, 64),
    shippingMethod: method,
    vehicle: (input.vehicle ?? "").slice(0, 160),
    subtotalCents,
    shippingCents,
    taxCents,
    totalCents: subtotalCents + shippingCents + taxCents,
    status: "processing",
    createdAt: new Date().toISOString(),
    items: lines.map((line) => ({
      partId: line.partId,
      name: line.name,
      sku: line.sku,
      imageUrl: line.imageUrl,
      unitPriceCents: line.priceCents,
      quantity: line.quantity,
    })),
  };
  saveOrder(order);

  // clear cart after order
  removeCartLine(sessionId, undefined, true);

  return { ok: true as const, orderNumber: number, totalCents: order.totalCents };
}

export async function ordersGet(number: string) {
  if (!number) return { ok: false as const, error: "شماره سفارش لازم است." };
  const result = await getOrderByNumber(number.trim().toUpperCase());
  if (!result) return { ok: false as const, error: "این شماره سفارش را پیدا نکردیم." };
  const { order, items } = result;
  return {
    ok: true as const,
    order: {
      orderNumber: order.orderNumber,
      status: order.status,
      createdAt: order.createdAt,
      totalCents: order.totalCents,
      customerName: order.customerName,
      city: order.city,
      region: order.region,
      shippingMethod: order.shippingMethod,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      items: items.map((item) => ({
        name: item.name,
        sku: item.sku,
        quantity: item.quantity,
        unitPriceCents: item.unitPriceCents,
      })),
    },
  };
}

export function orderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const noise = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0");
  return `APX-${stamp}${noise}`;
}

/* ---------------- reviews ---------------- */

export function reviewsPost(input: {
  partId?: number;
  author?: string;
  rating?: number;
  title?: string;
  body?: string;
}) {
  const partId = Number(input.partId);
  const author = (input.author ?? "").trim();
  const title = (input.title ?? "").trim();
  const text = (input.body ?? "").trim();
  const rating = Math.min(5, Math.max(1, Number(input.rating ?? 5)));

  if (!partId || author.length < 2 || text.length < 12) {
    return { ok: false as const, error: "نام خود را بنویسید و حداقل یک جمله توضیح اضافه کنید." };
  }

  getReviewsForPart(partId);
  return { ok: true as const, message: "ممنون — نظر شما منتشر شد." };
}

/* ---------------- support ---------------- */

const SUPPORT_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function supportPost(input: {
  name?: string;
  email?: string;
  topic?: string;
  vehicle?: string;
  message?: string;
}) {
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim().toLowerCase();
  const message = (input.message ?? "").trim();

  if (name.length < 2 || !SUPPORT_EMAIL_RE.test(email) || message.length < 10) {
    return {
      ok: false as const,
      error: "نام، ایمیل معتبر و کمی بیشتر توضیح بنویسید.",
    };
  }

  const ticketId = 1000 + Math.floor(Math.random() * 8999);
  return {
    ok: true as const,
    message: `درخواست شماره ${ticketId} ثبت شد — در یک ساعت کاری، از ۷ صبح تا ۷ عصر، پاسخ می‌دهیم.`,
  };
}
