import { NextResponse } from "next/server";
import { and, eq, gt, lt } from "drizzle-orm";
import { db } from "@/db";
import { otpCodes, users } from "@/db/schema";
import { getJoorchinClient } from "@/lib/joorchin";
import { signSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const COOKIE = "lotka_session";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    phone?: string;
    otp?: string;
    fullName?: string;
  };
  const phone = String(body.phone ?? "").replace(/[^\d]/g, "");
  const otp = String(body.otp ?? "").replace(/[^\d]/g, "");
  if (!/^09\d{9}$/.test(phone) || otp.length < 4) {
    return NextResponse.json({ ok: false, error: "شماره یا کد واردشده درست نیست." }, {
      status: 400,
    });
  }

  // ۱) جورچین
  const client = await getJoorchinClient();
  if (client?.auth?.loginViaPhoneOtp) {
    try {
      const res = await client.auth.loginViaPhoneOtp(phone, otp);
      const pair = res?.access_token
        ? { access_token: res.access_token, refreshToken: res.refreshToken }
        : null;
      if (pair) {
        const user =
          res?.user ??
          (await ensureUser(phone, body.fullName ?? res?.user?.fullName ?? null));
        const token = signSession({
          sub: String(user.id ?? phone),
          phone,
          name: user.fullName ?? null,
        });
        const res_ = NextResponse.json({
          ok: true,
          mode: "live",
          user: { id: user.id, phone, fullName: user.fullName ?? null },
        });
        setCookie(res_, token);
        return res_;
      }
    } catch (err) {
      console.warn("[auth] joorchin login failed, fallback local:", (err as Error)?.message);
    }
  }

  // ۲) حالت محلی
  try {
    const row = await db
      .select()
      .from(otpCodes)
      .where(
        and(
          eq(otpCodes.phone, phone),
          eq(otpCodes.code, otp),
          gt(otpCodes.expiresAt, new Date()),
          lt(otpCodes.attempts, 5),
        ),
      )
      .limit(1);

    if (row.length === 0) {
      await db
        .update(otpCodes)
        .set({ attempts: 1 })
        .where(eq(otpCodes.phone, phone))
        .catch(() => undefined);
      return NextResponse.json(
        { ok: false, error: "کد تأیید منقضی یا نادرست است." },
        { status: 401 },
      );
    }

    await db.delete(otpCodes).where(eq(otpCodes.phone, phone));
    const user = await ensureUser(phone, body.fullName ?? null);
    const token = signSession({
      sub: String(user.id),
      phone,
      name: user.fullName ?? null,
    });
    const res = NextResponse.json({
      ok: true,
      mode: "local",
      user: { id: user.id, phone, fullName: user.fullName ?? null },
    });
    setCookie(res, token);
    return res;
  } catch (err) {
    console.warn("[auth] verify failed:", (err as Error)?.message);
    return NextResponse.json(
      { ok: false, error: "سرویس ورود در دسترس نیست؛ لطفاً بعداً تلاش کنید." },
      { status: 503 },
    );
  }
}

async function ensureUser(phone: string, fullName: string | null) {
  const existing = await db.select().from(users).where(eq(users.phone, phone)).limit(1);
  if (existing.length > 0) {
    if (fullName && !existing[0].fullName) {
      await db.update(users).set({ fullName }).where(eq(users.id, existing[0].id));
      return { ...existing[0], fullName };
    }
    return existing[0];
  }
  const created = await db
    .insert(users)
    .values({ phone, fullName })
    .onConflictDoUpdate({ target: users.phone, set: { fullName } })
    .returning();
  return created[0];
}

function setCookie(res: Response, token: string) {
  res.headers.set(
    "Set-Cookie",
    `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 3600}`,
  );
}
