/**
 * Preview authentication for generated apps.
 * Preview mode is set only via a server-minted JWT — never from client flags.
 */

/** Decode a base64url JWT payload safely (returns null for malformed tokens). */
export function decodeJwtPayload(token) {
  if (typeof token !== 'string') return null;
  const part = token.split('.')[1];
  if (!part) return null;
  try {
    const padded = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=');
    const payload = JSON.parse(atob(padded));
    return payload && typeof payload === 'object' ? payload : null;
  } catch {
    return null;
  }
}

/** Resolve the active app ID: explicit VITE_APP_ID (except placeholder "test-id"), else URL/host. */
export function resolveAppId() {
  const envId = String(import.meta.env?.VITE_APP_ID || '').trim();
  if (envId && envId !== 'test-id') return envId;
  return currentAppId() || envId || '';
}

function previewTokenKey() {
  return `joorchin_preview_token:${resolveAppId()}`;
}

function userTokenKey() {
  return `joorchin_user_token:${resolveAppId()}`;
}

function userRefreshKey() {
  return `joorchin_user_refresh:${resolveAppId()}`;
}

function safeStorageGet(storage, key) {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function safeStorageSet(storage, key, value) {
  try {
    storage?.setItem(key, value);
  } catch {
    /* private mode or sandboxed frame */
  }
}

function safeStorageRemove(storage, key) {
  try {
    storage?.removeItem(key);
  } catch {
    /* private mode or sandboxed frame */
  }
}

export function getUserToken() {
  if (typeof localStorage === 'undefined') return null;
  return safeStorageGet(localStorage, userTokenKey());
}

export function setUserToken(token) {
  if (typeof localStorage === 'undefined' || !token) return;
  safeStorageSet(localStorage, userTokenKey(), token);
}

export function getUserRefreshToken() {
  if (typeof localStorage === 'undefined') return null;
  return safeStorageGet(localStorage, userRefreshKey());
}

export function setUserRefreshToken(token) {
  if (typeof localStorage === 'undefined' || !token) return;
  safeStorageSet(localStorage, userRefreshKey(), token);
}

export function clearUserTokens() {
  if (typeof localStorage === 'undefined') return;
  safeStorageRemove(localStorage, userTokenKey());
  safeStorageRemove(localStorage, userRefreshKey());
}

/** Current app id from the served path `/app/{appId}/...`. */
function currentAppId() {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/\/app\/([a-f0-9]{24})/i);
  return match ? match[1] : window.location.hostname.match(/^([a-f0-9]{24})\./i)?.[1] || null;
}

/** Decode the `appId` claim from a JWT without verifying its signature. */
function tokenAppId(token) {
  const payload = decodeJwtPayload(token);
  return payload && payload.appId ? String(payload.appId) : null;
}

/**
 * A token belongs to this app only when its appId claim matches the served app.
 * All generated apps share the `localhost` origin, so a token left in
 * sessionStorage by a previously-previewed app must never be reused here —
 * doing so makes the backend return 403 (appId mismatch in assertAppAccess).
 */
export function tokenMatchesApp(token) {
  if (!token) return false;
  const appId = resolveAppId();
  if (!appId) return false;
  return tokenAppId(token) === appId;
}

let previewToken = null;
let runtimeToken = null;
let runtimeSessionActive = false;
if (typeof sessionStorage !== 'undefined') {
  const key = previewTokenKey();
  const stored = safeStorageGet(sessionStorage, key);
  if (tokenMatchesApp(stored)) {
    previewToken = stored;
  } else if (stored) {
    safeStorageRemove(sessionStorage, key); // drop a stale cross-app token
  }
}

/**
 * @param {string|null|undefined} token
 */
export function setPreviewToken(token) {
  if (!tokenMatchesApp(token)) return; // never adopt another app's token
  previewToken = token;
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('joorchin:preview-auth-ready'));
  if (typeof sessionStorage !== 'undefined') {
    safeStorageSet(sessionStorage, previewTokenKey(), token);
  }
}

/**
 * Adopt a server-verified runtime session without persisting it across reloads.
 * @param {string|null|undefined} token
 * @returns {boolean}
 */
export function setInMemoryAuthToken(token) {
  if (!tokenMatchesApp(token)) return false;
  runtimeSessionActive = true;
  runtimeToken = token;
  return true;
}

/** End a runtime session without reusing a stored website identity. */
export function clearInMemoryAuthToken(exitRuntime = false) { runtimeToken = null; runtimeSessionActive = !exitRuntime; }

/**
 * @returns {string|null}
 */
