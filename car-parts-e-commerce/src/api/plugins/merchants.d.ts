/**
 * Active merchants (public fields only).
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listMerchantProfiles({ limit, skip }?: {
    limit?: number;
    skip?: number;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} slug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getMerchantProfile(slug: string): Promise<import("../joorchin.js").ApiResult>;
/**
 * Apply to become a merchant. The owner reviews it; an approved applicant is
 * bound to their merchant and sees only its data.
 * @param {{ businessName: string, slug: string, description?: string }} data
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function applyAsMerchant(data: {
    businessName: string;
    slug: string;
    description?: string;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listMyMerchantApplications(): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} applicationId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function withdrawMerchantApplication(applicationId: string): Promise<import("../joorchin.js").ApiResult>;
/** Merchant directory hook; server returns only public profile fields.
 * @returns {import('../hooks.js').QueryState<import('../joorchin.js').ApiResult>}
 */
export function useMerchantDirectory({ limit, skip }?: {
    limit?: number;
    skip?: number;
}): import("../hooks.js").QueryState<import("../joorchin.js").ApiResult>;
/** Session-bound application cache: switching accounts never reuses another applicant's data.
 * @returns {import('../hooks.js').QueryState<import('../joorchin.js').ApiResult>}
 */
export function useMerchantApplications(): import("../hooks.js").QueryState<import("../joorchin.js").ApiResult>;
/** Apply/withdraw invalidate only this app's merchant queries.
 * @returns {{mutate: (input: {action: 'apply', data: {businessName: string, slug: string, description?: string}} | {action: 'withdraw', id: string}) => void, isPending: boolean, error: Error|null}}
 */
export function useMerchantApplicationMutation(): {
    mutate: (input: {
        action: "apply";
        data: {
            businessName: string;
            slug: string;
            description?: string;
        };
    } | {
        action: "withdraw";
        id: string;
    }) => void;
    isPending: boolean;
    error: Error | null;
};
