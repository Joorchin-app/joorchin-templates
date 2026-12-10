/**
 * discounts plugin client — import from '@/api/plugins/discounts'.
 * Thin wrappers over the Joorchin plugin-data SDK (shared multi-tenant collections,
 * provisioned on install). Never hardcode /api/v1/apps URLs — the SDK injects the app id.
 */
import { joorchinFetch as fetch } from '../joorchin.js';
import {
  APP_ID,
  joorchinResponseError,
  listPluginRecords,
  getPluginRecord,
} from '@/api/joorchin';
import { getAuthHeaders } from '../auth.js';

const PLUGIN_ID = 'discounts';

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').DiscountsCouponRow>>}
 */
export async function listCoupons(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'coupon', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').DiscountsCouponRow>}
 */
export async function getCoupon(id) {
  return getPluginRecord(PLUGIN_ID, 'coupon', id);
}

export { applyCoupon, removeCoupon } from '@/api/plugins/ecommerce';

/**
 * Preview a coupon discount for an expansion-plugin plan or cart without reserving a redemption slot.
 * @param {{code:string, originalAmount:number, planId?:string, scope?:string, lines?:Array<{productId:string, lineTotal:number}>}} input
 * @returns {Promise<{valid:boolean, originalAmount:number, discountAmount:number, finalAmount:number, reason?:string}>}
 */
export async function quotePluginCoupon(input) {
  const response = await fetch(`/api/v1/apps/${APP_ID}/plugins/coupons/quote`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}