export function getPreviewToken() {
  return previewToken;
}

/**
 * Resolve auth headers for the active app.
 * @param {{includePreview?: boolean}} [options]
 */
export function getAuthHeaders({ includePreview = true } = {}) {
  if (runtimeToken && tokenMatchesApp(runtimeToken)) {
    return { Authorization: `Bearer ${runtimeToken}` };
  }
  if (runtimeSessionActive) return {};
  // The auth plugin stores signed-in visitor sessions here. Use that identity
  // for plugin calls; preview JWTs only identify the iframe viewer.
  const userToken = getUserToken();
  if (userToken && tokenMatchesApp(userToken)) {
    return { Authorization: `Bearer ${userToken}` };
  }
  if (!includePreview || !previewToken || !tokenMatchesApp(previewToken)) return {};
  return { Authorization: `Bearer ${previewToken}` };
}

/** Site session only (Mini App runtime or signed-in site_user); never sends a Studio preview token. */
export function getSiteSessionHeaders() {
  return getAuthHeaders({ includePreview: false });
}

let refreshInflight = null;

/**
 * Single-flight refresh of the stored site access token (when a refresh token exists).
 * Skips Mini App runtime sessions, which renew via `renewMiniAppSession`.
 */
export async function refreshAccessToken() {
  if (runtimeSessionActive) return null;
  const appId = resolveAppId();
  const refreshToken = getUserRefreshToken();
  if (!appId || !refreshToken) return null;
  if (refreshInflight) return refreshInflight;
  refreshInflight = (async () => {
    try {
      const response = await globalThis.fetch('/api/v1/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-app-id': appId },
        body: JSON.stringify({ refreshToken }),
      });
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) clearUserTokens();
        return null;
      }
      const data = await response.json();
      if (data?.token) setUserToken(data.token);
      if (data?.refreshToken) setUserRefreshToken(data.refreshToken);
      return data;
    } catch {
      return null;
    } finally {
      refreshInflight = null;
    }
  })();
  return refreshInflight;
}

/** Accept preview token from studio iframe parent or ?preview_token= URL param. */
export function initPreviewAuthListener() {
  if (typeof window === 'undefined') return;

  window.addEventListener('message', (event) => {
    const { type, token } = event.data || {};
    if (event.source === window.parent && type === 'joorchin:preview-auth' && token) {
      setPreviewToken(token);
      window.dispatchEvent(new CustomEvent('joorchin:preview-auth-ready'));
    }
  });

  const params = new URLSearchParams(window.location.search);
  const urlToken = params.get('preview_token');
  if (urlToken) {
    setPreviewToken(urlToken);
    params.delete('preview_token');
    const qs = params.toString();
    const cleanUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}`;
    window.history.replaceState({}, '', cleanUrl);
    window.dispatchEvent(new CustomEvent('joorchin:preview-auth-ready'));
  }
}

/** UI-only hint visibility; backend authorization still verifies the token. */
export function isOwnerStudioPreview() {
  if (!import.meta.env?.DEV || typeof window === 'undefined' || window.parent === window) return false;
  const claims = decodeJwtPayload(getPreviewToken());
  return Boolean(claims && claims.tokenKind === 'preview' && claims.exp * 1000 > Date.now() && tokenMatchesApp(getPreviewToken()));
}

/** Persian and Arabic digits to ASCII. @param {unknown} value */
export function toLatinDigits(value) {
  return String(value ?? '').replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

/** Canonical ASCII +989XXXXXXXXX, or null. @param {unknown} raw */
export function normalizeIranianMobile(raw) {
  const compact = toLatinDigits(String(raw ?? '')).replace(/[\s()\-._]/g, '');
  if (!/^\+?\d+$/.test(compact)) return null;
  const digits = compact.replace(/^\+/, '');
  // Candidates rather than a prefix chain: `9891234567` is a bare national
  // number on the 0989 prefix, not a country code, and stripping `98` first
  // would reject it.
  const candidates = [
    digits,
    digits.startsWith('0') ? digits.slice(1) : null,
    digits.startsWith('0098') ? digits.slice(4) : null,
    digits.startsWith('98') ? digits.slice(2) : null,
  ];
  const national = candidates.find(
    (value) => value !== null && /^9\d{9}$/.test(value),
  );
  return national ? `+98${national}` : null;
}

/** Display an Iranian mobile locally, preserving other values. @param {unknown} raw */
export function formatIranianMobile(raw) {
  const canonical = normalizeIranianMobile(raw);
  return canonical ? `0${canonical.slice(3)}` : toLatinDigits(raw);
}
