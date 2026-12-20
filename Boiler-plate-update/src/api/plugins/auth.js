import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * Auth plugin client — OTP/password login, recovery and profile.
 * Import from '@/api/plugins/auth'.
 */
import {
  clearUserTokens,
  decodeJwtPayload,
  getAuthHeaders,
  getUserToken,
  normalizeIranianMobile,
  refreshAccessToken,
  resolveAppId,
  setUserRefreshToken,
  setUserToken,
  tokenMatchesApp,
  toLatinDigits,
} from '../auth.js';
import { useQuery } from '@tanstack/react-query';
import { joorchinResponseError, requireAppId } from '@/api/joorchin';

const APP_ID = resolveAppId();
// Built at runtime, never inlined as a literal: the generated-site security gate
// blocks hardcoded /api/v1/apps/... URLs, and this client is the sanctioned seam.
const APP_BASE = `/api/v1/apps/${APP_ID}`;

function appBase() {
  return `/api/v1/apps/${encodeURIComponent(requireAppId())}`;
}

/**
 * @param {string} token
 */
export function setAuthToken(token) {
  setUserToken(token);
}

export function clearAuthToken() {
  clearUserTokens();
}

/**
 * The access token lives 24h. The platform's httpOnly refresh cookie is scoped
 * to Joorchin's own domain and to the refresh endpoint's own path, so it never
 * reaches this site — the server hands site logins the refresh token in the
 * JSON body instead, and we send it back explicitly.
 * @param {{token?: string, refreshToken?: string}} data
 * @returns {{token?: string, refreshToken?: string}}
 */
export function storeSession(data) {
  if (data?.token) setUserToken(data.token);
  if (data?.refreshToken) setUserRefreshToken(data.refreshToken);
  return data;
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function refreshSession() {
  return refreshAccessToken();
}

/** Run a request, and retry it once through a refresh on a 401. */
async function withSession(run) {
  const response = await run();
  if (response.status !== 401) return response;
  const refreshed = await refreshSession();
  return refreshed ? run() : response;
}

/**
 * @returns {boolean}
 */
export function hasAuthToken() {
  const token = getUserToken();
  return Boolean(token && tokenMatchesApp(token));
}

/** Derived from auth's required page-file contract; safe for return redirects. */
export const AUTH_LOGIN_PATH = '/auth/login';

/** Shared staff login route installed with the auth plugin. */
export const SITE_ADMIN_LOGIN_PATH = '/admin/login';

/**
 * Resolves the active auth headers using the shared app-scoped session validator
 * (checks token appId claim, Mini App runtime token, and preview fallback).
 * @returns {Record<string, string>}
 */
export function getUserAuthHeaders() {
  return getAuthHeaders();
}

async function parse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/** Customer OTP request for this site (site_user); dashboard staff use requestAdminOtp.
 * @param {string} phoneNumber  * @returns {Promise<import('../joorchin.js').ApiResult>}
 * @example
 * await requestOtp('09121234567');
 * const session = await verifyOtp('09121234567', '12345'); // signs the customer in
 */
export async function requestOtp(phoneNumber) {
  const appId = requireAppId();
  return parse(await fetch('/api/v1/auth/initiate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-app-id': appId },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber) }),
  }));
}

