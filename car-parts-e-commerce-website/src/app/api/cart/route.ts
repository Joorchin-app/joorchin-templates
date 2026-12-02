import { db } from "@/db";
import { cartItems, parts } from "@/db/schema";
import { getSessionId } from "@/lib/session";
import { getCartLines } from "@/lib/queries";
import { and, eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

async function cartPayload(sessionId: string) {
  const items = await getCartLines(sessionId);
  return {
    items,
    count: items.reduce((total, item) => total + item.quantity, 0),
    subtotalCents: items.reduce((total, item) => total + item.lineTotalCents, 0),
  };
}

export async function GET() {
  const sessionId = (await getSessionId({ create: true })) as string;
  return Response.json(await cartPayload(sessionId));
}

export async function POST(request: Request) {
  const sessionId = (await getSessionId({ create: true })) as string;
  const body = (await request.json().catch(() => ({}))) as {
    partId?: number;
    quantity?: number;
  };
  const partId = Number(body.partId);
  const quantity = Math.max(1, Math.min(99, Number(body.quantity ?? 1)));
  if (!partId) {
    return Response.json({ error: "partId is required" }, { status: 400 });
  }

  const exists = await db.select({ id: parts.id }).from(parts).where(eq(parts.id, partId)).limit(1);
  if (exists.length === 0) {
    return Response.json({ error: "Unknown part" }, { status: 404 });
  }

  await db
    .insert(cartItems)
    .values({ sessionId, partId, quantity })
    .onConflictDoUpdate({
      target: [cartItems.sessionId, cartItems.partId],
      set: { quantity: sql`least(${cartItems.quantity} + ${quantity}, 99)` },
    });

  return Response.json(await cartPayload(sessionId));
}

export async function PATCH(request: Request) {
  const sessionId = (await getSessionId({ create: true })) as string;
  const body = (await request.json().catch(() => ({}))) as {
    partId?: number;
    quantity?: number;
  };
  const partId = Number(body.partId);
  const quantity = Number(body.quantity);
  if (!partId || Number.isNaN(quantity)) {
    return Response.json({ error: "partId and quantity are required" }, { status: 400 });
  }

  if (quantity <= 0) {
    await db
      .delete(cartItems)
      .where(and(eq(cartItems.sessionId, sessionId), eq(cartItems.partId, partId)));
  } else {
    await db
      .update(cartItems)
      .set({ quantity: Math.min(99, quantity) })
      .where(and(eq(cartItems.sessionId, sessionId), eq(cartItems.partId, partId)));
  }

  return Response.json(await cartPayload(sessionId));
}

export async function DELETE(request: Request) {
  const sessionId = (await getSessionId({ create: true })) as string;
  const url = new URL(request.url);
  const partId = Number(url.searchParams.get("partId"));
  const clearAll = url.searchParams.get("all") === "1";

  if (clearAll) {
    await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
  } else if (partId) {
    await db
      .delete(cartItems)
      .where(and(eq(cartItems.sessionId, sessionId), eq(cartItems.partId, partId)));
  } else {
    return Response.json({ error: "partId or all=1 is required" }, { status: 400 });
  }

  return Response.json(await cartPayload(sessionId));
}
