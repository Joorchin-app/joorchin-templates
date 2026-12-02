import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { productVariants } from "@/db/schema";
import { ensureCart, loadCart, readCartId, setQty, clearCart, addMany, touchHold } from "@/lib/cart";

export const dynamic = "force-dynamic";

export async function GET() {
  const id = await readCartId();
  const cart = await loadCart(id);
  return NextResponse.json({
    count: cart.count,
    subtotal: cart.subtotal,
    savings: cart.savings,
    holdSecondsLeft: cart.holdSecondsLeft,
    lines: cart.lines,
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const cartId = await ensureCart();

  const check = async (variantId: number, qty: number) => {
    const rows = await db
      .select({ stock: productVariants.stock, size: productVariants.size })
      .from(productVariants)
      .where(eq(productVariants.id, variantId));
    if (!rows.length) return "That size is no longer available.";
    if (rows[0].stock < qty)
      return `Only ${rows[0].stock} left in size ${rows[0].size} — adjust your bag.`;
    return null;
  };

  if (Array.isArray(body.entries)) {
    const entries = body.entries.map((e: { variantId: number; qty: number }) => ({
      variantId: Number(e.variantId),
      qty: Number(e.qty ?? 1),
    }));
    for (const e of entries) {
      const problem = await check(e.variantId, e.qty);
      if (problem) return NextResponse.json({ error: problem }, { status: 409 });
    }
    await addMany(cartId, entries);
  } else {
    const variantId = Number(body.variantId);
    const qty = Number(body.qty ?? 1);
    if (!variantId) return NextResponse.json({ error: "Missing variant" }, { status: 400 });
    const problem = await check(variantId, qty);
    if (problem) return NextResponse.json({ error: problem }, { status: 409 });
    await setQty(cartId, variantId, qty);
  }

  const cart = await loadCart(cartId);
  return NextResponse.json({ ok: true, count: cart.count, subtotal: cart.subtotal, lines: cart.lines });
}

export async function PATCH(req: Request) {
  const { variantId, qty } = await req.json();
  const cartId = await ensureCart();
  await setQty(cartId, Number(variantId), Number(qty));
  const cart = await loadCart(cartId);
  return NextResponse.json({ ok: true, count: cart.count, subtotal: cart.subtotal, lines: cart.lines });
}

export async function DELETE() {
  const cartId = await readCartId();
  if (cartId) await clearCart(cartId);
  return NextResponse.json({ ok: true, count: 0, subtotal: 0, lines: [] });
}

export async function PUT() {
  const cartId = await ensureCart();
  await touchHold(cartId);
  const cart = await loadCart(cartId);
  return NextResponse.json({ ok: true, holdSecondsLeft: cart.holdSecondsLeft });
}
