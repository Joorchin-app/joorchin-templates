import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * Optional passkeys plugin client. OTP remains available through the auth plugin.
 * Import from '@/api/plugins/passkeys'. Every ceremony needs a user gesture.
 */
import {
  browserSupportsWebAuthn,
  platformAuthenticatorIsAvailable,
  startAuthentication,
  startRegistration,
} from '@simplewebauthn/browser';
import {
  APP_ID,
  getUserAuthHeaders,
  storeSession,
} from './auth';
import { joorchinResponseError } from '@/api/joorchin';

/** The server accepts enrollment and credential changes only this soon after login. */
const RECENT_LOGIN_SECONDS = 10 * 60;

/**
 * @typedef {Object} PasskeyCredential
 * @property {string} id
 * @property {string} name
 * @property {string} createdAt
 * @property {string} [lastUsedAt]
 * @property {'singleDevice'|'multiDevice'} deviceType
 * @property {boolean} backedUp
 * @property {string[]} transports
 */

/**
 * Failure of a passkey ceremony, classified so the UI can stay quiet on cancel.
 * `code` is one of: cancelled, unsupported, already-registered, recent-login,
 * unavailable, failed.
 */
export class PasskeyError extends Error {
  /**
   * @param {string} code
   * @param {string} message
   */
  constructor(code, message) {
    super(message);
    this.name = 'PasskeyError';
    this.code = code;
  }
}

const MESSAGES = {
  unsupported: 'این مرورگر یا دستگاه از کلید عبور پشتیبانی نمی‌کند.',
  'already-registered': 'این دستگاه قبلاً ثبت شده است.',
  'recent-login': 'برای ادامه، یک بار دیگر با پیامک وارد شوید.',
  unavailable: 'کلید عبور فقط روی نسخهٔ منتشرشدهٔ سایت کار می‌کند.',
  failed: 'کلید عبور تأیید نشد. دوباره تلاش کنید یا با پیامک وارد شوید.',
};

/** @param {string} code */
function passkeyError(code) {
  return new PasskeyError(code, MESSAGES[code] ?? MESSAGES.failed);
}

/**
 * Normalizes browser and server failures into a PasskeyError.
 * @param {unknown} reason
 * @returns {PasskeyError}
 */
function classify(reason) {
  if (reason instanceof PasskeyError) return reason;
  const name = reason?.name;
  // The user dismissed the sheet or it timed out: not a failure to report.
  if (name === 'NotAllowedError' || name === 'AbortError') {
    return new PasskeyError('cancelled', '');
  }
  if (name === 'InvalidStateError') return passkeyError('already-registered');
  if (name === 'NotSupportedError' || name === 'SecurityError') {
    return passkeyError('unsupported');
  }
  if (reason?.status === 403 && /احراز هویت اخیر/.test(reason?.message ?? '')) {
    return passkeyError('recent-login');
  }
  if (reason?.status === 403) return passkeyError('unavailable');
  return passkeyError('failed');
}

/**
 * @param {Response} response
 * @returns {Promise<any>}
 */
async function parse(response) {
  if (!response.ok) {
    throw joorchinResponseError(response.status, await response.text().catch(() => ''));
  }
  if (response.status === 204) return null;
  return response.json();
}

/** @param {boolean} [authenticated] */
function headers(authenticated = false) {
  return {
    'Content-Type': 'application/json',
    'x-app-id': APP_ID,
    ...(authenticated ? getUserAuthHeaders() : {}),
  };
}

/**
 * Studio preview and embedded frames never get passkeys: the server refuses
 * their origin, so the controls stay hidden instead of failing on tap.
 * @returns {boolean}
 */
function inPreview() {
  try {
    return (
      import.meta.env.DEV ||
      window.self !== window.top ||
      /^\/app\/[a-f\d]{24}(?:\/|$)/i.test(window.location.pathname)
    );
  } catch {
    return true;
  }
}

/**
 * True when passkeys can be offered here: WebAuthn exists and this is the
 * published site, not the Studio preview.
 * @returns {boolean}
 */
export function supportsPasskeys() {
  return browserSupportsWebAuthn() && !inPreview();
}

/**
 * True when this device has a built-in unlock (fingerprint, face, screen lock).
 * Use it to decide whether to nudge enrollment; never to hide manual sign-in.
 * @returns {Promise<boolean>}
 */
