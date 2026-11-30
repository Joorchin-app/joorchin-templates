import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";

export const dynamic = "force-dynamic";

type Line = { slug: string; name: string; qty: number; price: number };

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "بدنه درخواست نامعتبر است." }, { status: 400 });
  }

  const customerName = String(body.customerName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const items = Array.isArray(body.items) ? (body.items as Line[]) : [];

  if (!customerName || !email || items.length === 0) {
    return NextResponse.json(
      { error: "نام، ایمیل و حداقل یک کالا لازم است." },
      { status: 400 },
    );
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "ایمیل واردشده درست نیست." }, { status: 400 });
  }

  const subtotal = items.reduce(
    (s, l) => s + Number(l.price || 0) * Number(l.qty || 0),
    0,
  );
  if (!Number.isFinite(subtotal) || subtotal <= 0) {
    return NextResponse.json({ error: "سبد خرید خالی است." }, { status: 400 });
  }

  const shipping = Number(body.shipping ?? (subtotal >= 60 ? 0 : 8));
  const total = subtotal + shipping;
  const ref = `CWK-${Math.floor(1000 + Math.random() * 9000)}`;

  try {
    await db.insert(orders).values({
      ref,
      customerName,
      email,
      phone: String(body.phone ?? "").slice(0, 60) || null,
      city: String(body.city ?? "").slice(0, 120) || null,
      fulfilment: String(body.fulfilment ?? "delivery").slice(0, 40),
      items: items.map((l) => ({
        slug: String(l.slug).slice(0, 120),
        name: String(l.name).slice(0, 160),
        qty: Number(l.qty) || 1,
        price: Number(l.price) || 0,
      })),
      subtotal: subtotal.toFixed(2),
      shipping: shipping.toFixed(2),
      total: total.toFixed(2),
      status: "new",
    });
    return NextResponse.json({ ref, total, ok: true });
  } catch (err) {
    console.error("order insert failed", err);
    return NextResponse.json(
      { error: "ثبت سفارش ممکن نشد؛ دوباره تلاش کنید." },
      { status: 500 },
    );
  }
}
