/**
 * @param {string} targetId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listComments(targetId: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function submitComment({ targetId, parentId, body }: {
    targetId: any;
    parentId: any;
    body: any;
}): Promise<import("../joorchin.js").ApiResult>;
