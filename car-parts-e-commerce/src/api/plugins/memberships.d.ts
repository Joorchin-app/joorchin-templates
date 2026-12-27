/** Active, server-priced plans. @returns {Promise<Plan[]>} */
export function listMembershipPlans(): Promise<Plan[]>;
/**
 * Purchase a prepaid plan; no cart, products, address or CMS required.
 * Pass the result to redirectToPayment() to support GET and bank form POST.
 * Preserve the plan in the checkout URL through customer sign-in.
 * @param {string} planId
 * @param {string} [callbackUrl] Defaults to this site's base-aware billing callback.
 * @returns {Promise<PlanCheckout>}
 */
export function subscribeToPlan(planId: string, callbackUrl?: string): Promise<PlanCheckout>;
/**
 * Supports raw gateway queries and the server return bridge (no authority).
 * Never use a query-string outcome as proof of payment or access.
 * Legacy confirmMembership(id, authority, status) remains supported.
 * @param {string} membershipId
 * @param {string|URLSearchParams|GatewayReturn} [query]
 * @param {string} [status]
 * @returns {Promise<MembershipConfirmation>}
 */
export function confirmMembership(membershipId: string, query?: string | URLSearchParams | GatewayReturn, status?: string): Promise<MembershipConfirmation>;
/** @param {string} membershipId @returns {Promise<Membership>} */
export function getMembership(membershipId: string): Promise<Membership>;
/**
 * Own memberships only, newest first. Supports bounded offset pagination.
 * @param {{limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:Membership[],total:number}>}
 */
export function listMyMemberships(params?: {
    limit?: number;
    skip?: number;
    sort?: string;
}): Promise<{
    items: Membership[];
    total: number;
}>;
/** @param {string} [entitlement] @returns {Promise<{allowed:boolean,membership?:Membership,plan?:Plan}>} */
export function checkMembershipAccess(entitlement?: string): Promise<{
    allowed: boolean;
    membership?: Membership;
    plan?: Plan;
}>;
/** @param {string} membershipId @returns {Promise<Membership>} */
export function cancelMembership(membershipId: string): Promise<Membership>;
/** @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<Plan[]>} */
export function useMembershipPlans(options?: QueryOptions): import("../hooks.js").QueryState<Plan[]>;
/** @param {{limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:Membership[],total:number}>} */
export function useMyMemberships(params?: {
    limit?: number;
    skip?: number;
    sort?: string;
}, options?: QueryOptions): import("../hooks.js").QueryState<{
    items: Membership[];
    total: number;
}>;
/** @param {string|undefined} id @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<Membership>} */
export function useMembership(id: string | undefined, options?: QueryOptions): import("../hooks.js").QueryState<Membership>;
/** @param {string} [entitlement] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{allowed:boolean,membership?:Membership,plan?:Plan}>} */
export function useMembershipAccess(entitlement?: string, options?: QueryOptions): import("../hooks.js").QueryState<{
    allowed: boolean;
    membership?: Membership;
    plan?: Plan;
}>;
export type Membership = import("../plugin-models.js").MembershipsMembershipRow;
export type Plan = import("../plugin-models.js").MembershipsMembershipPlanRow;
export type PlanCheckout = {
    membershipId: string;
    paymentId?: string;
    paymentUrl?: string;
    checkoutUrl?: string;
    redirect?: {
        method: "GET" | "POST";
        url: string;
        fields?: Record<string, string>;
    };
    active?: boolean;
    alreadyActive?: boolean;
};
export type MembershipConfirmation = {
    membershipId: string;
    status: string;
    paid: boolean;
    currentPeriodEnd?: string;
};
export type GatewayReturn = {
    authority?: string;
    status?: string;
};
export type QueryOptions = {
    enabled?: boolean;
};
import { appUrl } from '@/api/joorchin';
import { redirectToPayment } from '@/api/joorchin';
export { appUrl, redirectToPayment };
