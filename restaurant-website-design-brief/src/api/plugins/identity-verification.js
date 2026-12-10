import { joorchinFetch as fetch } from "../joorchin.js";
/** identity-verification semantic client — server-owned state transitions only. */
import { getAuthHeaders } from '../auth.js';
import { APP_ID, joorchinResponseError } from '@/api/joorchin';

const BASE = `/api/v1/apps/${APP_ID}/plugins/identity-verification`;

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
 * @param {unknown} nationalCode
 * @param {unknown} mobile
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function verifyIdentity(nationalCode, mobile) {
  return call('/verify', { method: 'POST', body: { nationalCode, mobile } });
}
