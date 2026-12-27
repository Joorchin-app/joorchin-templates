export const ASSET_IMAGE_MAX_BYTES = 50 * 1024 * 1024;
export function permalinkFromHostedName(hostedName) {
    return hostedName.replace(/\.[^/.]+$/, '');
}
/** `?width=…&format=…` suffix for asset serve routes, or `''` when empty. */
export function buildAssetServeQueryString(query) {
    const params = new URLSearchParams();
    if (query?.download)
        params.set('download', 'true');
    if (query?.width)
        params.set('width', String(query.width));
    if (query?.height)
        params.set('height', String(query.height));
    if (query?.format)
        params.set('format', query.format);
    if (query?.quality)
        params.set('quality', String(query.quality));
    const qs = params.toString();
    return qs ? `?${qs}` : '';
}
/** Relative public serve path (`GET /assets/:permalink`). */
export function buildAssetServePath(permalink, query) {
    return `/assets/${permalink}${buildAssetServeQueryString(query)}`;
}
/** Absolute URL for studio UI previews (API / nginx origin). */
export function buildPublicAssetUrl(apiBaseUrl, permalink, query) {
    const root = apiBaseUrl.replace(/\/+$/, '');
    const path = buildAssetServePath(permalink, query);
    return `${root}${path}`;
}
/** Extract permalink id from a public asset URL. */
export function permalinkFromAssetUrl(url) {
    try {
        const parts = new URL(url).pathname.split('/').filter(Boolean);
        const assetsIdx = parts.lastIndexOf('assets');
        if (assetsIdx === -1 || assetsIdx === parts.length - 1)
            return null;
        const raw = parts[parts.length - 1];
        return permalinkFromHostedName(raw) || null;
    }
    catch {
        if (url.startsWith('/assets/')) {
            const raw = url.slice('/assets/'.length).split('?')[0];
            return permalinkFromHostedName(raw) || null;
        }
        return null;
    }
}
/** Map upload API response (`originalName → hostedName`) to normalized asset metadata. */
export function normalizeAssetUploadResult(response, file) {
    const hostedName = response[file.name] ?? Object.values(response)[0] ?? '';
    if (!hostedName) {
        throw new Error('Upload response missing file entry');
    }
    const permalink = permalinkFromHostedName(hostedName);
    return {
        permalink,
        hostedName,
        originalName: file.name,
        url: buildAssetServePath(permalink),
        mimeType: file.type || undefined,
        size: file.size,
    };
}
/** Map upload response to an absolute URL (chat attachments, studio thumbnails). */
export function assetUrlFromUploadResponse(apiBaseUrl, response, originalFileName) {
    const hostedName = response[originalFileName] ?? Object.values(response)[0] ?? '';
    const permalink = permalinkFromHostedName(hostedName);
    return buildPublicAssetUrl(apiBaseUrl, permalink);
}
