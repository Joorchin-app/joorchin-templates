import { NextResponse } from "next/server";
import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { createJoorchinPayment, getJoorchinClient } from "@/lib/joorchin";
import { sessionFromRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

type LineInput = { slug: string; variant?: string; qty?: number; unitPrice?: number };
type Body = {
  lines?: LineInput[];
  customer?: { fullName?: string; phone?: string; address?: string; city?: string; note?: string };
  deliveryMethod?: string;
  paymentMethod?: string;
};

const SHIPPING_FEE = 89000;
const FREE_SHIPPING_FROM = 2000000;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Body;
  const lines = Array.isArray(body.lines) ? body.lines : [];
  const customer = body.customer ?? {};
  const phone = String(customer.phone ?? "").replace(/[^\d]/g, "");
  const fullName = String(customer.fullName ?? "").trim();
  const deliveryMethod = body.deliveryMethod === "pickup" ? "pickup" : "courier";
  const paymentMethod = body.paymentMethod === "cod" ? "cod" : "online";

  if (!/^09\d{9}$/.test(phone)) {
    return NextResponse.json(
      { ok: false, error: "شمارهٔ موبایل معتبر وارد کنید." },
      { status: 400 },
    );
  }
  if (fullName.length < 3) {
    return NextResponse.json({ ok: false, error: "نام و نام خانوادگی لازم است." }, {
      status: 400,
    });
  }
  if (lines.length === 0) {
    return NextResponse.json({ ok: false, error: "سبد خرید خالی است." }, { status: 400 });
  }
  if (deliveryMethod === "courier" && String(customer.address ?? "").trim().length < 10) {
    return NextResponse.json(
      { ok: false, error: "برای ارسال با پیک، نشانی کامل لازم است." },
      { status: 400 },
    );
  }

  const slugs = [...new Set(lines.map((l) => String(l.slug)))];
  let dbRows: (typeof products.$inferSelect)[] = [];
  try {
    dbRows = await db.select().from(products).where(inArray(products.slug, slugs));
  } catch {
    dbRows = [];
  }
  const bySlug = new Map(dbRows.map((p) => [p.slug, p]));

  const items = lines
    .map((l) => {
      const p = bySlug.get(String(l.slug));
      if (!p) return null;
      const variants = (p.variants ?? []) as { label: string; mult: number }[];
      const variant =
        variants.find((v) => v.label === l.variant) ?? variants[0] ?? { label: p.unit, mult: 1 };
      const qty = Math.min(99, Math.max(1, Number(l.qty) || 1));
      const unitPrice = Math.round((p.priceToman * variant.mult) / 500) * 500;
      return {
        productSlug: p.slug,
        nameFa: p.nameFa,
        variant: variant.label,
        quantity: qty,
        unitPrice,
        lineTotal: unitPrice * qty,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (items.length === 0) {
    return NextResponse.json(
      { ok: false, error: "هیچ‌یک از کالاهای سبد در فروشگاه موجود نیست." },
      { status: 400 },
    );
  }

  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  // تخفیف پلکانی خودکار
  const discount =
    subtotal >= 5000000
      ? Math.round(subtotal * 0.12)
      : subtotal >= 2500000
        ? Math.round(subtotal * 0.07)
        : 0;
  const deliveryFee =
    deliveryMethod === "pickup" || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + deliveryFee;
  const orderNumber = `LT-${Date.now().toString(36).toUpperCase()}${Math.floor(
    10 + Math.random() * 89,
  )}`;

  try {
    const inserted = await db
      .insert(orders)
      .values({
        orderNumber,
        phone,
        fullName,
        address: String(customer.address ?? "").trim() || null,
        city: String(customer.city ?? "لاهیجان").trim() || "لاهیجان",
        note: String(customer.note ?? "").trim() || null,
        deliveryMethod,
        paymentMethod,
        status: paymentMethod === "cod" ? "pending" : "awaiting_payment",
        subtotal,
        discount,
        deliveryFee,
        total,
        gateway: "joorchin",
      })
      .returning();

    const orderId = inserted[0].id;
    await db.insert(orderItems).values(items.map((i) => ({ ...i, orderId })));
  } catch (err) {
    console.error("[orders] insert failed:", err);
    return NextResponse.json(
      { ok: false, error: "ثبت سفارش ممکن نشد؛ لطفاً دوباره تلاش کنید." },
      { status: 500 },
    );
  }

  // پرداخت آنلاین از مسیر جورچین
  if (paymentMethod === "online") {
    const client = await getJoorchinClient();
    const payment = await createJoorchinPayment(client, {
      amount: total,
      currency: "IRR",
      orderNumber,
      description: `سفارش ${orderNumber} از لوتکا`,
      callbackUrl: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/checkout/success?order=${orderNumber}`,
      customer: { phone, fullName },
    });

    if (payment?.url) {
      try {
        await db
          .update(orders)
          .set({ gatewayRef: payment.ref, gateway: "joorchin" })
          .where(eq(orders.orderNumber, orderNumber));
      } catch {
        /* ادامه بده */
      }
      return NextResponse.json({
        ok: true,
        orderNumber,
        gateway: "joorchin",
        paymentUrl: payment.url,
      });
    }

    return NextResponse.json({
      ok: true,
      orderNumber,
      gateway: "simulated",
      paymentUrl: `/checkout/success?order=${orderNumber}&gateway=simulated`,
    });
  }

  return NextResponse.json({
    ok: true,
    orderNumber,
    gateway: "cod",
    paymentUrl: `/checkout/success?order=${orderNumber}`,
  });
}



export async function GET(req: Request) {
  const session = sessionFromRequest(req);
  const url = new URL(req.url);
  const orderNumber = url.searchParams.get("order");

  try {
    if (orderNumber) {
      const rows = await db
        .select()
        .from(orders)
        .where(eq(orders.orderNumber, orderNumber))
        .limit(1);
      const order = rows[0];
      if (!order) return NextResponse.json({ ok: false, error: "سفارش پیدا نشد." }, { status: 404 });
      const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
      const allowed = !session || session.phone === order.phone;
      if (!allowed) {
        return NextResponse.json({ ok: false, error: "دسترسی مجاز نیست." }, { status: 403 });
      }
      return NextResponse.json({ ok: true, order, items });
    }

    if (!session) return NextResponse.json({ ok: true, orders: [] });
    const rows = await db
      .select()
      .from(orders)
      .where(eq(orders.phone, session.phone))
      .limit(20);
    return NextResponse.json({ ok: true, orders: rows });
  } catch (err) {
    console.error("[orders] get failed:", err);
    return NextResponse.json({ ok: false, orders: [] }, { status: 500 });
  }
}


