/**
 * Media visitor client — public asset URLs and browser downloads.
 * Import from '@/api/plugins/media'.
 */

/** @type {string} */
const APP_ID = import.meta.env.VITE_APP_ID;

function resolveAppId() {
  const envId = String(APP_ID || '').trim();
  if (envId && envId !== 'test-id') return envId;
  if (typeof window !== 'undefined') {
    const m = window.location.pathname.match(/\/app\/([a-f0-9]{24})/i);
    if (m) return m[1];
  }
  return envId;
}

/**
 * Build a public asset URL (permalink has no file extension). Scoped under
 * `/api/v1/apps/:appId/assets/...` when an app ID is active.
 * @param {unknown} permalink
 */
export function getAssetUrl(permalink, /** @type {{download?: boolean, width?: unknown, height?: unknown, format?: unknown, quality?: unknown}} */ { download = false, width, height, format, quality } = {}) {
  const params = new URLSearchParams();
  if (download) params.set('download', 'true');
  if (width) params.set('width', String(width));
  if (height) params.set('height', String(height));
  if (format) params.set('format', format);
  if (quality) params.set('quality', String(quality));
  const qs = params.toString();
  const appId = resolveAppId();
  const encoded = encodeURIComponent(String(permalink ?? ''));
  const prefix = appId ? `/api/v1/apps/${encodeURIComponent(appId)}/assets/` : '/assets/';
  return prefix + encoded + (qs ? '?' + qs : '');
}

/**
 * Normalize upload API response (map of originalName → hostedName) into asset objects.
 * @param {Record<string, string>} raw
 * @param {File} file
 * @returns {{permalink: string, hostedName: string, originalName: string, url: string, mimeType: string, size: number}}
 */
export function normalizeUploadResult(raw, file) {
  const hostedName = raw?.[file.name];
  if (!hostedName) throw new Error('Upload response missing file entry');
  const permalink = String(hostedName).replace(/\.[^/.]+$/, '');
  return {
    permalink,
    hostedName,
    originalName: file.name,
    url: getAssetUrl(permalink),
    mimeType: file.type || 'application/octet-stream',
    size: file.size,
  };
}

/**
 * Trigger a browser download for an asset (uses Content-Disposition on the server).
 * @param {unknown} permalink
 * @param {unknown} filename
 */
export function downloadAsset(permalink, filename) {
  const url = getAssetUrl(permalink, { download: true });
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename || permalink;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export { APP_ID };
