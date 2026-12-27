import { joorchinFetch as fetch } from "../joorchin.js";
/** Newsletter public subscription client. */
import { APP_ID, joorchinResponseError } from '@/api/joorchin';

const BASE = `/api/v1/apps/${APP_ID}/plugins/newsletter`;

async function parse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * @param {{email: string, name?: string, source?: string, website?: string}} input
 */
export async function subscribe({ email, name, source, website = '' }) {
  return parse(await fetch(`${BASE}/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, name, source, website }),
  }));
}

/**
 * @param {string} token
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function unsubscribe(token) {
  return parse(await fetch(`${BASE}/unsubscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  }));
}

/**
 * @param {string} token
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function confirmSubscription(token) {
  return parse(await fetch(`${BASE}/confirm`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  }));
}

/**
 * @param {string} token
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function checkUnsubscribeToken(token) {
  return parse(await fetch(`${BASE}/unsubscribe?token=${encodeURIComponent(token)}`));
}
