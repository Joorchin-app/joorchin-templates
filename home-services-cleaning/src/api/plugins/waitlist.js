import { joorchinFetch as fetch } from '../joorchin.js';
import { APP_ID, joorchinResponseError } from '../joorchin.js';
import { getAuthHeaders } from '../auth.js';
const BASE = `/api/v1/apps/${APP_ID}/plugins/waitlist`;
async function parse(response) {
  if (!response.ok) throw joorchinResponseError(response.status, await response.text());
  return response.json();
}
/** @returns {Promise<{requirePhoneVerification: boolean}>} */
export async function getWaitlistConfig() {
  return parse(await fetch(`${BASE}/config`));
}
/**
 * Existing signed-in customers may join directly; public enrollment should use
 * requestWaitlist/verifyWaitlist without signing in.
 * @param {{name: string, phone: string, smsConsent: boolean, source?: string, website?: string}} input
 * @returns {Promise<{ok: boolean}>}
 */
export async function joinWaitlist(input) {
  return parse(await fetch(`${BASE}/join`, {
    method: 'POST', headers: { ...getAuthHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  }));
}

/**
 * Capture a contact, or send an enrollment-only OTP. Never signs the visitor in.
 * Optional-mode apps save immediately unless verifyPhone is true.
 * @param {{name: string, phone: string, smsConsent: boolean, source?: string, website?: string, verifyPhone?: boolean}} input
 * @returns {Promise<{ok?: boolean, requestId?: string, resendAfter?: number, expiresIn?: number}>}
 */
export async function requestWaitlist(input) {
  return parse(await fetch(`${BASE}/request`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }));
}
/**
 * Verify and enroll without account creation, tokens, cookies or a login session.
 * @param {{requestId: string, code: string}} input
 * @returns {Promise<{ok: boolean}>}
 */
export async function verifyWaitlist(input) {
  return parse(await fetch(`${BASE}/verify`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) }));
}
