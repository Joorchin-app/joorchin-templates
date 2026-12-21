/**
 * @param {Record<string,unknown>=} params
 * @returns {Promise<import('../joorchin.js').RowList<import('../plugin-models.js').MapsLocationRow>>}
 */
export function listLocations(params?: Record<string, unknown> | undefined): Promise<import("../joorchin.js").RowList<import("../plugin-models.js").MapsLocationRow>>;
/**
 * @param {string} id
 * @returns {Promise<import('../plugin-models.js').MapsLocationRow>}
 */
export function getLocation(id: string): Promise<import("../plugin-models.js").MapsLocationRow>;
export function mapEmbedUrl({ lat, lng, zoom }?: {
    lat?: unknown;
    lng?: unknown;
    zoom?: number;
}): string;
