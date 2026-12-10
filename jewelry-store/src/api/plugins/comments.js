import { joorchinFetch as fetch } from "../joorchin.js";
/** comments semantic client — server-owned state transitions only. */
import { getAuthHeaders } from '../auth.js';
import { APP_ID, joorchinResponseError } from '@/api/joorchin';

const BASE = `/api/v1/apps/${APP_ID}/plugins/comments`;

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
 * @param {string} targetId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listComments(targetId) {
  return call('/comments?targetId=' + encodeURIComponent(targetId)).then((r) => r.items || []);
}
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function submitComment({ targetId, parentId, body }) {
  return call('/comments', { method: 'POST', body: { targetId, parentId, body } });
}
