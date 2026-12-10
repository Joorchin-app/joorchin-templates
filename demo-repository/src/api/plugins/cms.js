import { joorchinFetch as fetch } from "../joorchin.js";
/** CMS public feed and page reader. */
import { getAuthHeaders } from '../auth.js';
import {
  APP_ID,
  asRowList,
  createJoorchinError,
  surfaceJoorchinError,
} from '@/api/joorchin';

const BASE = `/api/v1/apps/${APP_ID}/plugins/cms`;

const PUBLIC_ERROR_COPY = {
  feed: 'بارگذاری نوشته‌ها انجام نشد. لطفاً دوباره تلاش کنید.',
  post: 'نوشته پیدا نشد.',
  related: 'بارگذاری نوشته‌های مرتبط انجام نشد.',
  archive: 'بارگذاری آرشیو انجام نشد.',
  page: 'صفحه پیدا نشد.',
  membership: 'برای مشاهده این محتوا عضویت فعال لازم است.',
};

async function parse(response, operation) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    let payload;
    try { payload = text ? JSON.parse(text) : undefined; } catch { payload = undefined; }
    const fallback = payload?.code === 'MEMBERSHIP_REQUIRED'
      ? PUBLIC_ERROR_COPY.membership
      : response.status === 404 && operation === 'post'
      ? PUBLIC_ERROR_COPY.post
      : response.status === 404 && operation === 'page'
        ? PUBLIC_ERROR_COPY.page
        : PUBLIC_ERROR_COPY[operation] || 'دریافت محتوا انجام نشد.';
    // Same shape as every other client (status, code, retryable, diagnostic);
    // only the message is page-specific.
    throw createJoorchinError(response.status, text, {
      name: 'CmsPublicError',
      message: fallback,
      code: payload?.code || `CMS_${String(operation).toUpperCase()}_${response.status === 404 ? 'NOT_FOUND' : 'REQUEST_FAILED'}`,
      detail: surfaceJoorchinError(response.status, text),
    });
  }
  return response.json();
}

/**
 * Published posts, newest first.
 * @returns {Promise} an Array — post rows, with `.total` for the unpaged count.
 *   Also readable as `.items` — see `asRowList` in `@/api/joorchin`.
 */
export async function listPosts(/** @type {{limit?: number, skip?: number, tag?: unknown}} */ { limit = 20, skip = 0, tag } = {}) {
  const params = new URLSearchParams({ limit: String(limit), skip: String(skip) });
  if (tag) params.set('tag', tag);
  return asRowList(await parse(await fetch(`${BASE}/feed?${params}`), 'feed'));
}

/**
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getPost(idOrSlug) {
  const result = await parse(await fetch(`${BASE}/posts/${encodeURIComponent(idOrSlug)}`, { headers: getAuthHeaders() }), 'post');
  return result.post;
}

/**
 * @returns {Promise} an Array — related post rows (`.items` also works).
 * @param {unknown} idOrSlug
 */
export async function getRelatedPosts(idOrSlug) {
  return asRowList(await parse(await fetch(`${BASE}/posts/${encodeURIComponent(idOrSlug)}/related`), 'related'));
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getArchive() {
  return parse(await fetch(`${BASE}/archive`), 'archive');
}

/**
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getPage(idOrSlug) {
  const result = await parse(await fetch(`${BASE}/pages/${encodeURIComponent(idOrSlug)}`, { headers: getAuthHeaders() }), 'page');
  return result.page;
}
