/**
 * Vite dev config used only by `pnpm dev` (scripts/dev.mjs).
 *
 * The deployed platform config (`vite.config.js`) and the adapter
 * (`vite.standalone.config.js`) are hash-pinned scaffold files and must stay
 * byte-identical, so the two dev-only concerns live here:
 *
 *   1. Sandbox/tunnel previews serve the app from a generated hostname. Vite
 *      rejects unknown hosts with HTTP 403 ("Blocked request…"). Allow the
 *      preview host(s); set `JOORCHIN_DEV_ALLOWED_HOSTS=a.com,b.com` to pin a
 *      list instead of allowing any host.
 *   2. The app calls `/api/v1/...` same-origin. Proxy that prefix to the
 *      configured Joorchin API so the browser never talks to a second origin:
 *      `VITE_JOORCHIN_SERVER_URL` (default `https://api.joorchin.ai`) is read
 *      from `.env.local` by scripts/dev.mjs before this config loads.
 *      `JOORCHIN_LOCAL_API_URL` (a Core on this machine) is handled by the
 *      untouched adapter and wins when set.
 *
 * This file plays no part in `pnpm build`, the exporters, or the hosted preview.
 */
import standaloneConfig from './vite.standalone.config.js';

const configuredHosts = String(process.env.JOORCHIN_DEV_ALLOWED_HOSTS || '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

function apiOrigin() {
  const raw = String(process.env.VITE_JOORCHIN_SERVER_URL || '').trim();
  if (!raw) return '';
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withScheme.replace(/\/+$/, '').replace(/\/api\/v1$/i, '');
}

export default async function devConfig(env) {
  const config = await standaloneConfig(env);

  config.server = {
    ...config.server,
    host: true,
    allowedHosts: configuredHosts.length
      ? [...new Set([...(config.server?.allowedHosts || []), ...configuredHosts])]
      : true,
  };

  const origin = apiOrigin();
  if (origin && !config.server.proxy?.['/api/v1']) {
    const proxyEntry = { target: origin, changeOrigin: true };
    Object.defineProperty(proxyEntry, 'configure', {
      value(proxy) {
        proxy.on('proxyRes', (proxyRes, req) => {
          console.log(`[api-proxy] ${req.method} ${req.url} -> ${origin} (${proxyRes.statusCode})`);
        });
        proxy.on('error', (err, req) => {
          console.error(`[api-proxy] ${req.method} ${req.url} -> ${origin} ERROR: ${err.message}`);
        });
      },
    });
    config.server.proxy = {
      ...config.server.proxy,
      '/api/v1': proxyEntry,
    };
  }

  return config;
}
