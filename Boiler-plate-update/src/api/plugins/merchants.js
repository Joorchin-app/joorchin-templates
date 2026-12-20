/** Merchants client — public merchant directory and a signed-in user's merchant application. */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { APP_ID } from "@/api/joorchin";
import { decodeJwtPayload, resolveAppId } from '../auth.js';
import { getUserAuthHeaders } from "./auth.js";
import { requestPluginAction } from "@/api/joorchin";

const PLUGIN_ID = "merchants";

/**
 * Active merchants (public fields only).
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listMerchantProfiles({ limit = 30, skip = 0 } = {}) {
  return requestPluginAction(PLUGIN_ID, "profiles", { query: { limit, skip } });
}

/**
 * @param {string} slug
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getMerchantProfile(slug) {
  return requestPluginAction(PLUGIN_ID, `profiles/${encodeURIComponent(slug)}`);
}

/**
 * Apply to become a merchant. The owner reviews it; an approved applicant is
 * bound to their merchant and sees only its data.
 * @param {{ businessName: string, slug: string, description?: string }} data
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function applyAsMerchant(data) {
  return requestPluginAction(PLUGIN_ID, "applications", {
    method: "POST",
    data,
  });
}

/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listMyMerchantApplications() {
  return requestPluginAction(PLUGIN_ID, "applications/mine");
}

/**
 * @param {string} applicationId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function withdrawMerchantApplication(applicationId) {
  return requestPluginAction(
    PLUGIN_ID,
    `applications/${encodeURIComponent(applicationId)}/withdraw`,
    {
      method: "POST",
      data: {},
    },
  );
}

/** Merchant directory hook; server returns only public profile fields.
 * @returns {import('../hooks.js').QueryState<import('../joorchin.js').ApiResult>}
 */
export function useMerchantDirectory({ limit = 20, skip = 0 } = {}) {
  return useQuery({
    queryKey: ["joorchin", APP_ID, "merchants", "directory", limit, skip],
    queryFn: () => listMerchantProfiles({ limit, skip }),
  });
}

/** Session-bound application cache: switching accounts never reuses another applicant's data.
 * @returns {import('../hooks.js').QueryState<import('../joorchin.js').ApiResult>}
 */
export function useMerchantApplications() {
  const appId = resolveAppId();
  const auth = getUserAuthHeaders().Authorization || "";
  const payload = auth ? decodeJwtPayload(auth.replace(/^Bearer\s+/i, "")) : null;
  const sessionKey = payload ? `${payload.sub || ""}:${payload.tokenKind || ""}` : "anon";
  return useQuery({
    queryKey: ["joorchin", appId, "merchants", "mine", sessionKey],
    queryFn: listMyMerchantApplications,
    retry: false,
  });
}

/** Apply/withdraw invalidate only this app's merchant queries.
 * @returns {{mutate: (input: {action: 'apply', data: {businessName: string, slug: string, description?: string}} | {action: 'withdraw', id: string}) => void, isPending: boolean, error: Error|null}}
 */
export function useMerchantApplicationMutation() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ action, data, id }) =>
      action === "withdraw"
        ? withdrawMerchantApplication(id)
        : applyAsMerchant(data),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: ["joorchin", APP_ID, "merchants"] }),
  });
}
