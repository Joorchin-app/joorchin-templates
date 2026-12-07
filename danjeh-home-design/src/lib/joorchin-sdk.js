/**
 * Danjeh Home — Joorchin backend seam (`@joorchin/client-sdk`).
 *
 * ONE place that knows how to build a platform client, so pages and the content
 * layer never construct transports, hard-code an API origin or read tokens by
 * hand. Everything the site needs from the backend goes through `getClient()`:
 *
 *   const client = await getClient();
 *   await client.entities.project.filter({ published: true }, "sortOrder", 100);
 *
 * Decisions encoded here (see docs/research/CLIENT_SDK_REFERENCE.md):
 *
 * - **Loaded lazily.** The SDK's entry module statically imports
 *   `js-tiktoken/ranks/o200k_base` (~2.3 MB) for the agent prompt tokenizer, so
 *   a static import pulls ~2.9 MB into the initial bundle and breaks the PWA
 *   build (Workbox refuses to precache any chunk over 2 MiB). The dynamic
 *   import keeps the SDK in its own lazily-loaded chunk that only a
 *   Joorchin-hosted, backend-using page ever fetches.
 * - **Same-origin server URL.** The SDK normally defaults to
 *   `https://api.joorchin.ai`. This site must keep calling `/api/v1` on its own
 *   origin: preview containers serve the app under `/app/<appId>/` and the
 *   platform ingress (and the local Vite proxy) route `/api` to the API. Using
 *   `window.location.origin` keeps every call same-origin, so no API host is
 *   hard-coded and cookies/CORS behave exactly as the platform expects.
 * - **Per-app storage key.** The SDK defaults to the shared
 *   `joorchin_access_token`; a distinct key per app stops two Joorchin apps on
 *   one origin from overwriting each other's session.
 * - **Preview identity.** Inside the Studio iframe the runtime token arrives
 *   through `@/api/auth` (`postMessage` or `?preview_token=`). It is handed to
 *   the SDK once, so owner-only reads (drafts, `site_image` seeding) work in
 *   preview without a second storage mechanism.
 * - **No identity, no client.** Without `VITE_APP_ID` the site is a local
 *   preview: `getClient()` throws and every caller falls back to the bundled
 *   sample catalog instead of pretending to talk to a backend.
 */
import { getAuthHeaders, getPreviewToken } from "@/api/auth";

/** App identity injected by the platform (`VITE_APP_ID`); empty outside Joorchin. */
export const APP_ID = import.meta.env.VITE_APP_ID || "";

/** True when the site runs inside a Joorchin-hosted app. */
export const isHosted = Boolean(APP_ID);

/** Per-app token key — never the SDK's shared default. */
export const TOKEN_STORAGE_KEY = `danjeh_access_token:${APP_ID || "local"}`;

/**
 * Same-origin API origin. Resolved lazily so importing this module never
 * touches `window` during build evaluation.
 */
function serverUrl() {
  if (typeof window === "undefined") return undefined;
  return window.location.origin;
}

/** Bearer currently recognised by the delivered auth helper (preview or user). */
function currentToken() {
  const header = getAuthHeaders()?.Authorization;
  return typeof header === "string" ? header.replace(/^Bearer\s+/i, "") : undefined;
}

/** @type {Promise<import("@joorchin/client-sdk").JoorchinClient> | null} */
let clientPromise = null;

/**
 * The shared platform client (created once, on first use).
 * @returns {Promise<import("@joorchin/client-sdk").JoorchinClient>}
 * @throws {Error} when the site has no Joorchin app identity (local preview).
 */
export function resetClient() { clientPromise = null; }
export async function getClient() {
  if (!isHosted) {
    throw new Error(
      "Danjeh Home: Joorchin backend is unavailable — VITE_APP_ID is not set (local preview uses the sample catalog).",
    );
  }
  if (!clientPromise) {
    clientPromise = import("@joorchin/client-sdk").then(async ({ createClient }) => {
      const stored = typeof localStorage !== "undefined" ? localStorage.getItem(TOKEN_STORAGE_KEY) || undefined : undefined;
      const token = getPreviewToken() || currentToken() || stored;
      return createClient({
        appId: APP_ID,
        serverUrl: serverUrl(),
        token,
        tokenStorageKey: TOKEN_STORAGE_KEY,
      });
    });
    // A failed chunk load must not poison every later page.
    clientPromise.catch(() => {
      clientPromise = null;
    });
  }
  return clientPromise;
}

/**
 * Published rows of an editorial model, ordered by `sortOrder`.
 *
 * Filtering happens server-side (`q`), so the API returns only public rows;
 * `sortOrder` is an indexed numeric field on every ordered model, which is why
 * ordering can stay on the server instead of being re-applied per page.
 *
 * @param {string} model e.g. `"project"`, `"curtain"`, `"service"`
 * @param {{ limit?: number, sort?: string }} [options]
 * @returns {Promise<any[]>}
 */
export async function listPublished(model, { limit = 100, sort = "-updated_at" } = {}) {
  const client = await getClient();
  return client.entities[model].filter({ published: true }, sort, limit, 0);
}
