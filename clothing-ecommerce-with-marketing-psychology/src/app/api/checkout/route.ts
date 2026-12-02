import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { db } from "@/db";
import { orders, orderItems, productVariants, discountCodes, products, productImages } from "@/db/schema";
import { eq, inArray, sql, and } from "drizzle-orm";
import { loadCart, readCartId, clearCart } from "@/lib/cart";
import { discountFor, shippingFor, GIFT_THRESHOLD } from "@/lib/commerce";
import { money } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const cartId = await readCartId();
  const cart = await loadCart(cartId);

  if (!cart.lines.length) {
    return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  const name = String(body.name ?? "").trim();
  const address1 = String(body.address1 ?? "").trim();
  const city = String(body.city ?? "").trim();
  const postcode = String(body.postcode ?? "").trim();
  const country = String(body.country ?? "United States").trim();
  const method = body.shipping === "express" ? "express" : "standard";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (name.length < 2) return NextResponse.json({ error: "Enter the name on the order." }, { status: 400 });
  if (address1.length < 4) return NextResponse.json({ error: "Enter a street address." }, { status: 400 });
  if (!city) return NextResponse.json({ error: "Enter a city." }, { status: 400 });
  if (!postcode) return NextResponse.json({ error: "Enter a postal code." }, { status: 400 });

  /* stock guard — scarcity must be honest */
  const ids = cart.lines.map((l) => l.variantId);
  const variants = await db.select().from(productVariants).where(inArray(productVariants.id, ids));
  for (const line of cart.lines) {
    const v = variants.find((x) => x.id === line.variantId);
    if (!v || v.stock < line.qty) {
      return NextResponse.json(
        { error: `Only ${Math.max(0, v?.stock ?? 0)} left of ${line.name} (${line.size}).` },
        { status: 409 },
      );
    }
  }

  /* discount */
  let discountAmount = 0;
  let appliedCode: string | null = null;
  const rawCode = String(body.discountCode ?? "").trim();
  if (rawCode) {
    const d = discountFor(rawCode, cart.subtotal);
    if (!d.ok) return NextResponse.json({ error: d.reason }, { status: 400 });
    discountAmount = d.amount;
    appliedCode = d.code;
    try {
      await db
        .update(discountCodes)
        .set({ usageCount: sql`${discountCodes.usageCount} + 1` })
        .where(eq(discountCodes.code, d.code));
    } catch {
      /* code table is seeded, ignore if absent */
    }
  }

  const discounted = Math.max(0, cart.subtotal - discountAmount);
  const shipping = shippingFor(discounted, method as "standard" | "express");
  const total = discounted + shipping;

  const orderId = `JT-${randomBytes(4).toString("hex").toUpperCase()}`;

  await db.insert(orders).values({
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
  });

  const itemRows = cart.lines.map((l) => ({
    orderId,
    productId: l.productId,
    name: l.name,
    size: l.size,
    price: l.price,
    qty: l.qty,
    image: l.image,
  }));

  /* reciprocity: the free gift over $400 is actually added, at zero */
  if (discounted >= GIFT_THRESHOLD) {
    try {
      const tote = await db
        .select()
        .from(products)
        .where(eq(products.slug, "kestrel-leather-tote"))
        .limit(1);
      const alreadyThere = cart.lines.some((l) => l.productId === (tote[0]?.id ?? -1));
      if (tote[0] && !alreadyThere) {
        const giftVariant = await db
          .select()
          .from(productVariants)
          .where(
            and(eq(productVariants.productId, tote[0].id), sql`${productVariants.stock} > 0`),
          )
          .limit(1);
        if (giftVariant[0]) {
          const img = await db
            .select()
            .from(productImages)
            .where(eq(productImages.productId, tote[0].id))
            .limit(1);
          itemRows.push({
            orderId,
            productId: tote[0].id,
            name: `${tote[0].name} — gift over ${money(GIFT_THRESHOLD)}`,
            size: giftVariant[0].size,
            price: 0,
            qty: 1,
            image: img[0]?.url ?? "/images/p-tote.jpg",
          });
          await db
            .update(productVariants)
            .set({ stock: sql`${productVariants.stock} - 1` })
            .where(eq(productVariants.id, giftVariant[0].id));
        }
      }
    } catch {
      /* never block checkout on a gift */
    }
  }

  await db.insert(orderItems).values(itemRows);

  /* decrement stock */
  for (const line of cart.lines) {
    await db
      .update(productVariants)
      .set({ stock: sql`${productVariants.stock} - ${line.qty}` })
      .where(eq(productVariants.id, line.variantId));
  }

  if (cartId) await clearCart(cartId);

  return NextResponse.json({ ok: true, orderId, total });
}
