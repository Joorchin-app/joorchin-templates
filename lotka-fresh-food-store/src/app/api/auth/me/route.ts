import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, users } from "@/db/schema";
import { sessionFromRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = sessionFromRequest(req);
  if (!session) return NextResponse.json({ ok: false, user: null }, { status: 401 });

  try {
    const row = await db
      .select()
      .from(users)
      .where(eq(users.id, session.sub))
      .limit(1);
    const mine = await db
      .select()
      .from(orders)
      .where(eq(orders.phone, session.phone))
      .limit(5);
    return NextResponse.json({
      ok: true,
      user: row[0] ?? {
        id: session.sub,
        phone: session.phone,
        fullName: session.name ?? null,
      },
      orders: mine,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      user: { id: session.sub, phone: session.phone, fullName: session.name ?? null },
      orders: [],
    });
  }
}
