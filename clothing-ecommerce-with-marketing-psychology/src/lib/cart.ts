import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { db } from "@/db";
import { carts, cartItems, productVariants, products, productImages } from "@/db/schema";
import { and, eq, inArray, asc } from "drizzle-orm";
import { HOLD_SECONDS } from "./commerce";

export const CART_COOKIE = "jt_cart";
export const SID_COOKIE = "jt_sid";

export type CartLine = {
  variantId: number;
  productId: number;
  slug: string;
  name: string;
  line: string;
  colorName: string;
  colorHex: string;
  size: string;
  sku: string;
  price: number;
  compareAt: number | null;
  image: string;
  stock: number;
  qty: number;
  total: number;
};

export type Cart = {
  id: string;
  lines: CartLine[];
  count: number;
  subtotal: number;
  savings: number;
  holdSecondsLeft: number;
};

const empty: Cart = {
  id: "",
  lines: [],
  count: 0,
  subtotal: 0,
  savings: 0,
  holdSecondsLeft: 0,
};

export async function readCartId(): Promise<string | null> {
  const store = await cookies();
  return store.get(CART_COOKIE)?.value ?? null;
}

export async function readSessionId(): Promise<string> {
  const store = await cookies();
  const existing = store.get(SID_COOKIE)?.value;
  return existing ?? "anon";
}

export async function ensureCart(): Promise<string> {
  const store = await cookies();
  const existing = store.get(CART_COOKIE)?.value;
  if (existing) {
    const found = await db.select().from(carts).where(eq(carts.id, existing));
    if (found.length) return existing;
  }
  const id = randomUUID();
  await db.insert(carts).values({ id, holdExpiresAt: new Date(Date.now() + HOLD_SECONDS * 1000) });
  store.set(CART_COOKIE, id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return id;
}

export async function touchHold(cartId: string) {
  await db
    .update(carts)
    .set({ holdExpiresAt: new Date(Date.now() + HOLD_SECONDS * 1000) })
    .where(eq(carts.id, cartId));
}

export async function loadCart(cartId: string | null): Promise<Cart> {
  if (!cartId) return empty;
  const rows = await db
    .select({
      variantId: cartItems.variantId,
      qty: cartItems.qty,
      productId: products.id,
      slug: products.slug,
      name: products.name,
      line: products.line,
      colorName: products.colorName,
      colorHex: products.colorHex,
      price: products.price,
      compareAt: products.compareAt,
      size: productVariants.size,
      sku: productVariants.sku,
      stock: productVariants.stock,
      image: productImages.url,
    })
    .from(cartItems)
    .innerJoin(productVariants, eq(cartItems.variantId, productVariants.id))
    .innerJoin(products, eq(productVariants.productId, products.id))
    .leftJoin(productImages, eq(productImages.productId, products.id))
    .where(eq(cartItems.cartId, cartId))
    .orderBy(asc(productVariants.id));

  const seen = new Set<number>();
  const lines: CartLine[] = [];
  for (const r of rows) {
    if (seen.has(r.variantId)) continue;
    seen.add(r.variantId);
    lines.push({
      variantId: r.variantId,
      productId: r.productId,
      slug: r.slug,
      name: r.name,
      line: r.line,
      colorName: r.colorName,
      colorHex: r.colorHex,
      size: r.size,
      sku: r.sku,
      price: r.price,
      compareAt: r.compareAt,
      image: r.image ?? "",
      stock: r.stock,
      qty: r.qty,
      total: r.price * r.qty,
    });
  }

  const cartRow = await db.select().from(carts).where(eq(carts.id, cartId));
  const hold = cartRow[0]?.holdExpiresAt;
  const holdSecondsLeft = hold
    ? Math.max(0, Math.round((new Date(hold).getTime() - Date.now()) / 1000))
    : 0;

  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const savings = lines.reduce((a, l) => a + (l.compareAt ? (l.compareAt - l.price) * l.qty : 0), 0);
  const count = lines.reduce((a, l) => a + l.qty, 0);

  return { id: cartId, lines, count, subtotal, savings, holdSecondsLeft };
}

export async function setQty(cartId: string, variantId: number, qty: number) {
  if (qty <= 0) {
    await db
      .delete(cartItems)
      .where(and(eq(cartItems.cartId, cartId), eq(cartItems.variantId, variantId)));
    return;
  }
  const existing = await db
    .select()
    .from(cartItems)
    .where(and(eq(cartItems.cartId, cartId), eq(cartItems.variantId, variantId)));
  if (existing.length) {
    await db
      .update(cartItems)
      .set({ qty })
      .where(and(eq(cartItems.cartId, cartId), eq(cartItems.variantId, variantId)));
  } else {
    await db.insert(cartItems).values({ cartId, variantId, qty });
  }
  await touchHold(cartId);
}

export async function addMany(cartId: string, entries: Array<{ variantId: number; qty: number }>) {
  for (const e of entries) await setQty(cartId, e.variantId, e.qty);
}

export async function clearCart(cartId: string) {
  await db.delete(cartItems).where(eq(cartItems.cartId, cartId));
}

/** First in-stock variant, used for "add the bundle" one-click flows. */
export async function defaultVariantFor(productId: number): Promise<number | null> {
  const vars = await db
    .select()
    .from(productVariants)
    .where(eq(productVariants.productId, productId))
    .orderBy(asc(productVariants.id));
  const inStock = vars.find((v) => v.stock > 0) ?? vars[0];
  return inStock?.id ?? null;
}

export async function wishlistFor(sessionId: string): Promise<number[]> {
  const { wishlistItems } = await import("@/db/schema");
  const rows = await db
    .select({ productId: wishlistItems.productId })
    .from(wishlistItems)
    .where(eq(wishlistItems.sessionId, sessionId));
  return rows.map((r) => r.productId);
}

export const _inArray = inArray;
