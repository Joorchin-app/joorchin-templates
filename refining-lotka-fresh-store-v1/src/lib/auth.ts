import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { createJoorchinClient, joorchinEnabled } from "@/lib/joorchin";
import type { AdminSession } from "@/lib/types";

export const SESSION_COOKIE = "lotka_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

const secret = () =>
  process.env.SESSION_SECRET?.trim() ||
  process.env.DATABASE_URL?.trim() ||
  "lotka-local-session-secret";

const b64url = (input: Buffer | string): string =>
  Buffer.from(input as never)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

const unb64url = (input: string): Buffer =>
  Buffer.from(input.replace(/-/g, "+").replace(/_/g, "/"), "base64");

function sign(payload: AdminSession): string {
  const body = b64url(JSON.stringify(payload));
  const mac = createHmac("sha256", secret()).update(body).digest();
  return `${body}.${b64url(mac)}`;
}

function verify(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const [body, mac] = token.split(".");
  if (!body || !mac) return null;
  const expected = createHmac("sha256", secret()).update(body).digest();
  const given = unb64url(mac);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const payload = JSON.parse(unb64url(body).toString("utf8")) as AdminSession;
    if (!payload?.exp || payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<AdminSession | null> {
  const store = await cookies();
  return verify(store.get(SESSION_COOKIE)?.value);
}

export async function setSession(session: AdminSession): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, sign(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

export type AuthResult =
  | { ok: true; session: AdminSession }
  | { ok: false; error: string; code: "invalid" | "network" };

/**
 * Signs in the site owner / invited staff.
 * Joorchin mode uses the staff helpers of `@joorchin/client-sdk`; local mode
 * verifies against the seeded administrator row in PostgreSQL.
 */
export async function loginWithPassword(
  phone: string,
  password: string,
): Promise<AuthResult> {
  if (joorchinEnabled) {
    const client = createJoorchinClient();
    if (!client) return { ok: false, error: "پیکربندی جورچین ناقص است.", code: "network" };
    try {
      const result = await client.auth.loginStaffWithPassword(phone, password);
      const user = (result as { user?: { fullName?: string; name?: string } }).user;
      return {
        ok: true,
        session: {
          sub: phone,
          name: user?.fullName || user?.name || "مدیر لوتکا",
          role: "staff",
          exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
          token: (result as { access_token?: string }).access_token,
          mode: "joorchin",
        },
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : "ورود ناموفق بود.";
      return { ok: false, error: message, code: "invalid" };
    }
  }

  const { getLocalAdmin } = await import("@/lib/seed");
  const admin = await getLocalAdmin();
  if (!admin || admin.phone !== phone.trim() || !verifyPassword(password, admin.passwordHash)) {
    return { ok: false, error: "شمارهٔ موبایل یا گذرواژه درست نیست.", code: "invalid" };
  }
  return {
    ok: true,
    session: {
      sub: admin.phone,
      name: admin.name,
      role: admin.role,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
      mode: "local",
    },
  };
}

/** Requests a one-time staff code. Only available in Joorchin mode. */
export async function requestStaffCode(phone: string): Promise<{ ok: boolean; error?: string }> {
  if (!joorchinEnabled) {
    return { ok: false, error: "کد یک‌بارمصرف فقط در حالت جورچین فعال است." };
  }
  const client = createJoorchinClient();
  if (!client) return { ok: false, error: "پیکربندی جورچین ناقص است." };
  try {
    await client.auth.requestStaffOtp(phone);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "ارسال کد ناموفق بود." };
  }
}

export async function loginWithStaffCode(
  phone: string,
  code: string,
): Promise<AuthResult> {
  if (!joorchinEnabled) {
    return { ok: false, error: "کد یک‌بارمصرف فقط در حالت جورچین فعال است.", code: "invalid" };
  }
  const client = createJoorchinClient();
  if (!client) return { ok: false, error: "پیکربندی جورچین ناقص است.", code: "network" };
  try {
    const result = await client.auth.loginStaffViaPhoneOtp(phone, code);
    const user = (result as { user?: { fullName?: string; name?: string } }).user;
    return {
      ok: true,
      session: {
        sub: phone,
        name: user?.fullName || user?.name || "مدیر لوتکا",
        role: "staff",
        exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
        token: (result as { access_token?: string }).access_token,
        mode: "joorchin",
      },
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "کد درست نیست یا منقضی شده است.",
      code: "invalid",
    };
  }
}

/** Server-side client scoped to the signed-in staff session, when in Joorchin mode. */
export function sessionClient(session: AdminSession | null) {
  if (!joorchinEnabled || !session?.token) return null;
  return createJoorchinClient(session.token);
}
