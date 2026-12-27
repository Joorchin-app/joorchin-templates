// Generated from sdks/contracts/schemas/ecommerce-order-list.ts. Do not edit.
/** Public order-list URL fields shared by Core and the three SDK surfaces. */
export declare const ORDER_SORT_FIELDS: readonly ["created_at", "total", "status", "_id"];
export declare const ORDER_LIST_LEGACY_FILTERS: {
    readonly fulfillmentStatus: "fulfillment_status";
    readonly couponCode: "coupon_code";
};
export type OrderSortField = (typeof ORDER_SORT_FIELDS)[number];
type OrderSortTerm = OrderSortField | `-${OrderSortField}`;
type OrderSort = OrderSortTerm | `${OrderSortTerm},${OrderSortTerm}` | `${OrderSortTerm},${OrderSortTerm},${OrderSortTerm}` | `${OrderSortTerm},${OrderSortTerm},${OrderSortTerm},${OrderSortTerm}`;
export type OrderListOptions = {
    /** Field or comma-separated fields, with a leading minus for descending. */
    sort?: OrderSort;
    status?: string;
    fulfillment_status?: string;
    coupon_code?: string;
    q?: string;
    limit?: number;
    skip?: number;
    envelope?: boolean | '1' | 'true';
    session?: string;
};
/** Unwrap the product catalog's existing UI sort spellings. */
export declare function normalizeSortDirection(sort: string): string;
export declare function canonicalOrderSortTerm(term: string): string;
/** Preserve callers' JS options while emitting canonical query names. */
export declare function orderListQuery(options: OrderListOptions): Omit<OrderListOptions, 'sort'> & {
    sort?: string;
};
export {};
