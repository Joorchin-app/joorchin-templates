import { resolve } from 'node:path';

/**
 * Dev-only Vite entry: the generated standalone config plus the two server
 * settings a container preview needs. `vite.config.js` is platform-owned and
 * does not bind `0.0.0.0` or accept the sandbox proxy hostname, and
 * `vite.standalone.config.js` is regenerated on every scaffold refresh, so the
 * override lives here and is used explicitly:
 *
 *   npx vite --config vite.dev.config.mjs --port 5173
 *
 * `pnpm dev`, `vite build` and both exports keep using the untouched platform
 * config, so this file never affects production output or the contract check.
 */
delete process.env.MODAL_SANDBOX_ID;
const { default: standaloneConfig } = await import('./vite.standalone.config.js');
delete process.env.MODAL_SANDBOX_ID;

export default async function devConfig(env) {
  const config = await standaloneConfig(env);
  config.server = { ...(config.server || {}), host: true, allowedHosts: true };
  config.cacheDir = resolve(import.meta.dirname, 'node_modules/.vite-dev');
  return config;
}
