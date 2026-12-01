/**
 * Single source of truth for the site's active logo and installed-app name.
 * The owner's brand image (logo + hero + favicon in one) is used everywhere.
 * The packaged icon is kept only as the onError fallback.
 */
const BASE = (import.meta.env && import.meta.env.BASE_URL) || '/';

export const BRAND_IMAGE_URL = 'https://api.joorchin.site/assets/9cbad503-44aa-4218-a82e-b1ee223d1c8e';
export const FALLBACK_ICON_URL = `${BASE}icons/icon-192.png`;

export const siteConfig = {
  /** Public asset URL of the active logo / og:image. */
  logoUrl: BRAND_IMAGE_URL,
  /** Brand image for the home hero. */
  heroUrl: BRAND_IMAGE_URL,
  /** Favicon. */
  faviconUrl: BRAND_IMAGE_URL,
  /** Packaged icon used only when the brand image fails to load. */
  fallbackUrl: FALLBACK_ICON_URL,
  name: 'چک‌یار',
  shortName: 'چک‌یار',
  description: 'مدیریت و یادآوری چک‌های دریافتنی و پرداختنی با پیامک و تلگرام',
};

export default siteConfig;
