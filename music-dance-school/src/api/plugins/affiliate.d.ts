/**
 * @param {string} code
 * @param {string} sessionId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function trackAffiliate(code: string, sessionId: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} orderId
 * @param {string} sessionId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function convertAffiliateOrder(orderId: string, sessionId: string): Promise<import("../joorchin.js").ApiResult>;
