/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').RestaurantMenuMenuCategoryRow>>}
 */
export function listMenu_categorys(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").RestaurantMenuMenuCategoryRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').RestaurantMenuMenuCategoryRow>}
 */
export function getMenu_category(id: string): Promise<import("../plugin-models.js").RestaurantMenuMenuCategoryRow>;
/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').RestaurantMenuMenuItemRow>>}
 */
export function listMenu_items(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").RestaurantMenuMenuItemRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').RestaurantMenuMenuItemRow>}
 */
export function getMenu_item(id: string): Promise<import("../plugin-models.js").RestaurantMenuMenuItemRow>;
/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').RestaurantMenuRestaurantTableRow>>}
 */
export function listRestaurant_tables(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").RestaurantMenuRestaurantTableRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').RestaurantMenuRestaurantTableRow>}
 */
export function getRestaurant_table(id: string): Promise<import("../plugin-models.js").RestaurantMenuRestaurantTableRow>;
