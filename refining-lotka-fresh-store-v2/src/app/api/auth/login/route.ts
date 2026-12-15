import { NextResponse } from "next/server";
import { fail, json } from "@/lib/api";
import {
  createSession,
  defaultAdminCredentials,
  loginWithPassword,
  sessionCookieOptions,
  SESSION_COOKIE,
} from "@/lib/auth";
import { errorMessage, getJoorchin } from "@/lib/joorchin";

/**
 * Admin sign-in.
 *
 * 1. When a Joorchin app identity is provisioned the credentials are checked
 *    against Joorchin's staff auth API (`loginStaffWithPassword`) and the
 *    returned staff token is kept with the session so later dashboard writes
 *    are authorised by Joorchin.
 * 2. Otherwise the account stored in the local store is used, so the dashboard
 *    stays usable before the backend is connected.
 */
export async function POST(request: Request) {
  let body: { phone?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return fail("بدنهٔ درخواست نامعتبر است", 400);
  }

  const phone = (body.phone ?? "").trim();
  const password = body.password ?? "";
  if (!phone || !password) return fail("شمارهٔ موبایل و رمز عبور را وارد کنید", 400);

  const client = await getJoorchin();
  if (client) {
    try {
      const result = await client.auth.loginStaffWithPassword(phone, password);
      const jToken =
        result.access_token ?? (result as { token?: string }).token ?? null;
      const userRow = (result.user ?? {}) as { fullName?: string; phone?: string };
      const token = await createSession("owner", jToken);
      const res = NextResponse.json({
        ok: true,
        data: {
          name: userRow.fullName ?? "مدیر لوتکا",
          phone: userRow.phone ?? phone,
          via: "joorchin",
        },
      });
      res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions);
      return res;
    } catch (error) {
      // A backend that is present but refusing these credentials must be
      // reported — never silently downgraded to the local account.
      const status = (error as { status?: number })?.status;
      if (status && status !== 404 && status !== 401 && status !== 403) {
        return fail(`ورود Joorchin ناموفق بود: ${errorMessage(error)}`, 502);
      }
      if (status === 401 || status === 403) {
        return fail("شمارهٔ موبایل یا رمز عبور درست نیست", 401);
      }
    }
  }

  const result = await loginWithPassword(phone, password);
  if (!result.ok) return fail(result.error, 401);

  const res = NextResponse.json({
    ok: true,
    data: { name: result.user.name, phone: result.user.phone, via: "local" },
  });
  res.cookies.set(SESSION_COOKIE, result.token, sessionCookieOptions);
  return res;
}

/** Hints for the sign-in screen (never returns the password). */
export async function GET() {
  const creds = defaultAdminCredentials();
  return json({
    ok: true,
    data: {
      defaultPhone: creds.phone,
      hasCustomPassword: !creds.isDefault,
    },
  });
}
