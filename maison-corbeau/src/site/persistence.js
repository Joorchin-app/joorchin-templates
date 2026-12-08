/**
 * Pure persistence seam for the one public write in this template: the
 * newsletter sign-up. It never fakes success: an unconfigured app, an invalid
 * payload or a transport failure always rejects, and a resolved value always
 * carries a server-assigned id.
 */
import { EMAIL_RE } from "./shared.js";

export function requireIdentity(appId) {
  if (!String(appId || "").trim()) throw new Error("App identity required");
}

export async function subscribe(create, appId, payload) {
  requireIdentity(appId);
  if (!["en", "fa"].includes(payload?.language))
    throw new Error("Invalid language");
  if (!EMAIL_RE.test(String(payload?.email || "").trim()))
    throw new Error("Invalid email");
  if (payload?.consent !== true) throw new Error("Consent required");
  const result = await create("newsletter", {
    email: String(payload.email).trim().toLowerCase(),
    consent: true,
    language: payload.language,
    source: String(payload.source || "footer").slice(0, 40),
  });
  if (!result || !(result._id || result.id))
    throw new Error("No persisted record returned");
  return result;
}
