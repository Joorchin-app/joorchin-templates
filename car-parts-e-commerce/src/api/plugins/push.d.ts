/**
 * Coarse platform for analytics and install guidance.
 * @param {PushNavigatorLike} [nav]
 * @returns {PushPlatform}
 */
export function detectPlatform(nav?: PushNavigatorLike): PushPlatform;
/**
 * Preview iframes, dev servers and `/app/<id>` preview paths never get push.
 * @param {Window} win
 * @param {boolean} [development]
 * @returns {boolean}
 */
export function isPreviewContext(win: Window, development?: boolean): boolean;
/**
 * True when the site runs as an installed app.
 * @param {Window} win
 * @returns {boolean}
 */
export function isStandalone(win: Window): boolean;
/**
 * The single state machine every platform shares.
 *
 *   unsupported → needs-install → default → denied | subscribed
 *
 * @param {PushStateInput} env
 * @returns {PushState}
 */
export function resolvePushState(env: PushStateInput): PushState;
/**
 * VAPID keys are base64url; PushManager wants bytes.
 * @param {string} value
 * @returns {Uint8Array}
 */
export function urlBase64ToUint8Array(value: string): Uint8Array;
/**
 * Stable anonymous id for this browser profile (merged into the user on login server-side).
 * @returns {string}
 */
export function getDeviceId(): string;
/**
 * IANA timezone of this browser.
 * @returns {string}
 */
export function getTimeZone(): string;
/**
 * Public config, cached per page load.
 * @returns {Promise<PushConfig>}
 */
export function getPushConfig(): Promise<PushConfig>;
/**
 * True when this browser could ever receive push (never in preview).
 * @returns {boolean}
 */
export function isSupported(): boolean;
/**
 * Current state for the UI.
 * @returns {Promise<PushStatus>}
 */
export function getStatus(): Promise<PushStatus>;
/**
 * Ask the browser for permission. MUST be called from a user gesture.
 * @returns {Promise<PushPermission>}
 */
export function requestPermission(): Promise<PushPermission>;
/**
 * Subscribe this device. Prompts for permission when still `default`, so call
 * it from a click handler.
 * @param {{topics?: string[]}} [options]
 * @returns {Promise<{id: string, state: string}>}
 */
export function subscribe({ topics }?: {
    topics?: string[];
}): Promise<{
    id: string;
    state: string;
}>;
/**
 * Stop push on this device and delete the server row.
 * @returns {Promise<void>}
 */
export function unsubscribe(): Promise<void>;
/**
 * Call once per app open: refreshes `lastSeenAt` + timezone and heals a
 * rotated endpoint. Silent: never prompts, never throws.
 * @returns {Promise<void>}
 */
export function refreshSubscription(): Promise<void>;
/**
 * Per-topic opt-outs, quiet hours and timezone for this device.
 * @returns {Promise<PushPreferences>}
 */
export function getPreferences(): Promise<PushPreferences>;
/**
 * Update preferences; only the given keys change.
 * @param {Partial<PushPreferences>} patch
 * @returns {Promise<PushPreferences>}
 */
export function setPreferences(patch: Partial<PushPreferences>): Promise<PushPreferences>;
/**
 * Personal reminder, e.g. 07:00 on weekdays. The server schedules in `tz`
 * (never server time), so DST and Asia/Tehran (+03:30) are handled there.
 * @param {PushReminderInput} reminder
 * @returns {Promise<PushReminder>}
 */
export function scheduleReminder(reminder: PushReminderInput): Promise<PushReminder>;
/**
 * This device's reminders.
 * @returns {Promise<{data: PushReminder[]}>}
 */
export function listReminders(): Promise<{
    data: PushReminder[];
}>;
/**
 * Delete one reminder.
 * @param {string} id
 * @returns {Promise<unknown>}
 */
export function cancelReminder(id: string): Promise<unknown>;
/**
 * Report that a delivered notification was clicked or dismissed. The service
 * worker does this on its own; this is for in-app surfaces that render the
 * same notification (toast) and want it counted once.
 * @param {string} deliveryId
 * @param {'clicked' | 'dismissed'} event
 * @returns {Promise<unknown>}
 */
export function reportEngagement(deliveryId: string, event: "clicked" | "dismissed"): Promise<unknown>;
/**
 * Notification clicks and foreground pushes arrive as service-worker messages.
 * `initPush()` (called once from the platform entry) installs the default
 * click handler, so a page only needs this for custom in-app toasts.
 * @param {(message: PushMessage) => void} handler
 * @returns {() => void} disposer
 */
export function onPushMessage(handler: (message: PushMessage) => void): () => void;
/**
 * Platform entry hook-up, called once from `main.jsx` in production builds:
 * notification clicks navigate in place through the History API (react-router
 * follows) and an existing subscription is refreshed. Silent and idempotent.
 * @returns {void}
 */
export function initPush(): void;
/**
 * React state machine for permission UI. `subscribe` must be wired to a click.
 * @param {UsePushNotificationsOptions} [options]
 * @returns {UsePushNotifications}
 */
