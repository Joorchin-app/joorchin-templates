/**
 * Web Push client for generated sites — notifications, reminders, preferences.
 * Import from '@/api/plugins/push'. Never register a service worker or call
 * `Notification.requestPermission()` yourself: the platform service worker
 * (`/push-sw.js`, imported by the PWA worker) owns `push` and
 * `notificationclick`, and the components in `@/components/push/*` own the UI.
 *
 * Rules the platform enforces:
 *  - Ask for permission only from a user gesture (a click handler), never on
 *    mount. `subscribe()` is the only call that prompts.
 *  - Push is a published-app feature. In Studio preview iframes every call
 *    reports `unsupported` and nothing is subscribed.
 *  - The VAPID *public* key comes from the server; no private key exists here.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { joorchinFetch as fetch } from '../joorchin.js';
import { getAuthHeaders, resolveAppId } from '../auth.js';
import { joorchinResponseError, requireAppId } from '@/api/joorchin';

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
const APP_ID = resolveAppId();
function pushBase() {
  return `/api/v1/apps/${encodeURIComponent(requireAppId())}/plugins/push`;
}
const DEVICE_KEY = 'joorchin-push-device';
const SUB_KEY = 'joorchin-push-subscription';
const SW_CONFIG_CACHE = 'joorchin-push-config';
const SW_CONFIG_URL = '/__joorchin-push-config';
const SW_READY_TIMEOUT_MS = 6000;

/**
 * Platforms whose browsers hide push APIs until the site is installed to the
 * Home Screen. Data, not scattered `isIOS` branches: add a row, not a branch.
 * @type {ReadonlyArray<{id: string, matches: (env: {userAgent: string, platform: string, maxTouchPoints: number}) => boolean}>}
 */
export const INSTALL_GATED_PLATFORMS = [
  {
    id: 'ios',
    matches: ({ userAgent, platform, maxTouchPoints }) =>
      /iPad|iPhone|iPod/.test(userAgent) ||
      (platform === 'MacIntel' && maxTouchPoints > 1),
  },
];

/**
 * Coarse platform for analytics and install guidance.
 * @param {PushNavigatorLike} [nav]
 * @returns {PushPlatform}
 */
export function detectPlatform(nav = {}) {
  const env = {
    userAgent: nav.userAgent ?? '',
    platform: nav.platform ?? '',
    maxTouchPoints: nav.maxTouchPoints ?? 0,
  };
  if (INSTALL_GATED_PLATFORMS.some((rule) => rule.id === 'ios' && rule.matches(env))) {
    return 'ios';
  }
  if (/Android/i.test(env.userAgent)) return 'android';
  if (env.userAgent) return 'desktop';
  return 'other';
}

/**
 * Preview iframes, dev servers and `/app/<id>` preview paths never get push.
 * @param {Window} win
 * @param {boolean} [development]
 * @returns {boolean}
 */
export function isPreviewContext(win, development = false) {
  try {
    return (
      development ||
      win.self !== win.top ||
      /^\/app\/[a-f\d]{24}(?:\/|$)/i.test(win.location.pathname)
    );
  } catch {
    // Cross-origin parent access throws: that is an embedded frame.
    return true;
  }
}

/**
 * True when the site runs as an installed app.
 * @param {Window} win
 * @returns {boolean}
 */
export function isStandalone(win) {
  try {
    return (
      win.matchMedia('(display-mode: standalone)').matches ||
      win.navigator.standalone === true
    );
  } catch {
    return false;
  }
}

/**
 * The single state machine every platform shares.
 *
 *   unsupported → needs-install → default → denied | subscribed
 *
 * @param {PushStateInput} env
 * @returns {PushState}
 */
export function resolvePushState(env) {
  if (env.preview || !env.serverEnabled) return 'unsupported';
  const apisPresent =
    env.hasServiceWorker && env.hasPushManager && env.hasNotification;
  if (!apisPresent) {
    const gated = INSTALL_GATED_PLATFORMS.some((rule) =>
      rule.matches({
        userAgent: env.nav.userAgent ?? '',
        platform: env.nav.platform ?? '',
        maxTouchPoints: env.nav.maxTouchPoints ?? 0,
      }),
    );
    return gated && !env.standalone ? 'needs-install' : 'unsupported';
  }
  if (env.permission === 'denied') return 'denied';
  if (env.permission === 'granted' && env.subscribed) return 'subscribed';
  return 'default';
}

/**
 * VAPID keys are base64url; PushManager wants bytes.
 * @param {string} value
 * @returns {Uint8Array}
 */
