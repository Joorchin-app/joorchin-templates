// Pure transport seam: explicit identity, no fake success or local fallback.
export function requireIdentity(appId) {
  if (!String(appId || "").trim()) throw new Error("App identity required");
}
export async function savePublic(create, appId, model, payload) {
  requireIdentity(appId);
  if (!["en", "fa"].includes(payload.language))
    throw new Error("Invalid language");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
    throw new Error("Invalid email");
  if (!payload.consent) throw new Error("Consent required");
  const result = await create(model, payload);
  if (!result || !(result._id || result.id))
    throw new Error("No persisted record returned");
  return result;
}
export async function loadWorkspace(list, appId, models) {
  requireIdentity(appId);
  const entries = await Promise.all(
    models.map(async (model) => {
      const rows = await list(model.name, { limit: 1000 });
      return [
        model.name,
        Array.from(rows).map((r) => ({ ...r, _id: r._id || r.id })),
      ];
    }),
  );
  return Object.fromEntries(entries);
}
export async function writeRecord(api, appId, model, id, payload) {
  requireIdentity(appId);
  const row = id
    ? await api.update(model, id, payload)
    : await api.create(model, payload);
  if (!(row?._id || row?.id)) throw new Error("No persisted record returned");
  return { ...row, _id: row._id || row.id };
}
