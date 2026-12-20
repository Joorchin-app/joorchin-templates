/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').DiscountsCouponRow>>}
 */
export function listCoupons(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").DiscountsCouponRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').DiscountsCouponRow>}
 */
export function getCoupon(id: string): Promise<import("../plugin-models.js").DiscountsCouponRow>;
/**
 * Preview a coupon discount for an expansion-plugin plan or cart without reserving a redemption slot.
 * @param {{code:string, originalAmount:number, planId?:string, scope?:string, lines?:Array<{productId:string, lineTotal:number}>}} input
 * @returns {Promise<{valid:boolean, originalAmount:number, discountAmount:number, finalAmount:number, reason?:string}>}
 */
export function quotePluginCoupon(input: {
    code: string;
    originalAmount: number;
    planId?: string;
    scope?: string;
    lines?: Array<{
        productId: string;
        lineTotal: number;
    }>;
}): Promise<{
    valid: boolean;
    originalAmount: number;
    discountAmount: number;
    finalAmount: number;
    reason?: string;
}>;
export { applyCoupon, removeCoupon } from "@/api/plugins/ecommerce";
