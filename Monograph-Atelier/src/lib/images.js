import declared from '../../joorchin/assets.json';
import imported from '../joorchin-assets.generated.json';
import { buildAssetServePath } from './asset-url.js';

/** Named source images become tenant asset references after import, with bundled fallback for BYF. */
export function image(key, options) {
  if (!Object.prototype.hasOwnProperty.call(declared, key)) throw new Error(`Unknown image key: ${key}`);
  const appId = import.meta.env.VITE_APP_ID || '';
  const localUrl = `${import.meta.env.BASE_URL}${declared[key].file.slice('public/'.length)}`;
  if (!appId || appId === 'test-id') return localUrl;
  if (imported.appId === appId && Object.prototype.hasOwnProperty.call(imported.assets, key)) {
    return `/api/v1/apps/${encodeURIComponent(appId)}${buildAssetServePath(encodeURIComponent(imported.assets[key]), options)}`;
  }
  return localUrl;
}
