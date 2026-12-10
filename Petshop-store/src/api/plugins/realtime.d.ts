/**
 * @returns {Promise<import('../joorchin.js').ApiResult>}
 */
export function connectRealtime({ onMessage, onOpen, onClose }?: {
    onMessage?: unknown;
    onOpen?: unknown;
    onClose?: unknown;
}): Promise<import("../joorchin.js").ApiResult>;
export const APP_ID: any;
