/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').ListingsListingRow>>}
 */
export function listListings(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").ListingsListingRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').ListingsListingRow>}
 */
export function getListing(id: string): Promise<import("../plugin-models.js").ListingsListingRow>;
