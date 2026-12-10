/** Active software license plans. @returns {Promise<LicensePlan[]>} */
export function listLicensePlans(): Promise<LicensePlan[]>;
/**
 * Purchase or subscribe to a software license plan for a seat/branch.
 * @param {string} planId
 * @param {{seatKey:string, seatLabel?:string, couponCode?:string, callbackUrl?:string}} input
 * @returns {Promise<LicenseCheckout>}
 */
export function subscribeToLicensePlan(planId: string, { seatKey, seatLabel, couponCode, callbackUrl, }?: {
    seatKey: string;
    seatLabel?: string;
    couponCode?: string;
    callbackUrl?: string;
}): Promise<LicenseCheckout>;
/**
 * Confirm a pending license payment return from bank gateway.
 * @param {string} licenseId
 * @param {string|URLSearchParams|GatewayReturn} [query]
 * @param {string} [status]
 * @returns {Promise<LicenseConfirmation>}
 */
export function confirmLicense(licenseId: string, query?: string | URLSearchParams | GatewayReturn, status?: string): Promise<LicenseConfirmation>;
/**
 * List licenses owned by authenticated user, grouped or filtered by seatKey.
 * @param {{seatKey?:string,limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:License[],total:number}>}
 */
export function listMyLicenses(params?: {
    seatKey?: string;
    limit?: number;
    skip?: number;
    sort?: string;
}): Promise<{
    items: License[];
    total: number;
}>;
/**
 * Get single owned license by ID.
 * @param {string} licenseId
 * @returns {Promise<License>}
 */
export function getLicense(licenseId: string): Promise<License>;
/**
 * Unbind active hardware device from license to allow machine transfer.
 * @param {string} licenseId
 * @returns {Promise<{licenseId:string, unbound:boolean}>}
 */
export function deactivateLicenseDevice(licenseId: string): Promise<{
    licenseId: string;
    unbound: boolean;
}>;
/**
 * Machine / terminal activation: bind hardware device to license key.
 * @param {{licenseKey:string, deviceToken:string}} input
 * @returns {Promise<{valid:boolean, status:string, entitlements:string[], licenseId:string}>}
 */
export function activateLicense(input: {
    licenseKey: string;
    deviceToken: string;
}): Promise<{
    valid: boolean;
    status: string;
    entitlements: string[];
    licenseId: string;
}>;
/**
 * Machine / terminal heartbeat verification on startup/background.
 * @param {{licenseKey:string, deviceToken:string}} input
 * @returns {Promise<{valid:boolean, status:string, entitlements:string[], currentPeriodEnd?:string}>}
 */
export function verifyLicense(input: {
    licenseKey: string;
    deviceToken: string;
}): Promise<{
    valid: boolean;
    status: string;
    entitlements: string[];
    currentPeriodEnd?: string;
}>;
/**
 * @param {QueryOptions} [options]
 * @returns {import('../hooks.js').QueryState<LicensePlan[]>}
 */
export function useLicensePlans(options?: QueryOptions): import("../hooks.js").QueryState<LicensePlan[]>;
/**
 * @param {{seatKey?:string,limit?:number,skip?:number,sort?:string}} [params]
 * @param {QueryOptions} [options]
 * @returns {import('../hooks.js').QueryState<{items:License[],total:number}>}
 */
export function useMyLicenses(params?: {
    seatKey?: string;
    limit?: number;
    skip?: number;
    sort?: string;
}, options?: QueryOptions): import("../hooks.js").QueryState<{
    items: License[];
    total: number;
}>;
/**
 * @param {string|undefined} id
 * @param {QueryOptions} [options]
 * @returns {import('../hooks.js').QueryState<License>}
 */
export function useLicense(id: string | undefined, options?: QueryOptions): import("../hooks.js").QueryState<License>;
export type License = import("../plugin-models.js").LicensesLicenseRow;
export type LicensePlan = import("../plugin-models.js").LicensesLicensePlanRow;
export type LicenseCheckout = {
    licenseId: string;
    licenseKey?: string;
    paymentId?: string;
    paymentUrl?: string;
    checkoutUrl?: string;
    redirect?: {
        method: "GET" | "POST";
        url: string;
        fields?: Record<string, string>;
    };
    active?: boolean;
};
export type LicenseConfirmation = {
    licenseId: string;
    licenseKey?: string;
    status: string;
    paid: boolean;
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
