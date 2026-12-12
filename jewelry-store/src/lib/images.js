import declared from '../../joorchin/assets.json';
import imported from '../joorchin-assets.generated.json';
import { buildAssetServePath } from './asset-url.js';

/** Named source images become tenant asset references after import. */
export function image(key, options) {
  if (!Object.prototype.hasOwnProperty.call(declared, key)) throw new Error(`Unknown image key: ${key}`);
  const appId = import.meta.env.VITE_APP_ID || '';
  if (!appId) return `${import.meta.env.BASE_URL}${declared[key].file.slice('public/'.length)}`;
  if (appId === 'test-id')
    throw new Error(`Image ${key}: run pnpm dev without VITE_APP_ID to preview bundled images locally.`);
  if (imported.appId !== appId || !Object.prototype.hasOwnProperty.call(imported.assets, key))
    throw new Error(`Image ${key} has not been imported for this Joorchin app. Import the repository into this app to generate its asset map.`);
  return `/api/v1/apps/${encodeURIComponent(appId)}${buildAssetServePath(encodeURIComponent(imported.assets[key]), options)}`;
}
