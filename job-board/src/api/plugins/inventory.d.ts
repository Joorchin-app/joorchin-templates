/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').InventoryProductRow>>}
 */
export function listProducts(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").InventoryProductRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').InventoryProductRow>}
 */
export function getProduct(id: string): Promise<import("../plugin-models.js").InventoryProductRow>;
