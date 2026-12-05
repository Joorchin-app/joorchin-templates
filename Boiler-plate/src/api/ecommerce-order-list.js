// Generated from sdks/contracts/schemas/ecommerce-order-list.ts. Do not edit.
/** Public order-list URL fields shared by Core and the three SDK surfaces. */
export const ORDER_SORT_FIELDS = ['created_at', 'total', 'status', '_id'];
export const ORDER_LIST_LEGACY_FILTERS = {
    fulfillmentStatus: 'fulfillment_status',
    couponCode: 'coupon_code',
};
/** Unwrap the product catalog's existing UI sort spellings. */
export function normalizeSortDirection(sort) {
    if (sort.endsWith('_asc'))
        return sort.slice(0, -4);
    if (sort.endsWith('_desc'))
        return `-${sort.slice(0, -5)}`;
    return sort;
}
export function canonicalOrderSortTerm(term) {
    if (term === 'createdAt')
        return 'created_at';
    if (term === '-createdAt')
        return '-created_at';
    return term;
}
/** Preserve callers' JS options while emitting canonical query names. */
export function orderListQuery(options) {
    const { fulfillmentStatus, couponCode, fulfillment_status, coupon_code, sort, ...rest } = options;
    if (fulfillmentStatus != null && fulfillment_status != null && fulfillmentStatus !== fulfillment_status) {
        throw new TypeError('Conflicting order filters. Use fulfillment_status.');
    }
    if (couponCode != null && coupon_code != null && couponCode !== coupon_code) {
        throw new TypeError('Conflicting order filters. Use coupon_code.');
    }
    return {
        ...rest,
        envelope: rest.envelope === true ? '1' : rest.envelope,
        sort: typeof sort === 'string'
            ? sort.split(',').map(term => canonicalOrderSortTerm(normalizeSortDirection(term.trim()))).join(',')
            : sort,
        fulfillment_status: fulfillment_status ?? fulfillmentStatus,
        coupon_code: coupon_code ?? couponCode,
    };
}
