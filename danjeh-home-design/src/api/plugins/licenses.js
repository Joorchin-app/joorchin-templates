import { joorchinFetch as fetch } from '../joorchin.js';
import {
  APP_ID,
  appUrl,
  joorchinResponseError,
  normalizeGatewayReturn,
  redirectToPayment,
} from '@/api/joorchin';
import { getAuthHeaders } from '../auth.js';
import { useQuery } from '@tanstack/react-query';
export { appUrl, redirectToPayment };

const BASE = `/api/v1/apps/${APP_ID}/plugins/licenses`;
/** @typedef {import('../plugin-models.js').LicensesLicenseRow} License */
/** @typedef {import('../plugin-models.js').LicensesLicensePlanRow} LicensePlan */
/** @typedef {{licenseId:string, licenseKey?:string, paymentId?:string, paymentUrl?:string, checkoutUrl?:string, redirect?:{method:'GET'|'POST',url:string,fields?:Record<string,string>}, active?:boolean}} LicenseCheckout */
/** @typedef {{licenseId:string, licenseKey?:string, status:string, paid:boolean}} LicenseConfirmation */
/** @typedef {{authority?:string, status?:string}} GatewayReturn */
/** @typedef {{enabled?:boolean}} QueryOptions */

async function call(path, { method = 'GET', body } = {}) {
  const response = await fetch(BASE + path, {
    method,
    headers: {
      ...getAuthHeaders(),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/** Active software license plans. @returns {Promise<LicensePlan[]>} */
export function listLicensePlans() {
  return call('/plans').then((r) => r.items || []);
}

/**
 * Purchase or subscribe to a software license plan for a seat/branch.
 * @param {string} planId
 * @param {{seatKey:string, seatLabel?:string, couponCode?:string, callbackUrl?:string}} input
 * @returns {Promise<LicenseCheckout>}
 */
export function subscribeToLicensePlan(
  planId,
  {
    seatKey,
    seatLabel,
    couponCode,
    callbackUrl = appUrl('/account/licenses/callback'),
  } = {},
) {
  return call('/plans/' + encodeURIComponent(planId) + '/subscribe', {
    method: 'POST',
    body: { seatKey, seatLabel, couponCode, callbackUrl },
  });
}

/**
 * Confirm a pending license payment return from bank gateway.
 * @param {string} licenseId
 * @param {string|URLSearchParams|GatewayReturn} [query]
 * @param {string} [status]
 * @returns {Promise<LicenseConfirmation>}
 */
export function confirmLicense(licenseId, query, status) {
  const normalized = normalizeGatewayReturn(query, status);
  return call('/licenses/' + encodeURIComponent(licenseId) + '/confirm', {
    method: 'POST',
    body: normalized,
  });
}

/**
 * List licenses owned by authenticated user, grouped or filtered by seatKey.
 * @param {{seatKey?:string,limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:License[],total:number}>}
 */
export function listMyLicenses(params = {}) {
  const search = new URLSearchParams();
  if (params.seatKey) search.set('seatKey', params.seatKey);
  if (params.limit != null) search.set('limit', String(params.limit));
  if (params.skip != null) search.set('skip', String(params.skip));
  if (params.sort) search.set('sort', params.sort);
  const q = search.toString();
  return call('/licenses' + (q ? `?${q}` : ''));
}

/**
 * Get single owned license by ID.
 * @param {string} licenseId
 * @returns {Promise<License>}
 */
export function getLicense(licenseId) {
  return call('/licenses/' + encodeURIComponent(licenseId));
}

/**
 * Unbind active hardware device from license to allow machine transfer.
 * @param {string} licenseId
 * @returns {Promise<{licenseId:string, unbound:boolean}>}
 */
export function deactivateLicenseDevice(licenseId) {
  return call('/licenses/' + encodeURIComponent(licenseId) + '/deactivate', {
    method: 'POST',
  });
}

/**
 * Machine / terminal activation: bind hardware device to license key.
 * @param {{licenseKey:string, deviceToken:string}} input
 * @returns {Promise<{valid:boolean, status:string, entitlements:string[], licenseId:string}>}
 */
export function activateLicense(input) {
  return call('/activate', {
    method: 'POST',
    body: input,
  });
}

/**
 * Machine / terminal heartbeat verification on startup/background.
 * @param {{licenseKey:string, deviceToken:string}} input
 * @returns {Promise<{valid:boolean, status:string, entitlements:string[], currentPeriodEnd?:string}>}
 */
export function verifyLicense(input) {
  return call('/verify', {
    method: 'POST',
    body: input,
  });
}

/**
 * @param {QueryOptions} [options]
 * @returns {import('../hooks.js').QueryState<LicensePlan[]>}
 */
export function useLicensePlans(options = {}) {
  return useQuery({
    queryKey: ['licenses', 'plans', APP_ID],
    queryFn: listLicensePlans,
    enabled: options.enabled ?? true,
  });
}

/**
 * @param {{seatKey?:string,limit?:number,skip?:number,sort?:string}} [params]
 * @param {QueryOptions} [options]
 * @returns {import('../hooks.js').QueryState<{items:License[],total:number}>}
 */
export function useMyLicenses(params = {}, options = {}) {
  return useQuery({
    queryKey: ['licenses', 'my-licenses', APP_ID, params],
    queryFn: () => listMyLicenses(params),
    enabled: options.enabled ?? true,
  });
}

/**
 * @param {string|undefined} id
 * @param {QueryOptions} [options]
 * @returns {import('../hooks.js').QueryState<License>}
 */
export function useLicense(id, options = {}) {
  return useQuery({
    queryKey: ['licenses', 'detail', APP_ID, id],
    queryFn: () => (id ? getLicense(id) : Promise.reject(new Error('id required'))),
    enabled: (options.enabled ?? true) && Boolean(id),
  });
}
