/**
 * restaurant-menu plugin client — import from '@/api/plugins/restaurant-menu'.
 * Thin wrappers over the Joorchin plugin-data SDK (shared multi-tenant collections,
 * provisioned on install). Never hardcode /api/v1/apps URLs — the SDK injects the app id.
 */
import {
  listPluginRecords,
  getPluginRecord,
} from '@/api/joorchin';

const PLUGIN_ID = 'restaurant-menu';

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').RestaurantMenuMenuCategoryRow>>}
 */
export async function listMenu_categorys(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'menu_category', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').RestaurantMenuMenuCategoryRow>}
 */
export async function getMenu_category(id) {
  return getPluginRecord(PLUGIN_ID, 'menu_category', id);
}

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').RestaurantMenuMenuItemRow>>}
 */
export async function listMenu_items(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'menu_item', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').RestaurantMenuMenuItemRow>}
 */
export async function getMenu_item(id) {
  return getPluginRecord(PLUGIN_ID, 'menu_item', id);
}

/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').RestaurantMenuRestaurantTableRow>>}
 */
export async function listRestaurant_tables(params = {}) {
  return listPluginRecords(PLUGIN_ID, 'restaurant_table', params);
}

/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').RestaurantMenuRestaurantTableRow>}
 */
export async function getRestaurant_table(id) {
  return getPluginRecord(PLUGIN_ID, 'restaurant_table', id);
}
