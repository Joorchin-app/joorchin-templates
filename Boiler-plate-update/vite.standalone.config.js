import { resolve } from 'node:path';

// Native config seeds a sandbox ID for containers. Avoid carrying that fake
// identity into a standalone server or subsequent Vite config reloads.
delete process.env.MODAL_SANDBOX_ID;
const { default: nativeConfig } = await import('./vite.config.js');
delete process.env.MODAL_SANDBOX_ID;

// The platform-owned Vite config is unchanged. Only standalone development
// overrides its preview-container assumptions; hosted previews use vite.config.js.
export default async function standaloneConfig(env) {
  const config = await nativeConfig(env);
  config.define['import.meta.env.VITE_APP_ID'] = JSON.stringify(process.env.VITE_APP_ID || '');
  config.resolve.alias = { '@': resolve(import.meta.dirname, 'src') };
  config.optimizeDeps.include = config.optimizeDeps.include.filter((name) => name !== '@joorchin/site-ui');
  config.optimizeDeps.exclude = ['@joorchin/site-ui'];
  config.cacheDir = resolve(import.meta.dirname, 'node_modules/.vite');
  if (process.env.JOORCHIN_DEV_LOCAL_IMAGES) {
    config.define['import.meta.env.VITE_DEV_LOCAL_IMAGES'] = JSON.stringify(process.env.JOORCHIN_DEV_LOCAL_IMAGES);
  }
  if (process.env.JOORCHIN_LOCAL_API_URL) {
    const target = process.env.JOORCHIN_LOCAL_API_URL;
    config.server.proxy = {
      '/api/v1': { target, changeOrigin: true, secure: true },
      '/assets': { target, changeOrigin: true, secure: true },
      '/ws-user-apps': { target, changeOrigin: true, secure: true, ws: true },
    };
  }
  return config;
}
