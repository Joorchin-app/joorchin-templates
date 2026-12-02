import { createClient, type JoorchinError, type JsonObject } from "@joorchin/client-sdk";

/**
 * Joorchin backend connection for Crucible Strength Co.
 * Configured through Vite env vars so the same build can be pointed at
 * staging without a code change:
 *   VITE_JOORCHIN_APP_ID
 *   VITE_JOORCHIN_SERVER_URL
 */
const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const appId = env.VITE_JOORCHIN_APP_ID ?? "crucible-strength-co";
const serverUrl = env.VITE_JOORCHIN_SERVER_URL ?? "https://api.joorchin.ai";

export const backend = createClient({
  appId,
  serverUrl,
  tokenStorageKey: `joorchin_token_${appId}`,
});

export const backendConfig = backend.getConfig();

export type BackendStatus = "checking" | "connected" | "offline";

const QUEUE_KEY = "crucible_lead_queue_v1";

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timed out after ${ms}ms`)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function statusOf(error: unknown): number | undefined {
  return typeof (error as JoorchinError)?.status === "number"
    ? (error as JoorchinError).status
    : undefined;
}

/**
 * Probes the API. Any HTTP answer (even 403/404) proves the backend is
 * reachable; only a transport failure means we are offline.
 */
export async function pingBackend(): Promise<BackendStatus> {
  try {
    await withTimeout(backend.site.plugin("gym").records("announcement").list({ limit: 1 }), 7000);
    return "connected";
  } catch (error) {
    const status = statusOf(error);
    return typeof status === "number" && status < 500 ? "connected" : "offline";
  }
}

export interface RemotePlan {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year";
  blurb: string;
  features: string[];
}

/** Membership board, sourced from the backend when the plugin is installed. */
export async function fetchPlans(): Promise<RemotePlan[] | null> {
  try {
    const rows = await withTimeout(
      backend.site.plugin("gym").records("plan").list({ filter: { active: true }, sort: "order" }),
      7000,
    );
    const list = Array.from(rows ?? []);
    if (!list.length) return null;
    return list.map((row: Record<string, unknown>, index: number) => ({
      id: String(row.id ?? `plan-${index}`),
      name: String(row.name ?? "Membership"),
      price: Number(row.price ?? 0),
      interval: (row.interval as "month" | "year") ?? "month",
      blurb: String(row.blurb ?? ""),
      features: Array.isArray(row.features) ? (row.features as string[]) : [],
    }));
  } catch {
    return null;
  }
}

export interface LeadPayload {
  fullName: string;
  email: string;
  phone: string;
  goal: string;
  level: string;
  startDate: string;
  source: string;
}

export type SubmitOutcome =
  | { state: "sent" }
  | { state: "queued" }
  | { state: "error"; message: string };

function readQueue(): LeadPayload[] {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? (JSON.parse(raw) as LeadPayload[]) : [];
  } catch {
    return [];
  }
}

function writeQueue(items: LeadPayload[]) {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable — the lead is still held in memory by the caller */
  }
}

export function queuedLeadCount(): number {
  return readQueue().length;
}

/** Push a lead at the Joorchin function endpoint. */
export async function submitLead(payload: LeadPayload): Promise<SubmitOutcome> {
  const queue = readQueue();
  try {
    await withTimeout(
      backend.functions.invoke("submitLead", payload as unknown as JsonObject),
      12000,
    );
    return { state: "sent" };
  } catch (error) {
    // Never lose the lead: it goes to the local sync queue either way.
    writeQueue([...queue, payload]);

    const status = statusOf(error);
    if (typeof status === "number" && status >= 400 && status < 500) {
      const data = (error as JoorchinError).data as { message?: string } | undefined;
      return {
        state: "error",
        message: data?.message ?? `The API rejected this submission (${status}).`,
      };
    }
    return { state: "queued" };
  }
}

/** Retry anything the queue is holding once the backend answers again. */
export async function flushLeadQueue(): Promise<number> {
  const queue = readQueue();
  if (!queue.length) return 0;
  const remaining: LeadPayload[] = [];
  for (const payload of queue) {
    try {
      await withTimeout(backend.functions.invoke("submitLead", payload as unknown as JsonObject), 12000);
    } catch (error) {
      const status = statusOf(error);
      if (typeof status === "number" && status < 500) continue;
      remaining.push(payload);
    }
  }
  writeQueue(remaining);
  return queue.length - remaining.length;
}
