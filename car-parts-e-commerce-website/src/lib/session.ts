// Client-side session: replaces next/headers cookies() with localStorage.
export const CART_COOKIE = "apex_sid";

function newSessionId() {
  return `s_${globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
}

/**
 * Reads the shopper session id from localStorage, creating one if requested.
 * Mirrors the server getSessionId signature so callers need no changes.
 */
export function getSessionId(options?: { create?: boolean }): string | null {
  if (typeof window === "undefined") return null;
  try {
    const existing = window.localStorage.getItem(CART_COOKIE);
    if (existing) return existing;
    if (!options?.create) return null;
    const id = newSessionId();
    window.localStorage.setItem(CART_COOKIE, id);
    return id;
  } catch {
    return null;
  }
}