export function urlBase64ToUint8Array(value) {
  const padding = '='.repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

/**
 * Stable anonymous id for this browser profile (merged into the user on login server-side).
 * @returns {string}
 */
export function getDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id || id.length < 8) {
      id = `dev_${crypto.randomUUID()}`;
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return `dev_${crypto.randomUUID()}`;
  }
}

/**
 * IANA timezone of this browser.
 * @returns {string}
 */
export function getTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

async function parse(response) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw joorchinResponseError(response.status, text);
  }
  if (response.status === 204) return null;
  return response.json();
}

function jsonRequest(method, body) {
  return {
    method,
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: JSON.stringify(body),
  };
}

let configPromise = null;

/**
 * Public config, cached per page load.
 * @returns {Promise<PushConfig>}
 */
export function getPushConfig() {
  if (!configPromise) {
    configPromise = fetch(`${pushBase()}/config`, { headers: getAuthHeaders() })
      .then(parse)
      .catch(() => {
        configPromise = null;
        return {
          enabled: false,
          quietHoursDefault: { enabled: false, start: '22:00', end: '08:00' },
          topics: [],
        };
      });
  }
  return configPromise;
}

function browserSupportsPush(win = window) {
  return (
    'serviceWorker' in win.navigator &&
    'PushManager' in win &&
    'Notification' in win
  );
}

/**
 * True when this browser could ever receive push (never in preview).
 * @returns {boolean}
 */
export function isSupported() {
  return browserSupportsPush() && !isPreviewContext(window, import.meta.env.DEV);
}

async function getRegistration() {
  const timeout = new Promise((_, reject) =>
    setTimeout(
      () => reject(new Error('service-worker-unavailable')),
      SW_READY_TIMEOUT_MS,
    ),
  );
  return Promise.race([navigator.serviceWorker.ready, timeout]);
}

async function currentSubscription() {
  if (!isSupported()) return null;
  try {
    if (typeof navigator.serviceWorker.getRegistration === 'function') {
      const existingReg = await navigator.serviceWorker.getRegistration();
      if (!existingReg) return null;
    }
    const registration = await getRegistration();
    return await registration.pushManager.getSubscription();
  } catch {
    return null;
  }
}

/**
 * Current state for the UI.
 * @returns {Promise<PushStatus>}
 */
export async function getStatus() {
  const preview = isPreviewContext(window, import.meta.env.DEV);
  const config = preview ? { enabled: false } : await getPushConfig();
  const hasApis = browserSupportsPush();
  const subscription = hasApis && !preview ? await currentSubscription() : null;
  const permission = hasApis ? Notification.permission : 'default';
  const state = resolvePushState({
    preview,
    serverEnabled: Boolean(config.enabled),
    hasServiceWorker: 'serviceWorker' in navigator,
    hasPushManager: 'PushManager' in window,
    hasNotification: 'Notification' in window,
    standalone: isStandalone(window),
    permission,
    subscribed: Boolean(subscription),
    nav: navigator,
  });
  return { state, permission, subscribed: state === 'subscribed' };
}

/**
 * Ask the browser for permission. MUST be called from a user gesture.
 * @returns {Promise<PushPermission>}
 */
export async function requestPermission() {
  if (!isSupported()) return 'default';
  if (Notification.permission !== 'default') return Notification.permission;
  return Notification.requestPermission();
}

async function publishSwConfig(config) {
  // The service worker has no env and no auth: hand it what it needs to
  // beacon clicks and re-subscribe after `pushsubscriptionchange`.
  try {
    const cache = await caches.open(SW_CONFIG_CACHE);
    await cache.put(
      SW_CONFIG_URL,
      new Response(
        JSON.stringify({
          appId: APP_ID,
          apiBase: pushBase(),
          deviceId: getDeviceId(),
          platform: detectPlatform(navigator),
          publicKey: config.publicKey,
        }),
        { headers: { 'Content-Type': 'application/json' } },
      ),
    );
  } catch {
    /* Cache API unavailable: beacons and silent re-subscribe degrade only. */
  }
}

/**
 * Subscribe this device. Prompts for permission when still `default`, so call
 * it from a click handler.
 * @param {{topics?: string[]}} [options]
 * @returns {Promise<{id: string, state: string}>}
 */
