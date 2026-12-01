import { db } from "@/db";
import { orders } from "@/db/schema";
import { normalizePhone } from "@/lib/catalog";
import { and, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const reference = typeof body?.reference === "string" ? body.reference.trim().toUpperCase() : "";
    const phone = typeof body?.phone === "string" ? normalizePhone(body.phone) : "";
    if (!/^TZ-\d{5,9}$/.test(reference) || !/^9715\d{8}$/.test(phone)) {
      return Response.json({ error: "Please check your order reference and UAE mobile number.", errorFa: "لطفاً کد سفارش و شماره موبایل امارات را بررسی کنید." }, { status: 400 });
    }
    const [order] = await db.select({ number: orders.number, status: orders.status, total: orders.total, items: orders.items, deliveryDate: orders.deliveryDate, deliverySlot: orders.deliverySlot, area: orders.area }).from(orders).where(and(eq(orders.number, Number(reference.slice(3)) - 10000), eq(orders.phone, phone))).limit(1);
    if (!order) return Response.json({ error: "No matching order found. Please check the details and try again.", errorFa: "سفارشی یافت نشد. لطفاً اطلاعات را بررسی کرده و دوباره تلاش کنید." }, { status: 404 });
    return Response.json({ reference, status: order.status, total: order.total, items: order.items, deliveryDate: order.deliveryDate, deliverySlot: order.deliverySlot, area: order.area });
  } catch {
    return Response.json({ error: "Unable to look up your order right now. Please try again.", errorFa: "در حال حاضر امکان پیگیری سفارش وجود ندارد. دوباره تلاش کنید." }, { status: 500 });
  }
}
