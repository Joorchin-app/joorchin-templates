import { NextResponse } from "next/server";
import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { email, source } = await req.json();
  const value = String(email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  try {
    await db
      .insert(subscribers)
      .values({ email: value, source: String(source ?? "footer") })
      .onConflictDoNothing();
  } catch {
    return NextResponse.json({ error: "You are already on the list." }, { status: 409 });
  }
  const rows = await db.execute(sql`select count(*)::int as n from subscribers`);
  return NextResponse.json({ ok: true, total: Number(rows.rows?.[0]?.n ?? 0) });
}
