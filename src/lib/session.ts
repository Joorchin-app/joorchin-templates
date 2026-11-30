import { cookies } from "next/headers";

export const CART_COOKIE = "apex_sid";
const ONE_YEAR = 60 * 60 * 24 * 365;

function newSessionId() {
  return `s_${globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
}

/**
 * Reads the shopper session id. Route handlers may create one (and persist the
 * cookie) because they are allowed to mutate outgoing cookies.
 */
export async function getSessionId(options?: { create?: boolean }): Promise<string | null> {
  const store = await cookies();
  const existing = store.get(CART_COOKIE)?.value;
  if (existing) return existing;
  if (!options?.create) return null;

  const id = newSessionId();
  try {
    store.set({
      name: CART_COOKIE,
      value: id,
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: ONE_YEAR,
    });
  } catch {
    // Reading-only context (e.g. a server component render) — ignore.
  }
  return id;
}
