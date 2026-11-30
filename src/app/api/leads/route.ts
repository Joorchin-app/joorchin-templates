import { NextResponse } from "next/server";
import { db } from "@/db";
import { leads } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "بدنه درخواست نامعتبر است." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  if (!name || !email) {
    return NextResponse.json({ error: "نام و ایمیل لازم است." }, { status: 400 });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "ایمیل واردشده درست نیست." }, { status: 400 });
  }

  const estimate = body.estimate;

  try {
    await db.insert(leads).values({
      name: name.slice(0, 160),
      email: email.slice(0, 200),
      phone: String(body.phone ?? "").slice(0, 60) || null,
      project: String(body.project ?? "General").slice(0, 80),
      message: String(body.message ?? "").slice(0, 4000) || null,
      estimate:
        estimate !== undefined && estimate !== null && Number.isFinite(Number(estimate))
          ? Number(estimate).toFixed(2)
          : null,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("lead insert failed", err);
    return NextResponse.json(
      { error: "درخواست ثبت نشد؛ دوباره تلاش کنید." },
      { status: 500 },
    );
  }
}
