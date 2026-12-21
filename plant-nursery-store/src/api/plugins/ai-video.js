import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * AI video generation plugin client.
 */
import { getAuthHeaders } from '../auth.js';
import { joorchinResponseError } from '@/api/joorchin';

async function parse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function listVideoModels() {
  return parse(await fetch('/api/v1/ai/video/models', { headers: getAuthHeaders() }));
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function generateVideo(/** @type {{prompt?: unknown, model?: unknown, duration?: unknown, resolution?: unknown}} */ { prompt, model, duration, resolution } = {}) {
  return parse(await fetch('/api/v1/ai/video/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify({ prompt, model, duration, resolution }),
  }));
}

/**
 * @param {string} jobId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getVideoJob(jobId) {
  return parse(await fetch(`/api/v1/ai/video/jobs/${encodeURIComponent(jobId)}`, { headers: getAuthHeaders() }));
}
