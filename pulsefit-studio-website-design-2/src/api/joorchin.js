/**
 * LOCAL PREVIEW SHIM — NOT part of the Joorchin site.
 *
 * Mirrors the slice of the Joorchin visitor SDK (`createEntity`) that the site
 * uses. There is no Joorchin app identity in this sandbox, so records are kept
 * on this device only; the UI says so explicitly and never claims a server
 * write. A Joorchin checkout ships the real module at this path and the sync
 * script never copies this file over it.
 */
export const configured = Boolean(import.meta.env.VITE_APP_ID);

const STORAGE_KEY = "pulsefit.preview-records";

export async function createEntity(entity, data) {
  if (configured) {
    throw new Error("Preview shim cannot reach the Joorchin API — use the platform's @/api/joorchin module.");
  }
  await new Promise((resolve) => setTimeout(resolve, 900));
  let records = [];
  try {
    records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    records = [];
  }
  const record = { ...data, entity, id: `local-${Date.now()}`, createdAt: new Date().toISOString() };
  records.push(record);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    /* storage full or unavailable */
  }
  return record;
}
