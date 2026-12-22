/**
 * Single source of truth for the site's active logo.
 *
 * Populated when a logo is generated for this app (be-core logo service →
 * `/assets/:permalink`). Favicon, header mark, and og:image all read from here
 * so they stay in sync.
 */
export const siteConfig = {
  /** Public asset URL of the active logo SVG. */
  logoUrl: '/favicon.svg',
};

export default siteConfig;
