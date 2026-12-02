import { db } from "@/db";
import { cartItems, orderItems, orders } from "@/db/schema";
import { getCartLines, getOrderByNumber } from "@/lib/queries";
import { getSessionId } from "@/lib/session";
import { orderNumber, shippingCentsFor, taxCentsFor, type ShippingMethod } from "@/lib/pricing";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const METHODS: ShippingMethod[] = ["ground", "express", "pickup"];

type OrderInput = {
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

export async function POST(request: Request) {
  const sessionId = (await getSessionId({ create: true })) as string;
  const body = (await request.json().catch(() => ({}))) as OrderInput;

  const name = (body.customerName ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();
  const method = METHODS.includes(body.shippingMethod as ShippingMethod)
    ? (body.shippingMethod as ShippingMethod)
    : "ground";

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.customerName = "نام گیرنده را وارد کنید.";
  if (!EMAIL.test(email)) errors.email = "نشانی ایمیل معتبر وارد کنید.";
  if (!body.address1 || body.address1.trim().length < 4) errors.address1 = "نشانی خیابان را وارد کنید.";
  if (!body.city || body.city.trim().length < 2) errors.city = "نام شهر را وارد کنید.";
  if (!body.postalCode || body.postalCode.trim().length < 3) errors.postalCode = "کد پستی را وارد کنید.";
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const lines = await getCartLines(sessionId);
  if (lines.length === 0) {
    return Response.json({ ok: false, error: "سبد خرید شما خالی است." }, { status: 400 });
  }

  const subtotalCents = lines.reduce((total, line) => total + line.lineTotalCents, 0);
  const shippingCents = shippingCentsFor(method, subtotalCents);
  const taxCents = taxCentsFor(subtotalCents);
  const number = orderNumber();

  const [order] = await db
    .insert(orders)
    .values({
      orderNumber: number,
      sessionId,
      customerName: name.slice(0, 120),
      email,
      phone: (body.phone ?? "").slice(0, 40),
      company: (body.company ?? "").slice(0, 120),
      address1: (body.address1 ?? "").slice(0, 160),
      city: (body.city ?? "").slice(0, 96),
      region: (body.region ?? "").slice(0, 96),
      postalCode: (body.postalCode ?? "").slice(0, 32),
      country: (body.country ?? "ایران").slice(0, 64),
      shippingMethod: method,
      vehicle: (body.vehicle ?? "").slice(0, 160),
      subtotalCents,
      shippingCents,
      taxCents,
      totalCents: subtotalCents + shippingCents + taxCents,
      status: "processing",
    })
    .returning();

  await db.insert(orderItems).values(
    lines.map((line) => ({
      orderId: order.id,
      partId: line.partId,
      name: line.name,
      sku: line.sku,
      imageUrl: line.imageUrl,
      unitPriceCents: line.priceCents,
      quantity: line.quantity,
    })),
  );

  await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));

  return Response.json({ ok: true, orderNumber: number, totalCents: order.totalCents });
}

export async function GET(request: Request) {
  const number = new URL(request.url).searchParams.get("number");
  if (!number) {
    return Response.json({ ok: false, error: "شماره سفارش لازم است." }, { status: 400 });
  }
  const record = await getOrderByNumber(number.trim().toUpperCase());
  if (!record) {
    return Response.json({ ok: false, error: "این شماره سفارش را پیدا نکردیم." }, { status: 404 });
  }
  return Response.json({
    ok: true,
    order: {
      orderNumber: record.order.orderNumber,
      status: record.order.status,
      createdAt: record.order.createdAt,
      totalCents: record.order.totalCents,
      customerName: record.order.customerName,
      city: record.order.city,
      region: record.order.region,
      shippingMethod: record.order.shippingMethod,
      itemCount: record.items.reduce((total, item) => total + item.quantity, 0),
      items: record.items.map((item) => ({
        name: item.name,
        sku: item.sku,
        quantity: item.quantity,
        unitPriceCents: item.unitPriceCents,
      })),
    },
  });
}