export async function subscribe({ topics } = {}) {
  if (!isSupported()) throw new Error('push-unsupported');
  const config = await getPushConfig();
  if (!config.enabled || !config.publicKey) throw new Error('push-disabled');
  const permission = await requestPermission();
  if (permission !== 'granted') throw new Error(`push-permission-${permission}`);

  const registration = await getRegistration();
  const applicationServerKey = urlBase64ToUint8Array(config.publicKey);
  let existing = await registration.pushManager.getSubscription();
  if (
    existing &&
    existing.options?.applicationServerKey &&
    Array.from(new Uint8Array(existing.options.applicationServerKey)).join() !==
      Array.from(applicationServerKey).join()
  ) {
    await existing.unsubscribe().catch(() => {});
    existing = null;
  }
  const subscription =
    existing ??
    (await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey,
    }));
  const json = subscription.toJSON();
  const saved = await parse(
    await fetch(
      `${pushBase()}/subscriptions`,
      jsonRequest('POST', {
        deviceId: getDeviceId(),
        endpoint: subscription.endpoint,
        keys: { p256dh: json.keys?.p256dh, auth: json.keys?.auth },
        tz: getTimeZone(),
        platform: detectPlatform(navigator),
        userAgent: navigator.userAgent.slice(0, 512),
        ...(topics ? { topics } : {}),
      }),
    ),
  );
  try {
    localStorage.setItem(SUB_KEY, saved.id);
  } catch {
    /* private mode */
  }
  await publishSwConfig(config);
  return { id: saved.id, state: 'subscribed' };
}

/**
 * Stop push on this device and delete the server row.
 * @returns {Promise<void>}
 */
export async function unsubscribe() {
  const subscription = await currentSubscription();
  let id = null;
  try {
    id = localStorage.getItem(SUB_KEY);
  } catch {
    /* private mode */
  }
  if (id) {
    await parse(
      await fetch(
        `${pushBase()}/subscriptions/${encodeURIComponent(id)}?deviceId=${encodeURIComponent(getDeviceId())}`,
        {
          method: 'DELETE',
          headers: getAuthHeaders(),
        },
      ),
    ).catch((err) => {
      console.warn('Failed to remove push subscription on server', err);
    });
  }
  if (subscription) await subscription.unsubscribe().catch(() => {});
  try {
    localStorage.removeItem(SUB_KEY);
  } catch {
    /* private mode */
  }
}

/**
 * Call once per app open: refreshes `lastSeenAt` + timezone and heals a
 * rotated endpoint. Silent: never prompts, never throws.
 * @returns {Promise<void>}
 */
export async function refreshSubscription() {
  try {
    if (!isSupported() || Notification.permission !== 'granted') return;
    const subscription = await currentSubscription();
    if (!subscription) return;
    const json = subscription.toJSON();
    await fetch(
      `${pushBase()}/subscriptions`,
      jsonRequest('POST', {
        deviceId: getDeviceId(),
        endpoint: subscription.endpoint,
        keys: { p256dh: json.keys?.p256dh, auth: json.keys?.auth },
        tz: getTimeZone(),
        platform: detectPlatform(navigator),
      }),
    );
    await publishSwConfig(await getPushConfig());
  } catch {
    /* best effort */
  }
}

/**
 * Per-topic opt-outs, quiet hours and timezone for this device.
 * @returns {Promise<PushPreferences>}
 */
export async function getPreferences() {
  return parse(
    await fetch(
      `${pushBase()}/preferences?deviceId=${encodeURIComponent(getDeviceId())}`,
      { headers: getAuthHeaders() },
    ),
  );
}

/**
 * Update preferences; only the given keys change.
 * @param {Partial<PushPreferences>} patch
 * @returns {Promise<PushPreferences>}
 */
export async function setPreferences(patch) {
  return parse(
    await fetch(
      `${pushBase()}/preferences`,
      jsonRequest('PUT', { ...patch, deviceId: getDeviceId() }),
    ),
  );
}

/**
 * Personal reminder, e.g. 07:00 on weekdays. The server schedules in `tz`
 * (never server time), so DST and Asia/Tehran (+03:30) are handled there.
 * @param {PushReminderInput} reminder
 * @returns {Promise<PushReminder>}
 */
export async function scheduleReminder(reminder) {
  return parse(
    await fetch(
      `${pushBase()}/reminders`,
      jsonRequest('POST', {
        body: '',
        ...reminder,
        tz: reminder.tz ?? getTimeZone(),
        deviceId: getDeviceId(),
      }),
    ),
  );
}

/**
 * This device's reminders.
 * @returns {Promise<{data: PushReminder[]}>}
 */
export async function listReminders() {
  return parse(
    await fetch(
      `${pushBase()}/reminders?deviceId=${encodeURIComponent(getDeviceId())}`,
      { headers: getAuthHeaders() },
    ),
  );
}

