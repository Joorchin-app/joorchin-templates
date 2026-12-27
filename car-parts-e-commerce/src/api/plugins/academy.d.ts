/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listCourses({ level, categorySlug, q, sort, limit, skip }?: {
    level?: unknown;
    categorySlug?: unknown;
    q?: unknown;
    sort?: unknown;
    limit?: unknown;
    skip?: unknown;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getCourse(idOrSlug: unknown): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} courseId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listLessons(courseId: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * One-call CourseDetail bootstrap: published course + safe curriculum + access.
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getCoursePage(idOrSlug: unknown): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} courseId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getMyCourse(courseId: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * Trailer/sample lesson — works for guests when lesson.previewFree is true.
 * @param {string} lessonId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getLessonPreviewUrl(lessonId: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * Start a purchase: creates a pending enrollment + payment, returns checkoutUrl.
 * @param {string} courseId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function enroll(courseId: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * Gateway callback: verify + activate the enrollment.
 * @param {string} enrollmentId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function confirmEnrollment(enrollmentId: string, { authority, status }?: {
    authority?: unknown;
    status?: unknown;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listMyCourses(): Promise<import("../joorchin.js").ApiResult>;
/**
 * Signed, expiring playback URL — requires an active enrollment.
 * @param {string} lessonId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getLessonPlaybackUrl(lessonId: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} courseId
 * @param {string} lessonId
 * @param {unknown} seconds
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function saveProgress(courseId: string, lessonId: string, seconds: unknown): Promise<import("../joorchin.js").ApiResult>;
