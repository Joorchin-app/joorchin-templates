/**
 * inventory plugin client — import from '@/api/plugins/inventory'.
 * Thin wrappers over the Joorchin plugin-data SDK (shared multi-tenant collections,
 * provisioned on install). Never hardcode /api/v1/apps URLs — the SDK injects the app id.
 */
import {
  listPluginRecords,
  getPluginRecord,
} from '@/api/joorchin';

const PLUGIN_ID = 'inventory';

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').InventoryProductRow>>}
 */
export async function listProducts(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'product', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').InventoryProductRow>}
 */
export async function getProduct(id) {
  return getPluginRecord(PLUGIN_ID, 'product', id);
}
