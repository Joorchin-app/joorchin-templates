import { NextResponse } from "next/server";
import { db } from "@/db";
import { messages } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    name?: string;
    phone?: string;
    subject?: string;
    body?: string;
  };

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").replace(/[^\d]/g, "");
  const text = String(body.body ?? "").trim();

  if (name.length < 3) {
    return NextResponse.json({ ok: false, error: "نام خود را کامل بنویسید." }, { status: 400 });
  }
  if (!/^09\d{9}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: "شمارهٔ موبایل معتبر نیست." }, {
      status: 400,
    });
  }
  if (text.length < 10) {
    return NextResponse.json(
      { ok: false, error: "متن پیام باید دست‌کم ۱۰ حرف باشد." },
      { status: 400 },
    );
  }

  try {
    await db.insert(messages).values({
      name,
      phone,
      subject: String(body.subject ?? "").trim() || "بدون موضوع",
      body: text,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json(
      { ok: false, error: "ثبت پیام ممکن نشد؛ لطفاً تماس بگیرید." },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: true });
}
