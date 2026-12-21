import { joorchinFetch as fetch } from "../joorchin.js";
/**
 * Academy plugin client — import from '@/api/plugins/academy'.
 * Courses/lessons are public catalog rows; enrollments are per-user money
 * rows managed by the server. Video bytes are NEVER direct URLs — playback
 * URLs are short-lived, signed, and only issued for enrolled buyers.
 */
import { getAuthHeaders } from '../auth.js';
import {
  APP_ID,
  joorchinResponseError,
} from '@/api/joorchin';

const PLUGIN_ID = 'academy';

function academyBase() {
  const id = String(APP_ID || '').trim();
  if (!id) throw new Error('[joorchin] VITE_APP_ID is not set');
  return `/api/v1/apps/${encodeURIComponent(id)}/plugins/${PLUGIN_ID}`;
}

function headers(json = false) {
  const h = { ...getAuthHeaders() };
  if (json) h['Content-Type'] = 'application/json';
  return h;
}

async function parse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

async function call(path, options = {}) {
  return parse(await fetch(`${academyBase()}${path}`, options));
}

// --- Catalog -----------------------------------------------------------------
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function listCourses(/** @type {{level?: unknown, categorySlug?: unknown, q?: unknown, sort?: unknown, limit?: unknown, skip?: unknown}} */ { level, categorySlug, q, sort, limit, skip } = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({ level, categorySlug, q, sort, limit, skip })) {
    if (value !== undefined && value !== null && value !== '') params.set(key, String(value));
  }
  const result = await call('/courses' + (params.size ? '?' + params : ''));
  return result.items || [];
}

/**
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getCourse(idOrSlug) {
  const result = await call('/courses/' + encodeURIComponent(idOrSlug));
  return result.course;
}

/**
 * @param {string} courseId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function listLessons(courseId) {
  const result = await call('/courses/' + encodeURIComponent(courseId));
  return result.lessons || [];
}

/**
 * One-call CourseDetail bootstrap: published course + safe curriculum + access.
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getCoursePage(idOrSlug) {
  return call('/courses/' + encodeURIComponent(idOrSlug));
}

/**
 * @param {string} courseId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getMyCourse(courseId) {
  return call('/my/courses/' + encodeURIComponent(courseId));
}

// --- Playback / purchase (dedicated service routes — never generic CRUD) -----
/**
 * Trailer/sample lesson — works for guests when lesson.previewFree is true.
 * @param {string} lessonId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getLessonPreviewUrl(lessonId) {
  return getLessonPlaybackUrl(lessonId);
}

/**
 * Start a purchase: creates a pending enrollment + payment, returns checkoutUrl.
 * @param {string} courseId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function enroll(courseId) {
  return call(`/courses/${encodeURIComponent(courseId)}/enroll`, { method: 'POST', headers: headers(true), body: '{}' });
}

/**
 * Gateway callback: verify + activate the enrollment.
 * @param {string} enrollmentId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function confirmEnrollment(enrollmentId, /** @type {{authority?: unknown, status?: unknown}} */ { authority, status } = {}) {
  return call(`/enrollments/${encodeURIComponent(enrollmentId)}/confirm`, {
    method: 'POST',
    headers: headers(true),
    body: JSON.stringify({ authority, status }),
  });
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listMyCourses() {
  return call('/my/courses');
}

/**
 * Signed, expiring playback URL — requires an active enrollment.
 * @param {string} lessonId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getLessonPlaybackUrl(lessonId) {
  return call(`/lessons/${encodeURIComponent(lessonId)}/playback-url`);
}

/**
 * @param {string} courseId
 * @param {string} lessonId
 * @param {unknown} seconds
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function saveProgress(courseId, lessonId, seconds) {
  return call(`/my/courses/${encodeURIComponent(courseId)}/progress`, {
    method: 'PUT',
    headers: headers(true),
    body: JSON.stringify({ lessonId, seconds }),
  });
}
