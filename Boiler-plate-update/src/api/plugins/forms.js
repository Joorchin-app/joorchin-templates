/**
 * forms plugin client — import from '@/api/plugins/forms'.
 * Thin wrappers over the Joorchin plugin-data SDK (shared multi-tenant collections,
 * provisioned on install). Never hardcode /api/v1/apps URLs — the SDK injects the app id.
 */
import {
  listPluginRecords,
  getPluginRecord,
  createPluginRecord,
  updatePluginRecord,
  deletePluginRecord,
} from '@/api/joorchin';

const PLUGIN_ID = 'forms';

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').FormsSubmissionRow>>}
 */
export async function listSubmissions(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'submission', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').FormsSubmissionRow>}
 */
export async function getSubmission(id) {
  return getPluginRecord(PLUGIN_ID, 'submission', id);
}

/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsSubmissionRow>}
 */
export async function createSubmission(data) {
  return createPluginRecord(PLUGIN_ID, 'submission', data);
}

/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsSubmissionRow>}
 */
export async function updateSubmission(id, data) {
  return updatePluginRecord(PLUGIN_ID, 'submission', id, data);
}

/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export async function deleteSubmission(id) {
  return deletePluginRecord(PLUGIN_ID, 'submission', id);
}

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').FormsMessageRow>>}
 */
export async function listMessages(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'message', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').FormsMessageRow>}
 */
export async function getMessage(id) {
  return getPluginRecord(PLUGIN_ID, 'message', id);
}

/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsMessageRow>}
 */
export async function createMessage(data) {
  return createPluginRecord(PLUGIN_ID, 'message', data);
}

/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsMessageRow>}
 */
export async function updateMessage(id, data) {
  return updatePluginRecord(PLUGIN_ID, 'message', id, data);
}

/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export async function deleteMessage(id) {
  return deletePluginRecord(PLUGIN_ID, 'message', id);
}

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').FormsFormRow>>}
 */
export async function listForms(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'form', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').FormsFormRow>}
 */
export async function getForm(id) {
  return getPluginRecord(PLUGIN_ID, 'form', id);
}

/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsFormRow>}
 */
export async function createForm(data) {
  return createPluginRecord(PLUGIN_ID, 'form', data);
}

/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsFormRow>}
 */
export async function updateForm(id, data) {
  return updatePluginRecord(PLUGIN_ID, 'form', id, data);
}

/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export async function deleteForm(id) {
  return deletePluginRecord(PLUGIN_ID, 'form', id);
}


import { APP_ID, getPluginAction, joorchinFetch, parseJoorchinResponse } from '@/api/joorchin';

function siteUserHeadersOnly() {
  try {
    const token = typeof localStorage !== 'undefined'
      ? localStorage.getItem(`joorchin_user_token:${import.meta.env?.VITE_APP_ID}`)
      : null;
    if (!token) return {};
    const part = token.split('.')[1];
    if (!part) return {};
    const payload = JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=')));
    const appId = String(APP_ID || '').trim();
    return appId && payload?.appId === appId ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

/**
 * Submit a contact message with the current site session when available (never
 * a Studio preview token). This is intentionally separate from createMessage():
 * public callers may submit, but only managers may access the generic message
 * inbox or mutate its read/replied lifecycle.
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * @example
 * await submitContactMessage({ name: 'سارا', phone: '09121234567', message: 'سلام' });
 */
export async function submitContactMessage(data) {
  return postForm('messages', data);
}

/**
 * Submit a form by key with the current site session when available (never a
 * Studio preview token). `contact` is the built-in inbox form; other keys load
 * the stored field spec. Do not POST generic plugin-data submissions from a
 * published page — that path is no longer anonymous.
 * @param {string} formKey
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function submitForm(formKey, data) {
  return postForm(`${encodeURIComponent(formKey)}/submissions`, data);
}

/**
 * @param {string} action
 * @param {Record<string,unknown>} data
 */
async function postForm(action, data) {
  const appId = String(APP_ID || '').trim();
  if (!appId) throw new Error('[joorchin] VITE_APP_ID is not set');
  const path = action.split('/').filter(Boolean).map(encodeURIComponent).join('/');
  const url = `/api/v1/apps/${encodeURIComponent(appId)}/plugins/forms/${path}`;
  return parseJoorchinResponse(
    await joorchinFetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...siteUserHeadersOnly() },
      body: JSON.stringify(data),
    }),
  );
}

/**
 * @param {string} formKey
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export async function getFormSchema(formKey) {
  return getPluginAction('forms', `schemas/${encodeURIComponent(formKey)}`);
}
