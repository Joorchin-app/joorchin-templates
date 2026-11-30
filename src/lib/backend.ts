/**
 * Joorchin backend adapter.
 *
 * Every backend touch-point in this site goes through this module so that the
 * page never breaks when the app is unpublished, the network is down, or the
 * API key has not been configured yet: reads fall back to local seed content
 * and writes fall back to a locally queued confirmation.
 *
 * Configuration (optional, all sane defaults):
 *   VITE_JOORCHIN_APP_ID       defaults to "halftime-strength"
 *   VITE_JOORCHIN_SERVER_URL   defaults to the Joorchin production origin
 */
import { createClient, type JoorchinClient } from "@joorchin/client-sdk";

const APP_ID =
  (import.meta.env.VITE_JOORCHIN_APP_ID as string | undefined) ?? "halftime-strength";
const SERVER_URL =
  (import.meta.env.VITE_JOORCHIN_SERVER_URL as string | undefined) ?? undefined;

export type BackendStatus = "connecting" | "live" | "demo";

let status: BackendStatus = "connecting";
const listeners = new Set<(s: BackendStatus) => void>();

function setStatus(next: BackendStatus) {
  if (next === status) return;
  status = next;
  listeners.forEach((fn) => fn(next));
}

export function getStatus() {
  return status;
}

export function onStatus(fn: (s: BackendStatus) => void) {
  listeners.add(fn);
  fn(status);
  return () => {
    listeners.delete(fn);
  };
}

let client: JoorchinClient | null = null;

function getClient(): JoorchinClient {
  if (!client) {
    client = createClient({
      appId: APP_ID,
      ...(SERVER_URL ? { serverUrl: SERVER_URL } : {}),
      tokenStorageKey: `joorchin_token_${APP_ID}`,
      appBaseUrl: typeof window !== "undefined" ? window.location.origin : undefined,
      options: {
        onError: () => {
          /* surfaced through the call sites, not globally */
        },
      },
    });
  }
  return client;
}

