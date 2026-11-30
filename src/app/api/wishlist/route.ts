import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { db } from "@/db";
import { wishlistItems } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { SID_COOKIE } from "@/lib/cart";

export const dynamic = "force-dynamic";

async function sid() {
  const store = await cookies();
  const existing = store.get(SID_COOKIE)?.value;
  if (existing) return existing;
  const id = randomUUID();
  store.set(SID_COOKIE, id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
  return id;
}

export async function GET() {
  const id = await sid();
  const rows = await db
    .select({ productId: wishlistItems.productId })
    .from(wishlistItems)
    .where(eq(wishlistItems.sessionId, id));
  return NextResponse.json({ ids: rows.map((r) => r.productId) });
}

export async function POST(req: Request) {
  const { productId, on } = await req.json();
  const id = await sid();
  const pid = Number(productId);
  if (!pid) return NextResponse.json({ error: "Missing product" }, { status: 400 });

  if (on) {
    await db
      .insert(wishlistItems)
      .values({ sessionId: id, productId: pid })
      .onConflictDoNothing();
  } else {
    await db
      .delete(wishlistItems)
      .where(and(eq(wishlistItems.sessionId, id), eq(wishlistItems.productId, pid)));
  }
  const rows = await db
    .select({ productId: wishlistItems.productId })
    .from(wishlistItems)
    .where(eq(wishlistItems.sessionId, id));
  return NextResponse.json({ ok: true, ids: rows.map((r) => r.productId) });
}
