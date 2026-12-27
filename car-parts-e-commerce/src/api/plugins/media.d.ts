/**
 * Build a public asset URL (permalink has no file extension).
 * @param {unknown} permalink
 */
export function getAssetUrl(permalink: unknown, { download, width, height, format, quality }?: {
    download?: boolean;
    width?: unknown;
    height?: unknown;
    format?: unknown;
    quality?: unknown;
}): string;
/**
 * Normalize upload API response (map of originalName → hostedName) into asset objects.
 * @param {Record<string, string>} raw
 * @param {File} file
 * @returns {{permalink: string, hostedName: string, originalName: string, url: string, mimeType: string, size: number}}
 */
export function normalizeUploadResult(raw: Record<string, string>, file: File): {
    permalink: string;
    hostedName: string;
    originalName: string;
    url: string;
    mimeType: string;
    size: number;
};
/**
 * Trigger a browser download for an asset (uses Content-Disposition on the server).
 * @param {unknown} permalink
 * @param {unknown} filename
 */
export function downloadAsset(permalink: unknown, filename: unknown): void;
/**
 * Media visitor client — public asset URLs and browser downloads.
 * Import from '@/api/plugins/media'.
 */
/** @type {string} */
export const APP_ID: string;
