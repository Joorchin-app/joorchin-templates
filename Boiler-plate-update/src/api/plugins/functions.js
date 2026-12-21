import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * Custom functions plugin client — invoke serverless functions for this app.
 */
import { getAuthHeaders } from '../auth.js';
import { joorchinResponseError } from '@/api/joorchin';

const APP_ID = import.meta.env.VITE_APP_ID;

async function parse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  if (response.status === 204) return null;
  return response.json();
}

/**
 * @param {string} name
 * @param {Record<string,unknown>=} data
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function invokeFunction(name, data = {}) {
  const appId = String(APP_ID || '').trim();
  if (!appId) throw new Error('[joorchin] VITE_APP_ID is not set');
  return parse(await fetch(`/api/v1/functions/${encodeURIComponent(appId)}/${encodeURIComponent(name)}/invocations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(data),
  }));
}

export { APP_ID };
