import { joorchinFetch as fetch } from "../joorchin.js";
import {
  APP_ID,
  appUrl,
  joorchinResponseError,
  normalizeGatewayReturn,
  redirectToPayment,
} from "@/api/joorchin";
import { getAuthHeaders } from "../auth.js";
import { useQuery } from "@tanstack/react-query";
export { appUrl, redirectToPayment };

const BASE = `/api/v1/apps/${APP_ID}/plugins/billing`;
/** @typedef {import('../plugin-models.js').BillingBillingCreditPackRow} CreditPack */
/** @typedef {{purchaseId:string,status:'pending'|'paid'|'failed',paymentUrl?:string,checkoutUrl?:string,redirect?:{method:'GET'|'POST',url:string,fields?:Record<string,string>}}} PackCheckout */
/** @typedef {{purchaseId:string,status:string,paid:boolean}} PurchaseConfirmation */
/** @typedef {{purchaseId:string,name:string,unit:string,quantity:number,amount:number,status:'pending'|'paid',created_at:string}} CreditPurchase */
/** @typedef {{unit:string,balance:number,available:number,held:number}} CreditBalance */
/** @typedef {{_id:string,unit:string,kind:'purchase'|'consume'|'refund'|'adjust'|'transfer_out'|'transfer_in',operationId:string,delta:number,balance:number,reason?:string,counterpartUserId?:string,created_at:string}} CreditEntry */
/** @typedef {{childUserId:string,label?:string,balance:number,available:number,held:number,created_at:string}} PoolMemberBalance */
/** @typedef {{unit:string,parent:{userId:string,balance:number,available:number,held:number},members:PoolMemberBalance[]}} PoolBalances */
/** @typedef {{_id:string,appId:string,parentUserId:string,childUserId:string,label?:string,created_at:string,updated_at:string}} PoolMember */
/** @typedef {{success:boolean,applied:boolean,fromBalance:number,toBalance:number}} PoolTransferResult */
/** @typedef {{authority?:string,status?:string}} GatewayReturn */
/** @typedef {{enabled?:boolean}} QueryOptions */

async function call(path, { method = "GET", body } = {}) {
  const response = await fetch(BASE + path, {
    method,
    headers: {
      ...getAuthHeaders(),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw joorchinResponseError(response.status, text);
  }
  return response.json();
}

/** Active, server-priced credit packs. @returns {Promise<CreditPack[]>} */
export function listCreditPacks() {
  return call("/packs").then((r) => r.items || []);
}

/**
 * Start a pack purchase. The server prices it; credits are granted only after verified payment.
 * Pass the result to redirectToPayment(). Reuse the same idempotency key when retrying the same intent.
 * @param {string} packId
 * @param {{idempotencyKey?:string,callbackUrl?:string}} [options]
 * @returns {Promise<PackCheckout>}
 */
export function purchaseCreditPack(packId, options = {}) {
  const idempotencyKey = options.idempotencyKey || crypto.randomUUID();
  const callbackUrl =
    options.callbackUrl || appUrl("/account/credits/callback");
  return call("/packs/" + encodeURIComponent(packId) + "/purchase", {
    method: "POST",
    body: { idempotencyKey, callbackUrl },
  });
}

/**
 * Supports raw gateway queries and the server return bridge. Never use a query-string
 * outcome as proof of payment; read the balance after this resolves.
 * @param {string} purchaseId
 * @param {string|URLSearchParams|GatewayReturn} [query]
 * @returns {Promise<PurchaseConfirmation>}
 */
export function confirmCreditPurchase(purchaseId, query = {}) {
  const normalized = normalizeGatewayReturn(query);
  const body = {};
  if (normalized.authority) body.authority = normalized.authority;
  if (normalized.status) body.status = normalized.status;
  return call("/purchases/" + encodeURIComponent(purchaseId) + "/confirm", {
    method: "POST",
    body,
  });
}

/** @param {string} purchaseId @returns {Promise<CreditPurchase>} */
export function getCreditPurchase(purchaseId) {
  return call("/purchases/" + encodeURIComponent(purchaseId));
}

/** Own balance for one credit unit. @param {string} unit @returns {Promise<CreditBalance>} */
export function getCreditBalance(unit) {
  return call("/balances?unit=" + encodeURIComponent(unit));
}

/**
 * Own credit ledger, newest first. Supports bounded offset pagination.
 * @param {{limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:CreditEntry[],total:number}>}
 */
export function listCreditLedger(params = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params))
    if (value != null) query.set(key, String(value));
  return call("/ledger?" + query);
}

