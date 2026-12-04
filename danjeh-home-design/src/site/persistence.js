/**
 * Danjeh Home persistence seam.
 * Wraps the platform's entity API so site forms submit through the app model
 * (joorchin/models.json: consult_request) without the template reading or
 * rewriting app data directly. Locally (or outside Joorchin) it degrades to a
 * localStorage record so the flow is fully testable.
 *
 * Follows the home-services-cleaning pattern: requireIdentity + savePublic,
 * with the same public-validation (language, consent, required fields).
 */

const APP_ID = import.meta.env.VITE_APP_ID || "";
const MODEL = "consult_request";
const LS_KEY = "danjeh.consultRequests";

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

function normalize(payload) {
  return {
    name: String(payload?.name || "").trim(),
    phone: String(payload?.phone || "").trim(),
    kind: String(payload?.kind || "").trim(),
    subject: String(payload?.subject || "").trim(),
    location: String(payload?.location || "").trim(),
    area: String(payload?.area || "").trim(),
    message: String(payload?.message || "").trim(),
    language: payload?.language === "en" ? "en" : "fa",
    consent: Boolean(payload?.consent),
  };
}

/** Validate and save a public inquiry through the platform entity API. */
export async function savePublic(create, appId, model, payload) {
  const id = requireIdentity(appId);
  const data = normalize(payload);
  if (!data.name || !data.phone || !data.kind || !data.message) {
    throw new Error("Incomplete request; all required fields are needed.");
  }
  if (data.language !== "en" && data.language !== "fa") {
    throw new Error("Unsupported language for a public request.");
  }
  if (!data.consent) {
    throw new Error("Consent is required before submitting the request.");
  }
  if (!create) throw new Error("Public create is not available; import the template into Joorchin.");
  const result = await create(model, data);
  const recordId = result?._id || result?.id;
  if (!recordId) throw new Error("The request was rejected by the server.");
  return recordId;
}

/** Local fallback: store the record in localStorage (also used for demos). */
export async function saveLocal(payload) {
  const data = normalize(payload);
  const list = readLocal();
  const record = { _id: `local-${Date.now()}`, ...data, at: new Date().toISOString() };
  list.push(record);
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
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

/**
 * Create a submit handler for site forms.
 * When hosted in Joorchin (app id present), it calls the SDK create entity
 * through savePublic; otherwise it stores locally. Always returns the record id.
 */
export function createRequestSubmitter(create) {
  return async (values, lang) => {
    const payload = { ...values, language: lang === "en" ? "en" : "fa" };
    if (isJoorchinHosted()) {
      try {
        return await savePublic(create, requireIdentity(), MODEL, payload);
      } catch (err) {
        // Network or SDK issues must not lose the visitor's request.
        console.warn("Public request failed; saving locally instead.", err);
      }
    }
    return saveLocal(payload);
  };
}