/** Customer OTP verification (site_user); saves the SDK session. Staff use verifyAdminOtp.
 * @param {string} phoneNumber
 * @param {string} otp  * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function verifyOtp(phoneNumber, otp) {
  const appId = requireAppId();
  const data = await parse(await fetch('/api/v1/auth/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-app-id': appId },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber), otp }),
  }));
  return storeSession(data);
}

/** Site customer password login (site_user); staff use loginAdminWithPassword.
 * @param {string} phoneNumber
 * @param {string} password
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function loginWithPassword(phoneNumber, password) {
  const data = await parse(await fetch(appBase() + '/auth/login/password', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber), password }),
  }));
  return storeSession(data);
}

/**
 * Uniform response: callers must not infer whether this phone has an account.
 * @param {string} phoneNumber
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function forgotPassword(phoneNumber) {
  return parse(await fetch(appBase() + '/auth/forgot-password', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber) }),
  }));
}

/**
 * Verify the reset code and set a new password; the user signs in afterwards.
 * @param {string} phoneNumber
 * @param {unknown} otp
 * @param {unknown} newPassword
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function resetPassword(phoneNumber, otp, newPassword) {
  const result = await parse(await fetch(appBase() + '/auth/reset-password', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber), otp, newPassword }),
  }));
  clearAuthToken();
  return result;
}

/** Shop owner/admin/invited staff OTP request (site_admin). Requires active membership. Never Joorchin platform-admin login.
 * @param {string} phoneNumber  * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function requestAdminOtp(phoneNumber) {
  return parse(await fetch(appBase() + '/auth/admin/initiate', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber) }),
  }));
}

/** Shop-staff OTP verification (site_admin); saves the SDK session. Never use customer verifyOtp for dashboard access.
 * @param {string} phoneNumber
 * @param {string} otp  * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function verifyAdminOtp(phoneNumber, otp) {
  const data = await parse(await fetch(appBase() + '/auth/admin/verify-otp', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber), otp }),
  }));
  return storeSession(data);
}

/** Shop-staff password login (site_admin); server rechecks active membership. Never platform operators.
 * @param {string} phoneNumber
 * @param {string} password
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function loginAdminWithPassword(phoneNumber, password) {
  const data = await parse(await fetch(appBase() + '/auth/admin/login/password', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber), password }),
  }));
  return storeSession(data);
}

/** Staff password recovery; requires active admin membership or an invitation for this site.
 * @param {string} phoneNumber
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function forgotAdminPassword(phoneNumber) {
  return parse(await fetch(appBase() + '/auth/admin/forgot-password', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber) }),
  }));
}

/** Rechecks admin membership before resetting the password; sign in again afterwards.
 * @param {string} phoneNumber
 * @param {string} otp
 * @param {string} newPassword
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function resetAdminPassword(phoneNumber, otp, newPassword) {
  const result = await parse(await fetch(appBase() + '/auth/admin/reset-password', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: normalizeIranianMobile(phoneNumber) ?? toLatinDigits(phoneNumber), otp, newPassword }),
  }));
  clearAuthToken();
  return result;
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function me() {
  return parse(await withSession(() =>
    fetch(`${appBase()}/users/me`, { headers: getUserAuthHeaders() })));
}

/**
 * @param {Record<string,unknown>} payload
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function updateMe(payload) {
  return parse(await withSession(() => fetch(`${appBase()}/users/me`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...getUserAuthHeaders() },
    body: JSON.stringify(payload),
  })));
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function logout() {
  const appId = resolveAppId();
  const headers = {
    ...getUserAuthHeaders(),
    ...(appId ? { 'x-app-id': appId } : {}),
  };
  try {
    return await parse(await fetch('/api/v1/auth/logout', {
      method: 'POST',
      headers,
    }));
  } finally {
    clearAuthToken();
  }
}

export { APP_ID, APP_BASE };

/** Current caller profile. No staff authority is inferred from its role.
 * @param {{enabled?:boolean}} [options]
 * @returns {{data: import('../joorchin.js').ApiResult|undefined, error: Error|null, isPending: boolean, refetch: Function}}
 */
export function useCustomerProfile(options = {}) {
  const appId = resolveAppId();
  const auth = getUserAuthHeaders().Authorization || '';
  const payload = auth ? decodeJwtPayload(auth.replace(/^Bearer\s+/i, '')) : null;
  const sessionKey = payload ? `${payload.sub || ''}:${payload.tokenKind || ''}` : 'anon';
  return useQuery({ queryKey: ['joorchin', appId, 'auth', 'me', sessionKey],
    queryFn: me, enabled: (options.enabled ?? true) && Boolean(appId), retry: false });
}

/** Same-origin shopper return destination, with external/ambiguous paths rejected.
 * @param {unknown} value @param {string} [fallback]
 * @returns {string}
 */
export function safeReturnPath(value, fallback = '/') {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || /[\\\u0000-\u0020]/.test(value)) return fallback;
  const url = new URL(value, 'https://return.invalid');
  return url.origin === 'https://return.invalid' ? url.pathname + url.search + url.hash : fallback;
}