export async function hasDevicePasskeySupport() {
  if (!supportsPasskeys()) return false;
  try {
    return await platformAuthenticatorIsAvailable();
  } catch {
    return false;
  }
}

/**
 * True while the current session is fresh enough to enroll or change passkeys.
 * Reads the token's issue time; the server stays authoritative.
 * @returns {boolean}
 */
export function hasRecentLogin() {
  try {
    const bearer = getUserAuthHeaders().Authorization ?? '';
    const part = bearer.replace(/^Bearer\s+/i, '').split('.')[1];
    if (!part) return false;
    const padded = part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=');
    const payload = JSON.parse(atob(padded));
    return (
      typeof payload.iat === 'number' &&
      Date.now() / 1000 - payload.iat <= RECENT_LOGIN_SECONDS
    );
  } catch {
    return false;
  }
}

/** @returns {void} */
function requireRecentLogin() {
  if (!hasRecentLogin()) throw passkeyError('recent-login');
}

/**
 * Signs in with a passkey and stores the session exactly like OTP login.
 * @returns {Promise<{token?: string, refreshToken?: string}>}
 */
export async function signInWithPasskey() {
  if (!supportsPasskeys()) throw passkeyError('unsupported');
  try {
    const ceremony = await parse(await fetch('/api/v1/auth/passkeys/login/options', {
      method: 'POST',
      headers: headers(),
      body: '{}',
    }));
    const response = await startAuthentication({ optionsJSON: ceremony.options });
    const result = await parse(await fetch('/api/v1/auth/passkeys/login/verify', {
      method: 'POST',
      headers: headers(),
      body: JSON.stringify({ ceremonyId: ceremony.ceremonyId, response }),
    }));
    // Same storage as OTP login, including the refresh token that renews the 24h session.
    return storeSession(result);
  } catch (reason) {
    throw classify(reason);
  }
}

/**
 * Registers a passkey for the signed-in customer.
 * @param {string} [name]
 * @returns {Promise<PasskeyCredential>}
 */
export async function enrollPasskey(name) {
  if (!supportsPasskeys()) throw passkeyError('unsupported');
  try {
    requireRecentLogin();
    const ceremony = await parse(await fetch('/api/v1/auth/passkeys/register/options', {
      method: 'POST',
      headers: headers(true),
      body: '{}',
    }));
    const response = await startRegistration({ optionsJSON: ceremony.options });
    return await parse(await fetch('/api/v1/auth/passkeys/register/verify', {
      method: 'POST',
      headers: headers(true),
      body: JSON.stringify({
        ceremonyId: ceremony.ceremonyId,
        name: (name ?? '').trim().slice(0, 64) || undefined,
        response,
      }),
    }));
  } catch (reason) {
    throw classify(reason);
  }
}

/**
 * @returns {Promise<PasskeyCredential[]>}
 */
export async function listPasskeys() {
  try {
    return await parse(await fetch('/api/v1/auth/passkeys', {
      headers: headers(true),
    }));
  } catch (reason) {
    throw classify(reason);
  }
}

/**
 * @param {string} credentialId
 * @param {string} name
 * @returns {Promise<PasskeyCredential>}
 */
export async function renamePasskey(credentialId, name) {
  try {
    requireRecentLogin();
    return await parse(await fetch('/api/v1/auth/passkeys/' + encodeURIComponent(credentialId), {
      method: 'PATCH',
      headers: headers(true),
      body: JSON.stringify({ name: name.trim().slice(0, 64) }),
    }));
  } catch (reason) {
    throw classify(reason);
  }
}

/**
 * @param {string} credentialId
 * @returns {Promise<{success: boolean}>}
 */
export async function revokePasskey(credentialId) {
  try {
    requireRecentLogin();
    return await parse(await fetch('/api/v1/auth/passkeys/' + encodeURIComponent(credentialId), {
      method: 'DELETE',
      headers: headers(true),
    }));
  } catch (reason) {
    throw classify(reason);
  }
}

/**
 * Revokes every passkey of the signed-in customer.
 * @returns {Promise<{success: boolean, revoked: number}>}
 */
export async function revokeAllPasskeys() {
  try {
    requireRecentLogin();
    return await parse(await fetch('/api/v1/auth/passkeys', {
      method: 'DELETE',
      headers: headers(true),
    }));
  } catch (reason) {
    throw classify(reason);
  }
}
