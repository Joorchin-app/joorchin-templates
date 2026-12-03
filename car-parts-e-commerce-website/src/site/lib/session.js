const CART_COOKIE = "apex_sid";
function newSessionId() {
  return `s_${globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 24)}`;
}
function getSessionId(options) {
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
export {
  CART_COOKIE,
  getSessionId
};
