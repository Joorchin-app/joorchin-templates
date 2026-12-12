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

function directApiPlugin(origin) {
  // Rewrite relative `/api/v1/...` fetch calls directly to `VITE_JOORCHIN_SERVER_URL`
  // during `pnpm dev:local` so browser Network requests hit `https://api.joorchin.ai`
  // directly (CORS is enabled upstream) without touching hash-pinned SDK files.
  const script = [
    '(function(){',
    `var target=${JSON.stringify(origin)};`,
    'window.__JOORCHIN_DEV_API_ORIGIN__=target;',
    'var origFetch=window.fetch&&window.fetch.bind(window);',
    'if(!origFetch)return;',
    'window.fetch=function(input,init){',
    'try{',
    'var raw=typeof input==="string"?input:input instanceof URL?input.href:input&&typeof input.url==="string"?input.url:"";',
    'if(raw){',
    'var u=new URL(raw,window.location.origin);',
    'if(u.origin===window.location.origin&&(u.pathname==="/api/v1"||u.pathname.startsWith("/api/v1/"))){',
    'var nextUrl=target+u.pathname+u.search;',
    'if(typeof Request!=="undefined"&&input instanceof Request){',
    'return origFetch(new Request(nextUrl,input),init);',
    '}',
    'return origFetch(nextUrl,init);',
    '}',
    '}',
    '}catch(_){}',
    'return origFetch(input,init);',
    '};',
    '})();',
  ].join('');

  return {
    name: 'joorchin-dev-direct-api',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      handler() {
        return [{ tag: 'script', children: script, injectTo: 'head-prepend' }];
      },
    },
  };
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
    config.plugins = [...(config.plugins || []), directApiPlugin(origin)];
  }

  return config;
}
