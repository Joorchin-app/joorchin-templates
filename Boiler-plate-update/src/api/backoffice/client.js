/**
 * Site back-office SDK — transport.
 *
 * `src/api/backoffice/*` is for the people who RUN this site: its owner, site
 * admins and invited team members (the `/admin` panel, the Telegram Mini App
 * owner screens). Every call here needs a staff capability (`order:refund`,
 * `product:write`, `team:manage`…) and fails with 403 for a visitor or customer.
 *
 * Visitors and customers use the site visitor SDK instead: `@/api/joorchin` and
 * `@/api/plugins/<id>`. Never import a back-office module from a storefront or
 * customer-account page. Platform-owned: re-synced from the template.
 */
import { getAuthHeaders as getSessionHeaders, resolveAppId } from "../auth.js";
import { orderListQuery } from "../ecommerce-order-list.js";
import {
  APP_ID,
  asRowList,
  joorchinFetch,
  requireAppId,
  sdkClientIdentity,
  parseJoorchinResponse,
} from "../joorchin.js";

export const BACKOFFICE_APP_BASE = `/api/v1/apps/${resolveAppId()}`;

function backofficeAppBase() {
  return `/api/v1/apps/${encodeURIComponent(requireAppId())}`;
}

/** The validated signed-in staff token, else the Mini App / preview session token. */
export function backofficeAuthHeaders() {
  return getSessionHeaders();
}

function withQuery(path, query) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query || {})) {
    if (value === undefined || value === null || value === "") continue;
    params.set(key, typeof value === "object" ? JSON.stringify(value) : String(value));
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

/**
 * One back-office request, relative to this app: `backofficeRequest('/members')`.
 * Throws the shared Joorchin error (`status` preserved) on any non-2xx.
 */
export async function backofficeRequest(path, /** @type {{method?: string, body?: unknown, query?: unknown}} */ { method = "GET", body, query } = {}) {
  const identity = sdkClientIdentity("backoffice-sdk");
  const headers = { ...backofficeAuthHeaders(), ...(identity ? { "X-Joorchin-Client": identity } : {}) };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const response = await joorchinFetch(backofficeAppBase() + withQuery(path, query), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return parseJoorchinResponse(response);
}

/** A back-office list call, normalised to the shared row-list shape. */
export async function backofficeList(path, query) {
  return asRowList(await backofficeRequest(path, { query }));
}

/** @param {string} path
 * @param {import('@/api/ecommerce-order-list.js').OrderListOptions} options
 * @returns {Promise<import('@/api/joorchin.js').RowList<Record<string, unknown>>>} */
export function backofficeOrderList(path, options) {
  return backofficeList(path, orderListQuery(options));
}

/**
 * A staff request to a platform URL that is not under this app's base
 * (`/api/v1/assets/...`). `body` may be FormData (sent as-is) or JSON.
 */
export async function backofficeFetch(url, /** @type {{method?: string, body?: unknown}} */ { method = "GET", body } = {}) {
  const identity = sdkClientIdentity("backoffice-sdk");
  const headers = { ...backofficeAuthHeaders(), ...(identity ? { "X-Joorchin-Client": identity } : {}) };
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  if (body !== undefined && !isForm) headers["Content-Type"] = "application/json";
  const response = await joorchinFetch(url, {
    method,
    headers,
    body: body === undefined || isForm ? body : JSON.stringify(body),
  });
  return parseJoorchinResponse(response);
}

/** A plugin service action: `pluginAction('reviews', 'reviews/42/approve', { method: 'POST' })`. */
export function pluginAction(pluginId, action, /** @type {{method?: string, body?: unknown, query?: unknown}} */ { method = "GET", body, query } = {}) {
  const cleanAction = String(action || "").split("/").filter(Boolean).map(encodeURIComponent).join("/");
  return backofficeRequest(`/plugins/${encodeURIComponent(pluginId)}/${cleanAction}`, { method, body, query });
}

/**
 * Generic CRUD over one plugin-data collection, as staff: `list` sees every
 * row, not only the caller's. Rows whose writes belong to a service route
 * (orders, carts, enrollments) refuse `create`/`update`/`delete`.
 */
export function pluginRecords(pluginId, entity) {
  const base = `/plugins/${encodeURIComponent(pluginId)}/data/${encodeURIComponent(entity)}`;
  const one = (id) => `${base}/${encodeURIComponent(String(id))}`;
  return Object.freeze({
    list: (query = {}) => backofficeList(base, query),
    get: (id) => backofficeRequest(one(id)),
    create: (data) => backofficeRequest(base, { method: "POST", body: data }),
    update: (id, data) => backofficeRequest(one(id), { method: "PUT", body: data }),
    remove: (id) => backofficeRequest(one(id), { method: "DELETE" }),
  });
}

/** An integration endpoint of an installable package (WhatsApp, Instagram…). */
export async function installableIntegration(pkg, endpoint, payload = {}) {
  const result = await backofficeRequest(
    `/integration-endpoints/installable/${pkg}/integration-endpoints/${endpoint}`,
    { method: "POST", body: payload },
  );
  return result?.data ?? result;
}

/** A core integration endpoint (`Core/SendSms`). */
export function coreIntegration(pkg, endpoint, payload = {}) {
  return backofficeRequest(
    `/integration-endpoints/${encodeURIComponent(pkg)}/${encodeURIComponent(endpoint)}`,
    { method: "POST", body: payload },
  );
}

export { APP_ID };

/** @typedef {import("@/api/joorchin").ApiResult} ApiResult */

/** Download a staff-only artifact without parsing binary bytes as JSON. */
export async function backofficeDownload(
  path,
  /** @type {{method?: string, body?: unknown, query?: unknown}} */ {
    method = "GET",
    body,
    query,
  } = {},
) {
  const identity = sdkClientIdentity("backoffice-sdk");
  const response = await joorchinFetch(
    backofficeAppBase() + withQuery(path, query),
    {
      method,
      headers: {
        ...backofficeAuthHeaders(),
        ...(identity ? { "X-Joorchin-Client": identity } : {}),
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    },
  );
  if (!response.ok) await parseJoorchinResponse(response);
  return response.blob();
}
