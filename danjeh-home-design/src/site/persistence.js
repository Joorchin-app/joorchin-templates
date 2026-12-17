/**
 * Danjeh Home persistence seam.
 * Site forms submit through the platform entity API into the
 * `consult_request` model (joorchin/models.json: authenticated create only).
 *
 * - Hosted in Joorchin (app id present): the record is created through the
 *   delivered SDK (`createEntity` from `@/api/joorchin`). If the server rejects
 *   it, the error is surfaced to the visitor — it is never silently swapped for
 *   a local save, so no success is faked.
 * - Outside Joorchin (local preview): the record is kept in localStorage and
 *   the result is flagged `local: true` so the UI can say it is a demo.
 */
import { APP_ID, createEntity } from "@/api/joorchin";

const LS_KEY = "danjeh.consultRequests";

export const KINDS = Object.freeze({
  consult: "مشاوره معماری",
  measure: "درخواست اندازه‌گیری پرده",
  quote: "استعلام قیمت پرده",
});

/** True when the template is running inside a Joorchin-generated site. */
export const isJoorchinHosted = () => Boolean(APP_ID);

/** Throw when no app identity is configured — the form must not silently drop. */
export function requireIdentity(appId = APP_ID) {
  if (!appId) {
    throw new Error(
      "Danjeh Home forms need the Joorchin app identity (import the template and open it in a generated site).",
    );
  }
  return appId;
}

const str = (v, max = 2000) => String(v ?? "").trim().slice(0, max);
const list = (v) => (Array.isArray(v) ? v.map((x) => str(x, 200)).filter(Boolean).slice(0, 20) : []);

export function normalize(payload) {
  const kind = Object.values(KINDS).includes(payload?.kind) ? payload.kind : KINDS.consult;
  const data = {
    name: str(payload?.name, 120),
    phone: str(payload?.phone, 40),
    kind,
    subject: str(payload?.subject, 200),
    location: str(payload?.location, 160),
    area: str(payload?.area, 160),
    budget: str(payload?.budget, 120),
    services: list(payload?.services),
    message: str(payload?.message, 2000),
    attachments: list(payload?.attachments),
    language: payload?.language === "en" ? "en" : "fa",
    consent: Boolean(payload?.consent),
  };
  // The model requires a non-empty message; short forms send a summary.
  if (!data.message) data.message = [data.kind, data.subject, data.area].filter(Boolean).join(" — ");
  for (const key of ["subject", "location", "area", "budget"]) if (!data[key]) delete data[key];
  for (const key of ["services", "attachments"]) if (!data[key].length) delete data[key];
  return data;
}

/** Local preview fallback: store the record in localStorage. */
export async function saveLocal(payload) {
  const data = normalize(payload);
  const all = readLocal();
  const record = { _id: `local-${Date.now()}`, ...data, at: new Date().toISOString() };
  all.push(record);
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(all));
  } catch {
    /* private mode — record stays in memory */
  }
  return record._id;
}

function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function loadLocalRequests() {
  return readLocal();
}

/** The customer session is established before a hosted write. */
export async function saveRequest(payload) {
  const data = normalize(payload);
  if (!data.name || !data.phone || !data.consent) throw new Error("Incomplete consultation request.");
  if (!isJoorchinHosted()) return { id: await saveLocal(data), local: true };

  const record = await createEntity("consult_request", data);
  const id = record?._id || record?.id;
  if (!id) throw new Error("The request was rejected by the server.");
  return { id, local: false };
}

/** Short, human-friendly tracking code from a record id. */
export function trackingCode(id) {
  return String(id || "").replace(/[^a-z0-9]/gi, "").slice(-6).toUpperCase() || "—";
}