export function usePushNotifications({ topics, onMessage }?: UsePushNotificationsOptions): UsePushNotifications;
/**
 * Platforms whose browsers hide push APIs until the site is installed to the
 * Home Screen. Data, not scattered `isIOS` branches: add a row, not a branch.
 * @type {ReadonlyArray<{id: string, matches: (env: {userAgent: string, platform: string, maxTouchPoints: number}) => boolean}>}
 */
export const INSTALL_GATED_PLATFORMS: ReadonlyArray<{
    id: string;
    matches: (env: {
        userAgent: string;
        platform: string;
        maxTouchPoints: number;
    }) => boolean;
}>;
export namespace push {
    export { getPushConfig as getConfig };
    export { isSupported };
    export { getStatus };
    export { requestPermission };
    export { subscribe };
    export { unsubscribe };
    export { refreshSubscription };
    export { getPreferences };
    export { setPreferences };
    export { scheduleReminder };
    export { listReminders };
    export { cancelReminder };
    export { reportEngagement };
    export { onPushMessage as onMessage };
    export { initPush as init };
}
export type PushState = "unsupported" | "needs-install" | "default" | "denied" | "subscribed";
export type PushPermission = "default" | "granted" | "denied";
export type PushPlatform = "android" | "ios" | "desktop" | "other";
export type PushNavigatorLike = {
    userAgent?: string;
    platform?: string;
    maxTouchPoints?: number;
};
export type PushQuietHours = {
    enabled: boolean;
    start: string;
    end: string;
};
export type PushConfig = {
    enabled: boolean;
    publicKey?: string;
    quietHoursDefault: PushQuietHours;
    topics: string[];
};
export type PushPreferences = {
    topics: Record<string, boolean>;
    quietHours: PushQuietHours;
    tz: string;
};
export type PushForegroundPayload = {
    title: string;
    body?: string;
    url?: string;
    tag?: string;
    topic?: string;
};
export type PushMessage = {
    type: "click" | "foreground";
    url?: string;
    payload?: PushForegroundPayload;
};
export type PushStatus = {
    state: PushState;
    permission: string;
    subscribed: boolean;
};
export type PushReminder = {
    id: string;
    title: string;
    body?: string;
    url?: string;
    time?: string;
    days?: number[];
    tz: string;
    active: boolean;
    nextRunAt?: string;
};
export type PushReminderInput = {
    title: string;
    body?: string;
    url?: string;
    time: string;
    days?: number[];
    tz?: string;
};
export type PushStateInput = {
    preview: boolean;
    serverEnabled: boolean;
    hasServiceWorker: boolean;
    hasPushManager: boolean;
    hasNotification: boolean;
    standalone: boolean;
    permission: PushPermission;
    subscribed: boolean;
    nav: PushNavigatorLike;
};
export type UsePushNotificationsOptions = {
    topics?: string[];
    onMessage?: (message: PushMessage) => void;
};
export type UsePushNotifications = {
    state: PushState;
    permission: string;
    supported: boolean;
    loading: boolean;
    error: string | null;
    subscribe: () => Promise<void>;
    unsubscribe: () => Promise<void>;
    refresh: () => Promise<PushStatus>;
};
/**
 * @typedef {'unsupported' | 'needs-install' | 'default' | 'denied' | 'subscribed'} PushState
 * @typedef {'default' | 'granted' | 'denied'} PushPermission
 * @typedef {'android' | 'ios' | 'desktop' | 'other'} PushPlatform
 * @typedef {{userAgent?: string, platform?: string, maxTouchPoints?: number}} PushNavigatorLike
 * @typedef {{enabled: boolean, start: string, end: string}} PushQuietHours
 * @typedef {{enabled: boolean, publicKey?: string, quietHoursDefault: PushQuietHours, topics: string[]}} PushConfig
 * @typedef {{topics: Record<string, boolean>, quietHours: PushQuietHours, tz: string}} PushPreferences
 * @typedef {{title: string, body?: string, url?: string, tag?: string, topic?: string}} PushForegroundPayload
 * @typedef {{type: 'click' | 'foreground', url?: string, payload?: PushForegroundPayload}} PushMessage
 * @typedef {{state: PushState, permission: string, subscribed: boolean}} PushStatus
 * @typedef {{id: string, title: string, body?: string, url?: string, time?: string, days?: number[], tz: string, active: boolean, nextRunAt?: string}} PushReminder
 * @typedef {{title: string, body?: string, url?: string, time: string, days?: number[], tz?: string}} PushReminderInput
 * @typedef {{preview: boolean, serverEnabled: boolean, hasServiceWorker: boolean, hasPushManager: boolean, hasNotification: boolean, standalone: boolean, permission: PushPermission, subscribed: boolean, nav: PushNavigatorLike}} PushStateInput
 * @typedef {{topics?: string[], onMessage?: (message: PushMessage) => void}} UsePushNotificationsOptions
 * @typedef {{state: PushState, permission: string, supported: boolean, loading: boolean, error: string | null, subscribe: () => Promise<void>, unsubscribe: () => Promise<void>, refresh: () => Promise<PushStatus>}} UsePushNotifications
 */
/** @type {string} */
export const APP_ID: string;
