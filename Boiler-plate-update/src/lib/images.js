import declared from '../../joorchin/assets.json';
import imported from '../joorchin-assets.generated.json';
import { buildAssetServePath } from './asset-url.js';

const warnedKeys = new Set();

function resolveAppId() {
  const envId = String(import.meta.env.VITE_APP_ID || '').trim();
  if (envId && envId !== 'test-id') return envId;
  if (typeof window !== 'undefined') {
    const match = window.location.pathname.match(/\/app\/([a-f0-9]{24})/i);
    if (match) return match[1];
    const hostMatch = window.location.hostname.match(/^([a-f0-9]{24})\./i);
    if (hostMatch) return hostMatch[1];
  }
  return envId;
}

/** Named source images become tenant asset references after import. */
export function image(key, options) {
  if (!Object.prototype.hasOwnProperty.call(declared, key)) throw new Error(`Unknown image key: ${key}`);
  const appId = resolveAppId();
  const localSrc = `${import.meta.env.BASE_URL}${declared[key].file.slice('public/'.length)}`;
  if (!appId) return localSrc;
  const allowDevLocalFallback =
    Boolean(import.meta.env?.DEV) && import.meta.env?.VITE_DEV_LOCAL_IMAGES === '1';
  if (appId === 'test-id') {
    if (allowDevLocalFallback) return localSrc;
    throw new Error(`Image ${key}: run pnpm dev without VITE_APP_ID to preview bundled images locally.`);
  }
  if (imported.appId !== appId || !Object.prototype.hasOwnProperty.call(imported.assets, key)) {
    if (allowDevLocalFallback) {
      if (!warnedKeys.has(key)) {
        warnedKeys.add(key);
        console.warn(`[joorchin] Image "${key}" is not yet mapped for app ${appId}; using local file in DEV (VITE_DEV_LOCAL_IMAGES=1).`);
      }
      return localSrc;
    }
    throw new Error(`Image ${key} has not been imported for this Joorchin app. Import the repository into this app to generate its asset map.`);
  }
  return `/api/v1/apps/${encodeURIComponent(appId)}${buildAssetServePath(encodeURIComponent(imported.assets[key]), options)}`;
}
