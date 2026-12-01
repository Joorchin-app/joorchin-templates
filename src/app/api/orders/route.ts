import { db } from "@/db";
import { orders, type OrderItem } from "@/db/schema";
import { deliveryAreas, deliveryDates, deliverySlots, normalizePhone, FREE_DELIVERY, DELIVERY_FEE } from "@/lib/catalog";
import { getProducts } from "@/lib/store";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") return Response.json({ error: "Please complete the delivery details." }, { status: 400 });
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? normalizePhone(body.phone) : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    if (name.length < 2 || name.length > 120 || !/^9715\d{8}$/.test(phone) || address.length < 8 || address.length > 500) {
      return Response.json({ error: "Please enter your name, a valid UAE mobile number, and a complete address.", errorFa: "لطفاً نام، شماره موبایل معتبر امارات و نشانی کامل را وارد کنید." }, { status: 400 });
    }
    if (!deliveryAreas.includes(body.area) || !deliveryDates().includes(body.deliveryDate) || !deliverySlots.includes(body.deliverySlot)) {
      return Response.json({ error: "Please choose an available delivery area, date, and time.", errorFa: "لطفاً منطقه، روز و بازه زمانی معتبر را انتخاب کنید." }, { status: 400 });
    }
    if (typeof body.requestKey !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.requestKey)) {
      return Response.json({ error: "Please refresh your checkout and try again." }, { status: 400 });
    }
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 20) {
      return Response.json({ error: "Your basket must contain at least one product." }, { status: 400 });
    }
    const catalog = await getProducts();
    const merged = new Map<string, number>();
    for (const item of body.items) {
      if (!item || typeof item.productId !== "string" || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
        return Response.json({ error: "Please check your basket quantities." }, { status: 400 });
      }
      merged.set(item.productId, (merged.get(item.productId) ?? 0) + item.quantity);
    }
    const items: OrderItem[] = [];
    for (const [id, quantity] of merged) {
      const product = catalog.find((p) => p.id === id && p.inStock);
      if (!product || quantity > 20) return Response.json({ error: "A product is unavailable, or its quantity exceeds 20." }, { status: 400 });
      items.push({ productId: product.id, nameEn: product.nameEn, nameFa: product.nameFa, quantity, price: product.price, imageKey: product.imageKey, weight: product.weight, weightFa: product.weightFa });
    }
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= FREE_DELIVERY ? 0 : DELIVERY_FEE;
    const [inserted] = await db.insert(orders).values({ requestKey: body.requestKey, name, phone, address, area: body.area, deliveryDate: body.deliveryDate, deliverySlot: body.deliverySlot, items, subtotal, deliveryFee, total: subtotal + deliveryFee, language: body.language === "fa" ? "fa" : "en" }).onConflictDoNothing({ target: orders.requestKey }).returning();
    const order = inserted ?? (await db.select().from(orders).where(eq(orders.requestKey, body.requestKey)).limit(1))[0];
    if (!order) throw new Error("Order could not be saved");
    return Response.json({ reference: `TZ-${10000 + order.number}`, total: order.total, deliveryDate: order.deliveryDate, deliverySlot: order.deliverySlot, status: order.status }, { status: inserted ? 201 : 200 });
  } catch (error) {
    if (error instanceof SyntaxError) return Response.json({ error: "Invalid request." }, { status: 400 });
    console.error("Checkout failed", error);
    return Response.json({ error: "We couldn't save your order. Your basket is safe; please try again.", errorFa: "ثبت سفارش انجام نشد. سبد شما محفوظ است؛ لطفاً دوباره تلاش کنید." }, { status: 500 });
  }
}