/** @param {string} kind @param {unknown} [input] */
const ownKey = (kind, input) => [
  "joorchin",
  APP_ID,
  "billing",
  kind,
  getAuthHeaders(),
  input,
];
/** @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<CreditPack[]>} */
export function useCreditPacks(options = {}) {
  return useQuery({
    queryKey: ["joorchin", APP_ID, "billing", "packs"],
    queryFn: listCreditPacks,
    enabled: options.enabled ?? true,
  });
}
/** @param {string} unit @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<CreditBalance>} */
export function useCreditBalance(unit, options = {}) {
  return useQuery({
    queryKey: ownKey("balance", unit),
    queryFn: () => getCreditBalance(unit),
    enabled: (options.enabled ?? true) && Boolean(unit),
  });
}
/** @param {{limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:CreditEntry[],total:number}>} */
export function useCreditLedger(params = {}, options = {}) {
  return useQuery({
    queryKey: ownKey("ledger", params),
    queryFn: () => listCreditLedger(params),
    enabled: options.enabled ?? true,
  });
}

/**
 * Allocate credits from own parent pool to a child account.
 * @param {{toUserId:string,unit:string,quantity:number,operationId?:string}} input
 * @returns {Promise<PoolTransferResult>}
 */
export function allocatePoolCredit(input) {
  const operationId = input.operationId || crypto.randomUUID();
  return call("/pools/allocate", {
    method: "POST",
    body: { ...input, operationId },
  });
}

/**
 * Reclaim unspent credits from a child account back to own parent pool.
 * @param {{toUserId:string,unit:string,quantity:number,operationId?:string}} input
 * @returns {Promise<PoolTransferResult>}
 */
export function reclaimPoolCredit(input) {
  const operationId = input.operationId || crypto.randomUUID();
  return call("/pools/reclaim", {
    method: "POST",
    body: { ...input, operationId },
  });
}

/**
 * Read balances for parent pool and all registered child accounts for a given unit.
 * @param {string} unit
 * @param {string} [parentUserId]
 * @returns {Promise<PoolBalances>}
 */
export function getPoolBalances(unit, parentUserId) {
  const query = new URLSearchParams({ unit });
  if (parentUserId) query.set("parentUserId", parentUserId);
  return call("/pools/balances?" + query);
}

/**
 * Transfer history for pool operations (allocations and reclaims).
 * @param {{unit?:string,userId?:string,limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:CreditEntry[],total:number}>}
 */
export function listPoolHistory(params = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params))
    if (value != null) query.set(key, String(value));
  return call("/pools/history?" + query);
}

/**
 * Register a child account to parent pool.
 * @param {{childUserId:string,label?:string}} input
 * @returns {Promise<{success:boolean,member:PoolMember}>}
 */
export function addPoolMember(input) {
  return call("/pools/members", { method: "POST", body: input });
}

/**
 * List registered children in parent pool.
 * @param {{limit?:number,skip?:number,sort?:string}} [params]
 * @returns {Promise<{items:PoolMember[],total:number}>}
 */
export function listPoolMembers(params = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params))
    if (value != null) query.set(key, String(value));
  return call("/pools/members?" + query);
}

/**
 * Remove a child account from parent pool.
 * @param {string} childUserId
 * @returns {Promise<{success:boolean}>}
 */
export function removePoolMember(childUserId) {
  return call(`/pools/members/${encodeURIComponent(childUserId)}`, {
    method: "DELETE",
  });
}

/** @param {string} unit @param {string} [parentUserId] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<PoolBalances>} */
export function usePoolBalances(unit, parentUserId, options = {}) {
  return useQuery({
    queryKey: ownKey("pool-balances", { unit, parentUserId }),
    queryFn: () => getPoolBalances(unit, parentUserId),
    enabled: (options.enabled ?? true) && Boolean(unit),
  });
}

/** @param {{unit?:string,userId?:string,limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:CreditEntry[],total:number}>} */
export function usePoolHistory(params = {}, options = {}) {
  return useQuery({
    queryKey: ownKey("pool-history", params),
    queryFn: () => listPoolHistory(params),
    enabled: options.enabled ?? true,
  });
}

/** @param {{limit?:number,skip?:number,sort?:string}} [params] @param {QueryOptions} [options] @returns {import('../hooks.js').QueryState<{items:PoolMember[],total:number}>} */
export function usePoolMembers(params = {}, options = {}) {
  return useQuery({
    queryKey: ownKey("pool-members", params),
    queryFn: () => listPoolMembers(params),
    enabled: options.enabled ?? true,
  });
}
