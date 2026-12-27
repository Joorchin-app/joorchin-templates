import { joorchinFetch as fetch } from '../joorchin.js';
import { APP_ID, appUrl, joorchinResponseError, normalizeGatewayReturn, redirectToPayment } from '@/api/joorchin';
import { getAuthHeaders } from '../auth.js';
import { useQuery } from '@tanstack/react-query';
export { appUrl, redirectToPayment };

const BASE = `/api/v1/apps/${APP_ID}/plugins/memberships`;
/** @typedef {import('../plugin-models.js').MembershipsMembershipRow} Membership */
/** @typedef {import('../plugin-models.js').MembershipsMembershipPlanRow} Plan */
/** @typedef {{membershipId:string, paymentId?:string, paymentUrl?:string, checkoutUrl?:string, redirect?:{method:'GET'|'POST',url:string,fields?:Record<string,string>}, active?:boolean, alreadyActive?:boolean}} PlanCheckout */
/** @typedef {{membershipId:string,status:string,paid:boolean,currentPeriodEnd?:string}} MembershipConfirmation */
/** @typedef {{authority?:string,status?:string}} GatewayReturn */
/** @typedef {{enabled?:boolean}} QueryOptions */

async function call(path, { method = 'GET', body } = {}) {
  const response = await fetch(BASE + path, {
    method,
    headers: { ...getAuthHeaders(), ...(body ? { 'Content-Type': 'application/json' } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/** Active, server-priced plans. @returns {Promise<Plan[]>} */
export function listMembershipPlans() { return call('/plans').then((r) => r.items || []); }

/**
 * Purchase a prepaid plan; no cart, products, address or CMS required.
 * Pass the result to redirectToPayment() to support GET and bank form POST.
 * Preserve the plan in the checkout URL through customer sign-in.
 * @param {string} planId
 * @param {string} [callbackUrl] Defaults to this site's base-aware billing callback.
 * @returns {Promise<PlanCheckout>}
 */
export function subscribeToPlan(planId, callbackUrl = appUrl('/account/billing/callback')) {
  return call('/plans/' + encodeURIComponent(planId) + '/subscribe', { method: 'POST', body: { callbackUrl } });
}

/**
 * Supports raw gateway queries and the server return bridge (no authority).
 * Never use a query-string outcome as proof of payment or access.
 * Legacy confirmMembership(id, authority, status) remains supported.
 * @param {string} membershipId
 * @param {string|URLSearchParams|GatewayReturn} [query]
 * @param {string} [status]
 * @returns {Promise<MembershipConfirmation>}
 */
export function confirmMembership(membershipId, query = {}, status) {
  const normalized = typeof query === 'string' && !/[=?&]/.test(query)
    ? { authority: query, status }
    : normalizeGatewayReturn(query);
  const body = {};
  if (normalized.authority) body.authority = normalized.authority;
  if (normalized.status) body.status = normalized.status;
  return call('/memberships/' + encodeURIComponent(membershipId) + '/confirm', { method: 'POST', body });
}

/** @param {string} membershipId @returns {Promise<Membership>} */
export function getMembership(membershipId) { return call('/memberships/' + encodeURIComponent(membershipId)); }

/**
 * Own memberships only, newest first. Supports bounded offset pagination.
 * @param {{limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:Membership[],total:number}>}
 */
export function listMyMemberships(params = {}) {
  const query = new URLSearchParams({ envelope: '1' });
  for (const [key, value] of Object.entries(params)) if (value != null) query.set(key, String(value));
  return call('/memberships?' + query);
}

/** @param {string} [entitlement] @returns {Promise<{allowed:boolean,membership?:Membership,plan?:Plan}>} */
export function checkMembershipAccess(entitlement) {
  const query = entitlement ? '?entitlement=' + encodeURIComponent(entitlement) : '';
  return call('/access' + query);
}
/** @param {string} membershipId @returns {Promise<Membership>} */
export function cancelMembership(membershipId) {
  return call('/memberships/' + encodeURIComponent(membershipId) + '/cancel', { method: 'POST' });
}

/** @param {string} kind @param {unknown} [input] */
const ownKey = (kind, input) => ['joorchin', APP_ID, 'memberships', kind, getAuthHeaders(), input];
/** @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<Plan[]>} */
export function useMembershipPlans(options = {}) {
  return useQuery({ queryKey: ['joorchin', APP_ID, 'memberships', 'plans'], queryFn: listMembershipPlans, enabled: options.enabled ?? true });
}
/** @param {{limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:Membership[],total:number}>} */
export function useMyMemberships(params = {}, options = {}) {
  return useQuery({ queryKey: ownKey('list', params), queryFn: () => listMyMemberships(params), enabled: options.enabled ?? true });
}
/** @param {string|undefined} id @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<Membership>} */
export function useMembership(id, options = {}) {
  return useQuery({ queryKey: ownKey('record', id), queryFn: () => getMembership(id), enabled: (options.enabled ?? true) && Boolean(id) });
}
/** @param {string} [entitlement] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{allowed:boolean,membership?:Membership,plan?:Plan}>} */
export function useMembershipAccess(entitlement, options = {}) {
  return useQuery({ queryKey: ownKey('access', entitlement), queryFn: () => checkMembershipAccess(entitlement), enabled: options.enabled ?? true });
}
