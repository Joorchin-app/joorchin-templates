/**
 * True when passkeys can be offered here: WebAuthn exists and this is the
 * published site, not the Studio preview.
 * @returns {boolean}
 */
export function supportsPasskeys(): boolean;
/**
 * True when this device has a built-in unlock (fingerprint, face, screen lock).
 * Use it to decide whether to nudge enrollment; never to hide manual sign-in.
 * @returns {Promise<boolean>}
 */
export function hasDevicePasskeySupport(): Promise<boolean>;
/**
 * True while the current session is fresh enough to enroll or change passkeys.
 * Reads the token's issue time; the server stays authoritative.
 * @returns {boolean}
 */
export function hasRecentLogin(): boolean;
/**
 * Signs in with a passkey and stores the session exactly like OTP login.
 * @returns {Promise<{token?: string, refreshToken?: string}>}
 */
export function signInWithPasskey(): Promise<{
    token?: string;
    refreshToken?: string;
}>;
/**
 * Registers a passkey for the signed-in customer.
 * @param {string} [name]
 * @returns {Promise<PasskeyCredential>}
 */
export function enrollPasskey(name?: string): Promise<PasskeyCredential>;
/**
 * @returns {Promise<PasskeyCredential[]>}
 */
export function listPasskeys(): Promise<PasskeyCredential[]>;
/**
 * @param {string} credentialId
 * @param {string} name
 * @returns {Promise<PasskeyCredential>}
 */
export function renamePasskey(credentialId: string, name: string): Promise<PasskeyCredential>;
/**
 * @param {string} credentialId
 * @returns {Promise<{success: boolean}>}
 */
export function revokePasskey(credentialId: string): Promise<{
    success: boolean;
}>;
/**
 * Revokes every passkey of the signed-in customer.
 * @returns {Promise<{success: boolean, revoked: number}>}
 */
export function revokeAllPasskeys(): Promise<{
    success: boolean;
    revoked: number;
}>;
/**
 * @typedef {Object} PasskeyCredential
 * @property {string} id
 * @property {string} name
 * @property {string} createdAt
 * @property {string} [lastUsedAt]
 * @property {'singleDevice'|'multiDevice'} deviceType
 * @property {boolean} backedUp
 * @property {string[]} transports
 */
/**
 * Failure of a passkey ceremony, classified so the UI can stay quiet on cancel.
 * `code` is one of: cancelled, unsupported, already-registered, recent-login,
 * unavailable, failed.
 */
export class PasskeyError extends Error {
    /**
     * @param {string} code
     * @param {string} message
     */
    constructor(code: string, message: string);
    code: string;
}
export type PasskeyCredential = {
    id: string;
    name: string;
    createdAt: string;
    lastUsedAt?: string;
    deviceType: "singleDevice" | "multiDevice";
    backedUp: boolean;
    transports: string[];
};
