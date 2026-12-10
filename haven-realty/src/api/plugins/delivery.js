import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * Delivery plugin client. Methods cover in-store pickup, manual shipping and
 * carriers (Tipax, Iran Post). Costs + tracking are server-owned — never
 * compute delivery price in the browser. Import from '@/api/plugins/delivery'.
 */
import { getAuthHeaders } from '../auth.js';
import { joorchinResponseError, APP_ID } from '@/api/joorchin';

const BASE = `/api/v1/apps/${APP_ID}/plugins/delivery`;

async function parse(res) {
  if (!res.ok) throw joorchinResponseError(res.status, await res.text().catch(() => ''));
  return res.status === 204 ? null : res.json();
}
function headers(json = false) {
  const h = { ...getAuthHeaders() };
  if (json) h['Content-Type'] = 'application/json';
  return h;
}

/**
 * Delivery options offered at checkout (each has a `kind`: pickup|manual|tipax|iran_post).
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function listDeliveryMethods() {
  return parse(await fetch(`${BASE}/methods`, { headers: headers() }));
}
/**
 * Store pickup points for 'pickup' methods.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function listPickupLocations() {
  return parse(await fetch(`${BASE}/pickup-locations`, { headers: headers() }));
}
/**
 * Price one method against a destination + cart subtotal.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function quoteDelivery(/** @type {{methodId?: unknown, address?: unknown, items?: unknown, subtotal?: unknown, currency?: unknown}} */ { methodId, address, items, subtotal, currency } = {}) {
  return parse(await fetch(`${BASE}/quote`, {
    method: 'POST',
    headers: headers(true),
    body: JSON.stringify({ methodId, address: address || {}, items: items || [], subtotal: subtotal || 0, currency: currency || 'USD' }),
  }));
}
/**
 * Price every active method (or the given methodIds) in one round trip.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function quoteDeliveries(/** @type {{methodIds?: unknown, address?: unknown, items?: unknown, subtotal?: unknown, currency?: unknown}} */ { methodIds, address, items, subtotal, currency } = {}) {
  return parse(await fetch(`${BASE}/quotes`, {
    method: 'POST',
    headers: headers(true),
    body: JSON.stringify({ methodIds, address: address || {}, items: items || [], subtotal: subtotal || 0, currency: currency || 'USD' }),
  }));
}

export { APP_ID };