/**
 * Delete one reminder.
 * @param {string} id
 * @returns {Promise<unknown>}
 */
export async function cancelReminder(id) {
  return parse(
    await fetch(
      `${pushBase()}/reminders/${encodeURIComponent(id)}?deviceId=${encodeURIComponent(getDeviceId())}`,
      { method: 'DELETE', headers: getAuthHeaders() },
    ),
  );
}

/**
 * Report that a delivered notification was clicked or dismissed. The service
 * worker does this on its own; this is for in-app surfaces that render the
 * same notification (toast) and want it counted once.
 * @param {string} deliveryId
 * @param {'clicked' | 'dismissed'} event
 * @returns {Promise<unknown>}
 */
export async function reportEngagement(deliveryId, event) {
  return parse(
    await fetch(`${pushBase()}/beacon`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify({ deliveryId, event }),
    }),
  );
}

/**
 * Notification clicks and foreground pushes arrive as service-worker messages.
 * `initPush()` (called once from the platform entry) installs the default
 * click handler, so a page only needs this for custom in-app toasts.
 * @param {(message: PushMessage) => void} handler
 * @returns {() => void} disposer
 */
export function onPushMessage(handler) {
  if (!('serviceWorker' in navigator)) return () => {};
  const listener = (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'joorchin-push-click') {
      handler({ type: 'click', url: data.url });
    } else if (data.type === 'joorchin-push-foreground') {
      handler({ type: 'foreground', payload: data.payload });
    }
  };
  navigator.serviceWorker.addEventListener('message', listener);
  return () => navigator.serviceWorker.removeEventListener('message', listener);
}

function navigateInPlace(url) {
  try {
    const target = new URL(url, window.location.origin);
    if (target.origin !== window.location.origin) return;
    window.history.pushState({}, '', target.pathname + target.search + target.hash);
    window.dispatchEvent(new PopStateEvent('popstate'));
  } catch {
    /* malformed deep link: stay put */
  }
}

let initialized = false;
/**
 * Platform entry hook-up, called once from `main.jsx` in production builds:
 * notification clicks navigate in place through the History API (react-router
 * follows) and an existing subscription is refreshed. Silent and idempotent.
 * @returns {void}
 */
export function initPush() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  onPushMessage((message) => {
    if (message.type === 'click' && message.url) navigateInPlace(message.url);
  });
  void refreshSubscription();
}

/**
 * React state machine for permission UI. `subscribe` must be wired to a click.
 * @param {UsePushNotificationsOptions} [options]
 * @returns {UsePushNotifications}
 */
export function usePushNotifications({ topics, onMessage } = {}) {
  const [status, setStatus] = useState({ state: 'unsupported', permission: 'default' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const topicsKey = JSON.stringify(topics ?? null);

  const refresh = useCallback(async () => {
    const next = await getStatus();
    setStatus({ state: next.state, permission: next.permission });
    return next;
  }, []);

  useEffect(() => {
    let alive = true;
    void refresh()
      .then((next) => {
        if (alive && next.state === 'subscribed') void refreshSubscription();
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [refresh]);

  useEffect(
    () =>
      onPushMessage((message) => {
        if (onMessage) onMessage(message);
      }),
    [onMessage],
  );

  const doSubscribe = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      await subscribe({ topics: topicsKey === 'null' ? undefined : JSON.parse(topicsKey) });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'push-failed');
    } finally {
      await refresh();
      setLoading(false);
    }
  }, [refresh, topicsKey]);

  const doUnsubscribe = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      await unsubscribe();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'push-failed');
    } finally {
      await refresh();
      setLoading(false);
    }
  }, [refresh]);

  return useMemo(
    () => ({
      state: status.state,
      permission: status.permission,
      supported: status.state !== 'unsupported',
      loading,
      error,
      subscribe: doSubscribe,
      unsubscribe: doUnsubscribe,
      refresh,
    }),
    [status, loading, error, doSubscribe, doUnsubscribe, refresh],
  );
}

/** Namespace form: `push.subscribe()`, `push.getStatus()`, … */
export const push = {
  getConfig: getPushConfig,
  isSupported,
  getStatus,
  requestPermission,
  subscribe,
  unsubscribe,
  refreshSubscription,
  getPreferences,
  setPreferences,
  scheduleReminder,
  listReminders,
  cancelReminder,
  reportEngagement,
  onMessage: onPushMessage,
  init: initPush,
};

export { APP_ID };
