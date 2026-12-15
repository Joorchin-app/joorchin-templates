import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { and, eq, gt, sql } from "drizzle-orm";
import { cookies } from "next/headers";
import { db } from "@/db";
import { adminSessions, adminUsers, type AdminUser } from "@/db/schema";

export const SESSION_COOKIE = "lotka_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12h

const DEFAULT_ADMIN_PHONE = process.env.ADMIN_PHONE ?? "09134222000";
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_INITIAL_PASSWORD ?? "lotka-admin";

export function defaultAdminCredentials() {
  return {
    phone: DEFAULT_ADMIN_PHONE,
    password: DEFAULT_ADMIN_PASSWORD,
    isDefault: !process.env.ADMIN_INITIAL_PASSWORD,
  };
}

/* ------------------------------------------------------------- passwords */

function hashPassword(password: string, salt?: string): string {
  const s = salt ?? randomBytes(16).toString("hex");
  const derived = scryptSync(password, s, 64).toString("hex");
  return `scrypt$${s}$${derived}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

/* ----------------------------------------------------------------- seed */

let adminReady: Promise<void> | null = null;
async function ensureAdmin(): Promise<void> {
  if (!adminReady) {
    adminReady = (async () => {
      const rows = await db
        .select({ id: adminUsers.id })
        .from(adminUsers)
        .limit(1);
      if (rows.length) return;
      await db.insert(adminUsers).values({
        id: "owner",
        phone: DEFAULT_ADMIN_PHONE,
        name: "کامران لوتکا",
        passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
        role: "owner",
      });
    })().catch((e) => {
      adminReady = null;
      throw e;
    });
  }
  return adminReady;
}

/* --------------------------------------------------------------- sessions */

export type SessionUser = {
  id: string;
  phone: string;
  name: string;
  role: string;
  jToken: string | null;
  via: "joorchin" | "local";
};

export async function createSession(
  userId: string,
  jToken?: string | null,
): Promise<string> {
  const token = randomBytes(32).toString("hex");
  await db.insert(adminSessions).values({
    token,
    userId,
    jToken: jToken ?? null,
    expiresAt: new Date(Date.now() + SESSION_TTL_MS),
  });
  return token;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const rows = await db
    .select({
      token: adminSessions.token,
      jToken: adminSessions.jToken,
      expiresAt: adminSessions.expiresAt,
      id: adminUsers.id,
      phone: adminUsers.phone,
      name: adminUsers.name,
      role: adminUsers.role,
    })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminSessions.userId, adminUsers.id))
    .where(and(eq(adminSessions.token, token), gt(adminSessions.expiresAt, new Date())))
    .limit(1);

  const row = rows[0];
  if (!row) return null;
  return {
    id: row.id,
    phone: row.phone,
    name: row.name,
    role: row.role,
    jToken: row.jToken,
    via: row.jToken ? "joorchin" : "local",
  };
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    await db
      .delete(adminSessions)
      .where(eq(adminSessions.token, token))
      .catch(() => undefined);
  }
  store.delete(SESSION_COOKIE);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_TTL_MS / 1000,
};

/* ------------------------------------------------------- password sign-in */

export async function loginWithPassword(
  phone: string,
  password: string,
): Promise<{ ok: true; user: SessionUser; token: string } | { ok: false; error: string }> {
  await ensureAdmin();
  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.phone, phone.trim()))
    .limit(1);
  const user = rows[0];
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { ok: false, error: "شمارهٔ موبایل یا رمز عبور درست نیست" };
  }
  const token = await createSession(user.id);
  return {
    ok: true,
    token,
    user: {
      id: user.id,
      phone: user.phone,
      name: user.name,
      role: user.role,
      jToken: null,
      via: "local",
    },
  };
}

/** Rehash the seeded account if the operator rotated the env password. */
export async function syncSeededPassword(): Promise<void> {
  await ensureAdmin();
  if (!process.env.ADMIN_INITIAL_PASSWORD) return;
  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, "owner"))
    .limit(1);
  const user = rows[0];
  if (!user) return;
  if (!verifyPassword(DEFAULT_ADMIN_PASSWORD, user.passwordHash)) {
    await db
      .update(adminUsers)
      .set({ passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD) })
      .where(eq(adminUsers.id, "owner"));
  }
}

/** Housekeeping: drop expired sessions on boot. */
export async function pruneSessions(): Promise<void> {
  await db
    .delete(adminSessions)
    .where(sql`${adminSessions.expiresAt} < now()`)
    .catch(() => undefined);
}

export type { AdminUser };
