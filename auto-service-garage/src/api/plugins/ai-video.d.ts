/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function listVideoModels(): Promise<import("../joorchin.js").ApiResult>;
/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function generateVideo({ prompt, model, duration, resolution }?: {
    prompt?: unknown;
    model?: unknown;
    duration?: unknown;
    resolution?: unknown;
}): Promise<import("../joorchin.js").ApiResult>;
/**
 * @param {string} jobId
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function getVideoJob(jobId: string): Promise<import("../joorchin.js").ApiResult>;
