/**
 * Delivery options offered at checkout (each has a `kind`: pickup|manual|tipax|iran_post).
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listDeliveryMethods(): Promise<import("../joorchin.js").ApiResult>;
/**
 * Store pickup points for 'pickup' methods.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listPickupLocations(): Promise<import("../joorchin.js").ApiResult>;
/**
 * Price one method against a destination + cart subtotal.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function quoteDelivery({ methodId, address, items, subtotal, currency }?: {
    methodId?: unknown;
    address?: unknown;
    items?: unknown;
    subtotal?: unknown;
    currency?: unknown;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * Price every active method (or the given methodIds) in one round trip.
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function quoteDeliveries({ methodIds, address, items, subtotal, currency }?: {
    methodIds?: unknown;
    address?: unknown;
    items?: unknown;
    subtotal?: unknown;
    currency?: unknown;
}): Promise<import("../joorchin.js").ApiResult>;
export { APP_ID };
import { APP_ID } from '@/api/joorchin';
