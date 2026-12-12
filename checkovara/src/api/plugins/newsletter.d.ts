/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * @param {{email: string, name?: string, source?: string, website?: string}} input
 */
export function subscribe({ email, name, source, website }: {
    email: string;
    name?: string;
    source?: string;
    website?: string;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} token
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function unsubscribe(token: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} token
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function confirmSubscription(token: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} token
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function checkUnsubscribeToken(token: string): Promise<import("../joorchin.js").ApiResult>;
