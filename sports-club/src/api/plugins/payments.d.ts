/**
 * Response carries `checkoutUrl` and, when the gateway needs a form POST,
 * `redirect: {method, url, fields}`; send the payer with redirectToPayment(result).
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * @param {{amount: number, description?: string, callbackUrl?: string, metadata?: Record<string, unknown>}} input
 */
export function createPayment({ amount, description, callbackUrl, metadata }: {
    amount: number;
    description?: string;
    callbackUrl?: string;
    metadata?: Record<string, unknown>;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} id
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getPayment(id: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * Complete the gateway callback after it redirects back to the generated app.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * Pass the raw return query (string, URLSearchParams or object); Zarinpal,
 * Zibal, SEP and Mellat parameter names are all understood.
 * @param {string|URLSearchParams|{authority?: string, status?: string, orderId?: string, [key: string]: unknown}} [query]
 */
export function verifyPayment(query?: string | URLSearchParams | {
    authority?: string;
    status?: string;
    orderId?: string;
    [key: string]: unknown;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listGateways(): Promise<import("../joorchin.js").ApiResult>;
import { redirectToPayment } from '@/api/joorchin';
/** @type {string} */
export const APP_ID: string;
export { redirectToPayment };