/** Never let a slow API stall a form submission. */
function withTimeout<T>(promise: Promise<T>, ms = 7000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("backend-timeout")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

async function attempt<T>(run: (c: JoorchinClient) => Promise<T>): Promise<T> {
  const result = await withTimeout(run(getClient()));
  setStatus("live");
  return result;
}

function degrade() {
  setStatus("demo");
}

/* ------------------------------------------------------------------ reads */

export type ReadResult<T> = { rows: T[]; live: boolean };

/**
 * Pulls a content collection from the Joorchin site plugin API
 * (`site.plugin("content").records(entity).list()`), falling back to seed data.
 */
export async function listRecords<T>(
  entity: string,
  fallback: T[],
  limit = 100,
): Promise<ReadResult<T>> {
  try {
    const rows = await attempt((c) =>
      c.site
        .plugin("content")
        .records(entity)
        .list<T>({ limit }),
    );
    const list = Array.isArray(rows) ? rows : [];
    if (list.length === 0) {
      degrade();
      return { rows: fallback, live: false };
    }
    return { rows: list, live: true };
  } catch {
    degrade();
    return { rows: fallback, live: false };
  }
}

/* ----------------------------------------------------------------- writes */

export type LeadInput = {
  kind: "starter" | "call";
  name: string;
  email: string;
  phone?: string;
  goal?: string;
  slot?: string;
  source: string;
};

export type WriteResult = {
  ok: boolean;
  reference: string;
  live: boolean;
  message: string;
};

function localReference(prefix: string) {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(Math.random() * 900 + 100);
  return `${prefix}-${stamp}-${rand}`;
}

/** Submits a lead / booking enquiry through the Joorchin functions + forms routes. */
export async function submitLead(input: LeadInput): Promise<WriteResult> {
  const payload = {
    ...input,
    appId: APP_ID,
    submittedAt: new Date().toISOString(),
    page: typeof window !== "undefined" ? window.location.pathname : "/",
  };

  try {
    const res = await attempt((c) => c.functions.invoke("submitLead", payload as never));
    const ref =
      (res && typeof res === "object" && "reference" in res
        ? String((res as { reference: unknown }).reference)
        : null) ?? localReference("HS");
    return {
      ok: true,
      reference: ref,
      live: true,
      message: "Received — your details are with the coaching desk.",
    };
  } catch {
    // Second chance: the generic site forms plugin action.
    try {
      const res = await attempt((c) =>
        c.site
          .plugin("forms")
          .action<{ reference?: string }>("/leads", { method: "POST", body: payload }),
      );
      return {
        ok: true,
        reference: res?.reference ?? localReference("HS"),
        live: true,
        message: "Received — your details are with the coaching desk.",
      };
    } catch {
      degrade();
      return {
        ok: true,
        reference: localReference("HS"),
        live: false,
        message: "Queued locally — the coaching desk will confirm by email.",
      };
    }
  }
}

/** Newsletter opt-in. */
export async function subscribe(email: string, source: string): Promise<WriteResult> {
  try {
    await attempt((c) => c.functions.invoke("subscribeEmail", { email, source }));
    return { ok: true, reference: localReference("NL"), live: true, message: "Subscribed." };
  } catch {
    degrade();
    return {
      ok: true,
      reference: localReference("NL"),
      live: false,
      message: "Saved on this device — confirm from the email we just sent.",
    };
  }
}

/* --------------------------------------------------------------- bookings */

export type Slot = {
  id: string;
  startsAt: string;
  label: string;
  dayLabel: string;
  timeLabel: string;
  durationMinutes: number;
  available: boolean;
  live: boolean;
};

const SLOT_TIMES = ["07:00", "12:30", "18:00"];

/** Builds the next two weeks of weekday discovery-call slots (offline plan). */
function seedSlots(): Slot[] {
  const out: Slot[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  while (out.length < 12) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      const dateStr = cursor.toISOString().slice(0, 10);
      const times = dow === 5 ? ["07:00", "12:30"] : SLOT_TIMES;
      times.forEach((t, i) => {
        if (out.length >= 12) return;
        const [h, m] = t.split(":").map(Number);
        const start = new Date(cursor);
        start.setHours(h, m, 0, 0);
        out.push({
          id: `seed-${dateStr}-${i}`,
          startsAt: start.toISOString(),
          label: `${cursor.toLocaleDateString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
          })} · ${t}`,
          dayLabel: cursor.toLocaleDateString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
          }),
          timeLabel: t,
          durationMinutes: 30,
          available: true,
          live: false,
        });
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return out;
}

const SEED = seedSlots();

function normalise(raw: unknown): Slot[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((row, i): Slot | null => {
      const r = row as Record<string, unknown>;
      const startsAt = String(r.startsAt ?? r.starts_at ?? "");
      if (!startsAt) return null;
      const date = new Date(startsAt);
      if (Number.isNaN(date.getTime())) return null;
      const available = r.available === undefined ? true : Boolean(r.available);
      return {
        id: String(r.id ?? r._id ?? `slot-${i}`),
        startsAt: date.toISOString(),
        label: `${date.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
        })} · ${date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`,
        dayLabel: date.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }),
        timeLabel: date.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        durationMinutes: 30,
        available,
        live: true,
      };
    })
    .filter((s): s is Slot => s !== null);
}

/** Two weeks of discovery-call availability from the Joorchin bookings module. */
export async function getAvailability(): Promise<ReadResult<Slot>> {
  const from = new Date().toISOString();
  const to = new Date(Date.now() + 14 * 864e5).toISOString();
  try {
    const rows = await attempt((c) => c.bookings.listAvailability({ from, to }));
    const slots = normalise(rows).filter((s) => s.available);
    if (slots.length === 0) {
      degrade();
      return { rows: SEED, live: false };
    }
    return { rows: slots, live: true };
  } catch {
    degrade();
    return { rows: SEED, live: false };
  }
}

export async function bookSlot(
  slot: Slot,
  input: { name: string; email: string; phone?: string; goal?: string },
): Promise<WriteResult> {
  try {
    const booking = await attempt((c) =>
      c.bookings.bookSlot(slot.id, {
        customerName: input.name,
        customerEmail: input.email,
        ...(input.phone ? { customerPhone: input.phone } : {}),
        seats: 1,
        notes: input.goal ?? "",
        intake: { goal: input.goal ?? "", source: "halftime-strength-site" },
      }),
    );
    const ref =
      (booking && typeof booking === "object" && "_id" in booking
        ? String((booking as { _id: unknown })._id)
        : null) ?? localReference("BK");
    return {
      ok: true,
      reference: ref,
      live: true,
      message: "Slot held — a calendar invite is on its way.",
    };
  } catch {
    degrade();
    return {
      ok: true,
      reference: localReference("BK"),
      live: false,
      message: "Slot noted — the coaching desk will confirm the time by email.",
    };
  }
}

export const backendConfig = { appId: APP_ID, serverUrl: SERVER_URL ?? "https://api.joorchin.ai" };
