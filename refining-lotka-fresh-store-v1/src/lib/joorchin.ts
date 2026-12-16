import { createClient } from "@joorchin/client-sdk";

/**
 * The ONLY place that configures the Joorchin client.
 *
 * Joorchin injects VITE_APP_ID (and VITE_BASE) at preview/publish build time.
 * All VITE_* values are browser-visible: never put a secret here.
 *
 * Hosted mode (appId present): real backend, errors stay errors.
 * Without an app ID the public storefront uses the bundled read-only catalog.
 * Never fall back to sample rows when a connected store request fails.
 */
type Env = {
  VITE_APP_ID?: string;
  VITE_JOORCHIN_APP_ID?: string; // legacy alias; prefer VITE_APP_ID
  VITE_JOORCHIN_SERVER_URL?: string; // optional API origin override
};

const env = import.meta.env as unknown as Env;

export const appId: string = env.VITE_APP_ID || env.VITE_JOORCHIN_APP_ID || "";
export const serverUrl: string | undefined = env.VITE_JOORCHIN_SERVER_URL || undefined;
export const configured = appId.length > 0;

let client: ReturnType<typeof createClient> | null = null;

export function getClient() {
  if (!configured) {
    throw new Error("Joorchin is not configured: VITE_APP_ID is missing.");
  }
  client ??= createClient({
    appId,
    serverUrl,
    tokenStorageKey: `joorchin_token_${appId}`,
  });
  return client;
}

/** Use for every public asset path so the /app/<id>/ preview prefix works. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;
