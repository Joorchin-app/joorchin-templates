/**
 * maps plugin client — import from '@/api/plugins/maps'.
 * Thin wrappers over the Joorchin plugin-data SDK (shared multi-tenant collections,
 * provisioned on install). Never hardcode /api/v1/apps URLs — the SDK injects the app id.
 */
import {
  listPluginRecords,
  getPluginRecord,
} from '@/api/joorchin';

const PLUGIN_ID = 'maps';

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').MapsLocationRow>>}
 */
export async function listLocations(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'location', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').MapsLocationRow>}
 */
export async function getLocation(id) {
  return getPluginRecord(PLUGIN_ID, 'location', id);
}


export function mapEmbedUrl(/** @type {{lat?: unknown, lng?: unknown, zoom?: number}} */ { lat, lng, zoom = 14 } = {}) {
  if (lat == null || lng == null) return null;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.01}%2C${lng + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
}
