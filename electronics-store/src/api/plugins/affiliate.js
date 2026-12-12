import { joorchinFetch as fetch } from "../joorchin.js";
/** affiliate semantic client — server-owned state transitions only. */
import { getAuthHeaders } from '../auth.js';
import { APP_ID, joorchinResponseError } from '@/api/joorchin';

const BASE = `/api/v1/apps/${APP_ID}/plugins/affiliate`;

async function call(path, { method = 'GET', body } = {}) {
  const response = await fetch(BASE + path, {
    method,
    headers: { ...getAuthHeaders(), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/**
 * @param {string} code
 * @param {string} sessionId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function trackAffiliate(code, sessionId) {
  return call('/track', { method: 'POST', body: { code, sessionId } });
}
/**
 * @param {string} orderId
 * @param {string} sessionId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function convertAffiliateOrder(orderId, sessionId) {
  return call('/orders/' + encodeURIComponent(orderId) + '/convert', { method: 'POST', body: { sessionId } });
}
