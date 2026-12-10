/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').FormsSubmissionRow>>}
 */
export function listSubmissions(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").FormsSubmissionRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').FormsSubmissionRow>}
 */
export function getSubmission(id: string): Promise<import("../plugin-models.js").FormsSubmissionRow>;
/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsSubmissionRow>}
 */
export function createSubmission(data: Record<string, unknown>): Promise<import("../plugin-models.js").FormsSubmissionRow>;
/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsSubmissionRow>}
 */
export function updateSubmission(id: string, data: Record<string, unknown>): Promise<import("../plugin-models.js").FormsSubmissionRow>;
/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export function deleteSubmission(id: string): Promise<Record<string, unknown>>;
/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').FormsMessageRow>>}
 */
export function listMessages(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").FormsMessageRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').FormsMessageRow>}
 */
export function getMessage(id: string): Promise<import("../plugin-models.js").FormsMessageRow>;
/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsMessageRow>}
 */
export function createMessage(data: Record<string, unknown>): Promise<import("../plugin-models.js").FormsMessageRow>;
/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsMessageRow>}
 */
export function updateMessage(id: string, data: Record<string, unknown>): Promise<import("../plugin-models.js").FormsMessageRow>;
/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export function deleteMessage(id: string): Promise<Record<string, unknown>>;
/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').FormsFormRow>>}
 */
export function listForms(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").FormsFormRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').FormsFormRow>}
 */
export function getForm(id: string): Promise<import("../plugin-models.js").FormsFormRow>;
/**
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsFormRow>}
 */
export function createForm(data: Record<string, unknown>): Promise<import("../plugin-models.js").FormsFormRow>;
/**
 * @param {string} id
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../plugin-models.js').FormsFormRow>}
 */
export function updateForm(id: string, data: Record<string, unknown>): Promise<import("../plugin-models.js").FormsFormRow>;
/**
 * @param {string} id
 * @returns {Promise<Record<string,unknown>>}
 */
export function deleteForm(id: string): Promise<Record<string, unknown>>;
/**
 * Submit a contact message with the current site session when available. This is intentionally separate from
 * createMessage(): public callers may submit, but only managers may access the
 * generic message inbox or mutate its read/replied lifecycle.
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 * @example
 * await submitContactMessage({ name: 'سارا', phone: '09121234567', message: 'سلام' });
 */
export function submitContactMessage(data: Record<string, unknown>): Promise<import("../joorchin.js").ApiResult>;
/**
 * Submit a form by key with the current site session when available. `contact` is the built-in inbox form;
 * other keys load the stored field spec. Do not POST generic plugin-data
 * submissions from a published page — that path is no longer anonymous.
 * @param {string} formKey
 * @param {Record<string,unknown>} data
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function submitForm(formKey: string, data: Record<string, unknown>): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} formKey
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getFormSchema(formKey: string): Promise<import("../joorchin.js").ApiResult>;
