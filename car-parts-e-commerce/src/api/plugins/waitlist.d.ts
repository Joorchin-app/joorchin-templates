/** @returns {Promise<{requirePhoneVerification: boolean}>} */
export function getWaitlistConfig(): Promise<{
    requirePhoneVerification: boolean;
}>;
/**
 * Existing signed-in customers may join directly; public enrollment should use
 * requestWaitlist/verifyWaitlist without signing in.
 * @param {{name: string, phone: string, smsConsent: boolean, source?: string, website?: string}} input
 * @returns {Promise<{ok: boolean}>}
 */
export function joinWaitlist(input: {
    name: string;
    phone: string;
    smsConsent: boolean;
    source?: string;
    website?: string;
}): Promise<{
    ok: boolean;
}>;
/**
 * Capture a contact, or send an enrollment-only OTP. Never signs the visitor in.
 * Optional-mode apps save immediately unless verifyPhone is true.
 * @param {{name: string, phone: string, smsConsent: boolean, source?: string, website?: string, verifyPhone?: boolean}} input
 * @returns {Promise<{ok?: boolean, requestId?: string, resendAfter?: number, expiresIn?: number}>}
 */
export function requestWaitlist(input: {
    name: string;
    phone: string;
    smsConsent: boolean;
    source?: string;
    website?: string;
    verifyPhone?: boolean;
}): Promise<{
    ok?: boolean;
    requestId?: string;
    resendAfter?: number;
    expiresIn?: number;
}>;
/**
 * Verify and enroll without account creation, tokens, cookies or a login session.
 * @param {{requestId: string, code: string}} input
 * @returns {Promise<{ok: boolean}>}
 */
export function verifyWaitlist(input: {
    requestId: string;
    code: string;
}): Promise<{
    ok: boolean;
}>;
