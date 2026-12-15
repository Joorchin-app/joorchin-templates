/**
 * Joorchin backend connection.
 *
 * Uses the official `@joorchin/client-sdk` (customer-hosted transport). The
 * client is created lazily and dynamically so the SDK is only evaluated on the
 * server, and only when an app identity is actually provisioned.
 *
 * Configuration (server-side, never exposed to the browser bundle):
 *   JOORCHIN_APP_ID       — the app identity Joorchin injects/provisions
 *   JOORCHIN_SERVER_URL   — optional, defaults to the SDK's production origin
 *
 * When neither is present the site renders from its own PostgreSQL store and
 * the dashboard reports "not connected"; no SDK method is faked.
 */
import type { JoorchinClient } from "@joorchin/client-sdk";

const appId = process.env.JOORCHIN_APP_ID ?? process.env.NEXT_PUBLIC_JOORCHIN_APP_ID;
const serverUrl =
  process.env.JOORCHIN_SERVER_URL ?? process.env.NEXT_PUBLIC_JOORCHIN_SERVER_URL;

export type JoorchinStatus = {
  configured: boolean;
  appId: string | null;
  serverUrl: string | null;
  mode: "live" | "local";
};

export function joorchinStatus(): JoorchinStatus {
  const configured = Boolean(appId);
  return {
    configured,
    appId: appId ?? null,
    serverUrl: serverUrl ?? null,
    mode: configured ? "live" : "local",
  };
}

let clientPromise: Promise<JoorchinClient | null> | null = null;

/** Returns the shared SDK client, or `null` when no app identity is provisioned. */
export async function getJoorchin(): Promise<JoorchinClient | null> {
  if (!appId) return null;
  if (!clientPromise) {
    clientPromise = import("@joorchin/client-sdk")
      .then((sdk) =>
        sdk.createClient({
          appId,
          ...(serverUrl ? { serverUrl } : {}),
          appBaseUrl: process.env.NEXT_PUBLIC_SITE_URL,
          requiresAuth: false,
        }),
      )
      .catch((error) => {
        console.error("[joorchin] client init failed", error);
        return null;
      });
  }
  return clientPromise;
}

/** True when the SDK answered the last call we made against it. */
export function errorMessage(error: unknown): string {
  if (error && typeof error === "object") {
    const e = error as { message?: string; status?: number; data?: { message?: string } };
    const nested = e.data && typeof e.data.message === "string" ? e.data.message : null;
    if (nested) return nested;
    if (typeof e.message === "string" && e.message) return e.message;
  }
  return "خطای ناشناختهٔ ارتباط با سرور";
}

export function isAuthError(error: unknown): boolean {
  const status = (error as { status?: number } | null)?.status;
  return status === 401 || status === 403;
}
