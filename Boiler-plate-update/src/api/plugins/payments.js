import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * Payer-entered CUSTOM payments (for example donations and tips).
 * Product, order, enrollment, membership, booking, invoice and SKU prices must
 * use their owning plugin checkout so the server resolves the amount.
 */
import { getAuthHeaders } from '../auth.js';
import { joorchinResponseError, normalizeGatewayReturn, redirectToPayment } from '@/api/joorchin';
export { redirectToPayment };

/** @type {string} */
const APP_ID = import.meta.env.VITE_APP_ID;

async function parse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/**
 * Response carries `checkoutUrl` and, when the gateway needs a form POST,
 * `redirect: {method, url, fields}`; send the payer with redirectToPayment(result).
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * @param {{amount: number, description?: string, callbackUrl?: string, metadata?: Record<string, unknown>}} input
 */
export async function createPayment({ amount, description, callbackUrl, metadata }) {
  const appId = String(APP_ID || '').trim();
  if (!appId) throw new Error('[joorchin] VITE_APP_ID is not set');
  return parse(await fetch(`/api/v1/payments/${encodeURIComponent(appId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify({
      amount,
      description,
      callbackUrl,
      purpose: 'custom',
      metadata,
    }),
  }));
}

/**
 * @param {string} id
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getPayment(id) {
  return parse(await fetch(`/api/v1/payments/${encodeURIComponent(String(id))}`, { headers: getAuthHeaders() }));
}

/**
 * Complete the gateway callback after it redirects back to the generated app.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * Pass the raw return query (string, URLSearchParams or object); Zarinpal,
 * Zibal, SEP and Mellat parameter names are all understood.
 * @param {string|URLSearchParams|{authority?: string, status?: string, orderId?: string, [key: string]: unknown}} [query]
 */
export async function verifyPayment(query = {}) {
  const { authority, status, orderId, params } = normalizeGatewayReturn(query);
  return parse(await fetch('/api/v1/payments/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify({ ...params, authority, status, orderId }),
  }));
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function listGateways() {
  return parse(await fetch('/api/v1/payments/gateways'));
}

export { APP_ID };
