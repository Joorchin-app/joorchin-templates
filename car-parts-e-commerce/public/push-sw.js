/*
 * Joorchin web-push handlers (platform-owned, never edited by the agent).
 *
 * Pulled into the generated PWA worker through workbox `importScripts`, so the
 * precache/navigation behaviour stays vite-plugin-pwa's and only `push`,
 * `notificationclick`, `notificationclose` and `pushsubscriptionchange` live
 * here. Classic script: no imports, no env. The page hands this worker its
 * API base and device id through the `joorchin-push-config` cache
 * (see `publishSwConfig` in src/api/plugins/push.js).
 *
 * Payload envelope from the server (JSON, all optional but `title`):
 *   { title, body, url, icon, tag, topic, deliveryId }
 */
const CONFIG_CACHE = 'joorchin-push-config';
const CONFIG_URL = '/__joorchin-push-config';
const DEFAULT_ICON = '/icons/icon-192.png';
const FALLBACK_TITLE = 'اعلان جدید';

async function readConfig() {
  try {
    const cache = await caches.open(CONFIG_CACHE);
    const hit = await cache.match(CONFIG_URL);
    return hit ? await hit.json() : null;
  } catch {
    return null;
  }
}

/** Some push services deliver an empty or non-JSON body: never throw on it. */
function readPayload(event) {
  if (!event.data) return { title: FALLBACK_TITLE };
  try {
    const parsed = event.data.json();
    if (parsed && typeof parsed === 'object' && typeof parsed.title === 'string') {
      return parsed;
    }
  } catch {
    /* fall through to text */
  }
  try {
    const text = event.data.text();
    return { title: FALLBACK_TITLE, body: typeof text === 'string' ? text.slice(0, 400) : '' };
  } catch {
    return { title: FALLBACK_TITLE };
  }
}

/** Same-origin deep links only; anything else opens the app root. */
function safeUrl(raw) {
  const root = new URL('/', self.location.origin);
  try {
    const target = new URL(typeof raw === 'string' && raw ? raw : '.', root);
    return target.origin === self.location.origin
      ? target.pathname + target.search + target.hash
      : root.pathname;
  } catch {
    return root.pathname;
  }
}

function isIos() {
  return /iPad|iPhone|iPod/.test(self.navigator.userAgent || '');
}

async function beacon(event, deliveryId) {
  if (!deliveryId) return;
  const config = await readConfig();
  if (!config || !config.apiBase) return;
  try {
    await fetch(`${config.apiBase}/beacon`, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deliveryId: String(deliveryId).slice(0, 64), event }),
    });
  } catch {
    /* Telemetry only: a lost beacon is not worth a retry. */
  }
}

async function handlePush(event) {
  const payload = readPayload(event);
  const config = await readConfig();
  const windows = await self.clients.matchAll({
    type: 'window',
    includeUncontrolled: true,
  });
  // A focused, visible tab already shows the update in-app (live channel):
  // skip the system notification. iOS Safari revokes subscriptions that
  // receive silent pushes, so it always gets a visible notification.
  const focused = windows.find(
    (client) => client.focused && client.visibilityState === 'visible',
  );
  if (focused && !isIos() && !(config && config.alwaysShowNotification)) {
    focused.postMessage({
      type: 'joorchin-push-foreground',
      payload: {
        title: payload.title,
        body: payload.body,
        url: payload.url,
        tag: payload.tag,
        topic: payload.topic,
        deliveryId: payload.deliveryId,
      },
    });
    return;
  }
  await self.registration.showNotification(payload.title || FALLBACK_TITLE, {
    body: payload.body || '',
    icon: payload.icon || DEFAULT_ICON,
    badge: DEFAULT_ICON,
    tag: payload.tag || undefined,
    renotify: false,
    dir: 'rtl',
    lang: 'fa',
    data: {
      url: safeUrl(payload.url),
      deliveryId: payload.deliveryId,
      topic: payload.topic,
    },
  });
}

async function handleClick(event) {
  const data = event.notification.data || {};
  const url = safeUrl(data.url);
  const windows = await self.clients.matchAll({
    type: 'window',
    includeUncontrolled: true,
  });
  const existing = windows.find(
    (client) => new URL(client.url).origin === self.location.origin,
  );
  if (existing) {
    const config = await readConfig();
    if (config && config.navigateOnClick) {
      try {
        await existing.navigate(url);
      } catch {
        /* Uncontrolled BYF clients reject navigate(); fall through to focus + postMessage. */
      }
    }
    await existing.focus();
    existing.postMessage({ type: 'joorchin-push-click', url });
  } else {
    await self.clients.openWindow(url);
  }
  await beacon('clicked', data.deliveryId);
}

function base64UrlToBytes(value) {
  const padding = '='.repeat((4 - (value.length % 4)) % 4);
  const raw = atob((value + padding).replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

/** Browser rotated or expired the subscription: re-subscribe and re-register it. */
async function handleSubscriptionChange(event) {
  const config = await readConfig();
  if (!config || !config.apiBase || !config.deviceId) return;
  const key =
    (event.oldSubscription &&
      event.oldSubscription.options &&
      event.oldSubscription.options.applicationServerKey) ||
    (config.publicKey ? base64UrlToBytes(config.publicKey) : null);
  if (!key) return;
  const subscription = await self.registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: key,
  });
  const json = subscription.toJSON();
  if (!json.keys || !json.keys.p256dh || !json.keys.auth) return;
  await fetch(`${config.apiBase}/subscriptions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      deviceId: config.deviceId,
      endpoint: subscription.endpoint,
      keys: { p256dh: json.keys.p256dh, auth: json.keys.auth },
      tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
      platform: config.platform || 'other',
    }),
  });
}

self.addEventListener('push', (event) => {
  event.waitUntil(handlePush(event));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(handleClick(event));
});

self.addEventListener('notificationclose', (event) => {
  const data = event.notification.data || {};
  event.waitUntil(beacon('dismissed', data.deliveryId));
});

self.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil(handleSubscriptionChange(event));
});
