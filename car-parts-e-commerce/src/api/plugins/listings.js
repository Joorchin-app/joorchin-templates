/**
 * listings plugin client — import from '@/api/plugins/listings'.
 * Thin wrappers over the Joorchin plugin-data SDK (shared multi-tenant collections,
 * provisioned on install). Never hardcode /api/v1/apps URLs — the SDK injects the app id.
 */
import {
  listPluginRecords,
  getPluginRecord,
} from '@/api/joorchin';

const PLUGIN_ID = 'listings';

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').ListingsListingRow>>}
 */
export async function listListings(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'listing', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').ListingsListingRow>}
 */
export async function getListing(id) {
  return getPluginRecord(PLUGIN_ID, 'listing', id);
}
