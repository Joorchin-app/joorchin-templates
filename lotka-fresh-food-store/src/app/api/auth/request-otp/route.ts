import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { otpCodes, users } from "@/db/schema";
import { getJoorchinClient, joorchinStatus } from "@/lib/joorchin";

export const dynamic = "force-dynamic";

/**
 * درخواست کد تأیید
 * اگر جورچین پیکربندی شده باشد: `client.auth.requestOtp(phone)`
 * وگرنه کد محلی (برای نمایش در حالت توسعه) صادر می‌شود.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { phone?: string };
  const phone = String(body.phone ?? "").replace(/[^\d+]/g, "").replace(/^\+98/, "0");
  if (!/^09\d{9}$/.test(phone)) {
    return NextResponse.json(
      { ok: false, error: "شمارهٔ موبایل معتبر نیست (مثال: ۰۹۱۲۱۲۳۴۵۶۷)" },
      { status: 400 },
    );
  }

  const client = await getJoorchinClient();
  if (client?.auth?.requestOtp) {
    try {
      await client.auth.requestOtp(phone);
      return NextResponse.json({ ok: true, mode: "live", sent: true });
    } catch (err) {
      console.warn("[auth] joorchin requestOtp failed, fallback local:", (err as Error)?.message);
    }
  }

  if (joorchinStatus().mode === "live") {
    return NextResponse.json(
      { ok: false, error: "ارسال کد با مشکل مواجه شد؛ لطفاً چند لحظه دیگر دوباره تلاش کنید." },
      { status: 502 },
    );
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

  try {
    await db
      .insert(otpCodes)
      .values({ phone, code, expiresAt, attempts: 0 })
      .onConflictDoUpdate({
        target: otpCodes.phone,
        set: { code, expiresAt, attempts: 0 },
      });
  } catch (err) {
    console.warn("[auth] otp store failed:", (err as Error)?.message);
  }

  return NextResponse.json({ ok: true, mode: "local", sent: true, devCode: code });
}

export async function GET() {
  return NextResponse.json(joorchinStatus());
}
