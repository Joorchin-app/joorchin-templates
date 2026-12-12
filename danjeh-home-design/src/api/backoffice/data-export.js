/** Data exports require a signed-in site manager with data:export for this site.
 * Files and download signatures stay on authenticated routes. */
import { backofficeRequest, backofficeDownload } from "./client.js";
const base = "/exports";
const one = (id) => `${base}/jobs/${encodeURIComponent(id)}`;
/** List the sources this site manager may read and export. */
export const listSources = () => backofficeRequest(`${base}/sources`);
export const previewExport = (definition) =>
  backofficeRequest(`${base}/preview`, { method: "POST", body: definition });
export const downloadExport = (definition) =>
  backofficeDownload(`${base}/download`, { method: "POST", body: definition });
export const createExportJob = (
  definition,
  idempotencyKey = crypto.randomUUID(),
) =>
  backofficeRequest(`${base}/jobs`, {
    method: "POST",
    body: { definition, idempotencyKey },
  });
export const listExportJobs = () => backofficeRequest(`${base}/jobs`);
export const getExportJob = (id) => backofficeRequest(one(id));
export const cancelExportJob = (id) =>
  backofficeRequest(one(id), { method: "DELETE" });
export const downloadExportJob = async (id) => {
  const signature = await backofficeRequest(`${one(id)}/download`);
  return backofficeDownload(`${one(id)}/download`, { query: signature });
};
export const listPresets = () => backofficeRequest(`${base}/presets`);
export const savePreset = (body, id) =>
  backofficeRequest(
    `${base}/presets${id ? `/${encodeURIComponent(id)}` : ""}`,
    { method: id ? "PUT" : "POST", body },
  );
export const deletePreset = (id) =>
  backofficeRequest(`${base}/presets/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
export const listSchedules = () => backofficeRequest(`${base}/schedules`);
export const saveSchedule = (body, id) =>
  backofficeRequest(
    `${base}/schedules${id ? `/${encodeURIComponent(id)}` : ""}`,
    { method: id ? "PUT" : "POST", body },
  );
export const deleteSchedule = (id) =>
  backofficeRequest(`${base}/schedules/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
