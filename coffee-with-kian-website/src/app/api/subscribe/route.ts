import { NextResponse } from "next/server";
import { db } from "@/db";
import { subscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "بدنه درخواست نامعتبر است." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "یک ایمیل معتبر لازم است." }, { status: 400 });
  }

  try {
    await db
      .insert(subscribers)
      .values({ email: email.slice(0, 200) })
      .onConflictDoNothing({ target: subscribers.email });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("subscriber insert failed", err);
    return NextResponse.json(
      { error: "عضویت انجام نشد؛ دوباره تلاش کنید." },
      { status: 500 },
    );
  }
}
