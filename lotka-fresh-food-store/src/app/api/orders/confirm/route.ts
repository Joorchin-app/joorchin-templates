import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { getJoorchinClient, verifyJoorchinPayment } from "@/lib/joorchin";

export const dynamic = "force-dynamic";

/**
 * تأیید پرداخت.
 * در حالت زنده: استعلام از جورچین (`verifyPayment`)
 * در حالت نمایش: ثبت پرداخت شبیه‌سازی‌شده
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { orderNumber?: string };
  const orderNumber = String(body.orderNumber ?? "");
  if (!orderNumber) {
    return NextResponse.json({ ok: false, error: "شمارهٔ سفارش لازم است." }, { status: 400 });
  }

  try {
    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.orderNumber, orderNumber))
      .limit(1);
    const order = rows[0];
    if (!order) {
      return NextResponse.json({ ok: false, error: "سفارش پیدا نشد." }, { status: 404 });
    }
    if (order.status === "paid" || order.status === "confirmed") {
      return NextResponse.json({ ok: true, status: order.status, order });
    }

    if (order.gateway === "joorchin" && order.gatewayRef) {
      const client = await getJoorchinClient();
      const result = await verifyJoorchinPayment(client, order.gatewayRef);
      if (result?.ok) {
        const updated = await db
          .update(orders)
          .set({ status: "paid" })
          .where(eq(orders.id, order.id))
          .returning();
        return NextResponse.json({ ok: true, status: "paid", order: updated[0] });
      }
      if (result && !result.ok) {
        return NextResponse.json(
          { ok: false, error: "پرداخت توسط درگاه تأیید نشد." },
          { status: 402 },
        );
      }
    }

    const status = order.paymentMethod === "cod" ? "confirmed" : "paid";
    const updated = await db
      .update(orders)
      .set({
        status,
        gatewayRef: order.gatewayRef ?? `SIM-${orderNumber}`,
        gateway: order.gateway === "joorchin" ? order.gateway : "simulated",
      })
      .where(eq(orders.id, order.id))
      .returning();

    return NextResponse.json({ ok: true, status, order: updated[0] });
  } catch (err) {
    console.error("[orders/confirm]", err);
    return NextResponse.json(
      { ok: false, error: "تأیید پرداخت ممکن نشد؛ دوباره تلاش کنید." },
      { status: 500 },
    );
  }
}
