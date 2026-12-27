/**
 * Published posts, newest first.
 * @returns {Promise} an Array — post rows, with `.total` for the unpaged count.
 *   Also readable as `.items` — see `asRowList` in `@/api/joorchin`.
 */
export function listPosts({ limit, skip, tag }?: {
    limit?: number;
    skip?: number;
    tag?: unknown;
}): Promise<any>;
/**
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getPost(idOrSlug: unknown): Promise<import("../joorchin.js").ApiResult>;
/**
 * @returns {Promise} an Array — related post rows (`.items` also works).
 * @param {unknown} idOrSlug
 */
export function getRelatedPosts(idOrSlug: unknown): Promise<any>;
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getArchive(): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {unknown} idOrSlug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getPage(idOrSlug: unknown): Promise<import("../joorchin.js").ApiResult>;
