/** Active, server-priced credit packs. @returns {Promise<CreditPack[]>} */
export function listCreditPacks(): Promise<CreditPack[]>;
/**
 * Start a pack purchase. The server prices it; credits are granted only after verified payment.
 * Pass the result to redirectToPayment(). Reuse the same idempotency key when retrying the same intent.
 * @param {string} packId
 * @param {{idempotencyKey?:string,callbackUrl?:string}} [options]
 * @returns {Promise<PackCheckout>}
 */
export function purchaseCreditPack(packId: string, options?: {
    idempotencyKey?: string;
    callbackUrl?: string;
}): Promise<PackCheckout>;
/**
 * Supports raw gateway queries and the server return bridge. Never use a query-string
 * outcome as proof of payment; read the balance after this resolves.
 * @param {string} purchaseId
 * @param {string|URLSearchParams|GatewayReturn} [query]
 * @returns {Promise<PurchaseConfirmation>}
 */
export function confirmCreditPurchase(purchaseId: string, query?: string | URLSearchParams | GatewayReturn): Promise<PurchaseConfirmation>;
/** @param {string} purchaseId @returns {Promise<CreditPurchase>} */
export function getCreditPurchase(purchaseId: string): Promise<CreditPurchase>;
/** Own balance for one credit unit. @param {string} unit @returns {Promise<CreditBalance>} */
export function getCreditBalance(unit: string): Promise<CreditBalance>;
/**
 * Own credit ledger, newest first. Supports bounded offset pagination.
 * @param {{limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:CreditEntry[],total:number}>}
 */
export function listCreditLedger(params?: {
    limit?: number;
    skip?: number;
    sort?: string;
}): Promise<{
    items: CreditEntry[];
    total: number;
}>;
/** @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<CreditPack[]>} */
export function useCreditPacks(options?: QueryOptions): import("../hooks.js").QueryState<CreditPack[]>;
/** @param {string} unit @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<CreditBalance>} */
export function useCreditBalance(unit: string, options?: QueryOptions): import("../hooks.js").QueryState<CreditBalance>;
/** @param {{limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:CreditEntry[],total:number}>} */
export function useCreditLedger(params?: {
    limit?: number;
    skip?: number;
    sort?: string;
}, options?: QueryOptions): import("../hooks.js").QueryState<{
    items: CreditEntry[];
    total: number;
}>;
/**
 * Allocate credits from own parent pool to a child account.
 * @param {{toUserId:string,unit:string,quantity:number,operationId?:string}} input
 * @returns {Promise<PoolTransferResult>}
 */
export function allocatePoolCredit(input: {
    toUserId: string;
    unit: string;
    quantity: number;
    operationId?: string;
}): Promise<PoolTransferResult>;
/**
 * Reclaim unspent credits from a child account back to own parent pool.
 * @param {{toUserId:string,unit:string,quantity:number,operationId?:string}} input
 * @returns {Promise<PoolTransferResult>}
 */
export function reclaimPoolCredit(input: {
    toUserId: string;
    unit: string;
    quantity: number;
    operationId?: string;
}): Promise<PoolTransferResult>;
/**
 * Read balances for parent pool and all registered child accounts for a given unit.
 * @param {string} unit
 * @param {string} [parentUserId]
 * @returns {Promise<PoolBalances>}
 */
export function getPoolBalances(unit: string, parentUserId?: string): Promise<PoolBalances>;
/**
 * Transfer history for pool operations (allocations and reclaims).
 * @param {{unit?:string,userId?:string,limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:CreditEntry[],total:number}>}
 */
export function listPoolHistory(params?: {
    unit?: string;
    userId?: string;
    limit?: number;
    skip?: number;
    sort?: string;
}): Promise<{
    items: CreditEntry[];
    total: number;
}>;
/**
 * Register a child account to parent pool.
 * @param {{childUserId:string,label?:string}} input
 * @returns {Promise<{success:boolean,member:PoolMember}>}
 */
export function addPoolMember(input: {
    childUserId: string;
    label?: string;
}): Promise<{
    success: boolean;
    member: PoolMember;
}>;
/**
 * List registered children in parent pool.
 * @param {{limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:PoolMember[],total:number}>}
 */
export function listPoolMembers(params?: {
    limit?: number;
    skip?: number;
    sort?: string;
}): Promise<{
    items: PoolMember[];
    total: number;
}>;
/**
 * Remove a child account from parent pool.
 * @param {string} childUserId
 * @returns {Promise<{success:boolean}>}
 */
export function removePoolMember(childUserId: string): Promise<{
    success: boolean;
}>;
/** @param {string} unit @param {string} [parentUserId] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<PoolBalances>} */
export function usePoolBalances(unit: string, parentUserId?: string, options?: QueryOptions): import("../hooks.js").QueryState<PoolBalances>;
/** @param {{unit?:string,userId?:string,limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:CreditEntry[],total:number}>} */
export function usePoolHistory(params?: {
    unit?: string;
    userId?: string;
    limit?: number;
    skip?: number;
    sort?: string;
}, options?: QueryOptions): import("../hooks.js").QueryState<{
    items: CreditEntry[];
    total: number;
}>;
/** @param {{limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:PoolMember[],total:number}>} */
export function usePoolMembers(params?: {
    limit?: number;
    skip?: number;
    sort?: string;
}, options?: QueryOptions): import("../hooks.js").QueryState<{
    items: PoolMember[];
    total: number;
}>;
export type CreditPack = import("../plugin-models.js").BillingBillingCreditPackRow;
export type PackCheckout = {
    purchaseId: string;
    status: "pending" | "paid" | "failed";
    paymentUrl?: string;
    checkoutUrl?: string;
    redirect?: {
        method: "GET" | "POST";
        url: string;
        fields?: Record<string, string>;
    };
};
export type PurchaseConfirmation = {
    purchaseId: string;
    status: string;
    paid: boolean;
};
export type CreditPurchase = {
    purchaseId: string;
    name: string;
    unit: string;
    quantity: number;
    amount: number;
    status: "pending" | "paid";
    created_at: string;
};
export type CreditBalance = {
    unit: string;
    balance: number;
    available: number;
    held: number;
};
export type CreditEntry = {
    _id: string;
    unit: string;
    kind: "purchase" | "consume" | "refund" | "adjust" | "transfer_out" | "transfer_in";
    operationId: string;
    delta: number;
    balance: number;
    reason?: string;
    counterpartUserId?: string;
    created_at: string;
};
export type PoolMemberBalance = {
    childUserId: string;
    label?: string;
    balance: number;
    available: number;
    held: number;
    created_at: string;
};
export type PoolBalances = {
    unit: string;
    parent: {
        userId: string;
        balance: number;
        available: number;
        held: number;
    };
    members: PoolMemberBalance[];
};
export type PoolMember = {
    _id: string;
    appId: string;
    parentUserId: string;
    childUserId: string;
    label?: string;
    created_at: string;
    updated_at: string;
};
export type PoolTransferResult = {
    success: boolean;
    applied: boolean;
    fromBalance: number;
    toBalance: number;
};
export type GatewayReturn = {
    authority?: string;
    status?: string;
};
export type QueryOptions = {
    enabled?: boolean;
};
import { appUrl } from "@/api/joorchin";
import { redirectToPayment } from "@/api/joorchin";
export { appUrl, redirectToPayment };
