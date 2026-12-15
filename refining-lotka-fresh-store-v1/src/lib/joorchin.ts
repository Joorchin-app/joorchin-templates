import { createClient, type JoorchinClient } from "@joorchin/client-sdk";

/**
 * Thin, typed wrapper around the public `@joorchin/client-sdk`.
 *
 * The integration is activated by supplying a Joorchin app id:
 *   NEXT_PUBLIC_JOORCHIN_APP_ID=<appId>
 *   JOORCHIN_SERVER_URL=https://api.joorchin.ai   (optional, this is the default)
 *
 * Without an app id the site runs against the local content store in
 * PostgreSQL so the template stays fully operable offline. Nothing else in the
 * app branches on the mode — `@/lib/store` is the single seam.
 */

const appId = process.env.NEXT_PUBLIC_JOORCHIN_APP_ID?.trim();
const serverUrl =
  process.env.JOORCHIN_SERVER_URL?.trim() ||
  process.env.NEXT_PUBLIC_JOORCHIN_SERVER_URL?.trim() ||
  undefined;

/** True when a Joorchin app id is configured for this deployment. */
export const joorchinEnabled = Boolean(appId);

export interface JoorchinMode {
  enabled: boolean;
  appId: string;
  serverUrl: string;
}

export function joorchinMode(): JoorchinMode {
  return {
    enabled: joorchinEnabled,
    appId: appId ?? "",
    serverUrl: serverUrl ?? "https://api.joorchin.ai",
  };
}

/**
 * Builds a client for one request. Pass the staff/end-user token returned by
 * `client.auth` to scope the request to that identity (the SSR pattern from
 * the SDK README). Returns `null` when no app id is configured.
 */
export function createJoorchinClient(token?: string): JoorchinClient | null {
  if (!appId) return null;
  return createClient({
    appId,
    serverUrl,
    token,
    tokenStorageKey: `joorchin_token_${appId}`,
    clientVersion: { name: "lotka-fresh-food-store", version: "1.0.0" },
  });
}

/** Absolute URL of an uploaded Joorchin asset, without issuing a request. */
export function joorchinAssetUrl(assetId: string): string {
  if (!appId) return "";
  const base = (serverUrl ?? "https://api.joorchin.ai").replace(/\/$/, "");
  return `${base}/api/v1/apps/${appId}/assets/${assetId}`;
}
