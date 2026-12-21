/**
 * PWA metadata for the published site. Preview (Vite dev) never registers a
 * service worker — this file is read at prod `vite build` only.
 *
 * Publish overwrites `enabled` / name / theme from the app record. The agent
 * may set `name`/`description` via SeoHead / site title; do not hand-write a SW.
 */
export const pwaConfig = {
  enabled: true,
  name: 'جوانه‌زار | نهالستان و فروشگاه گیاه',
  shortName: 'جوانه‌زار',
  description: 'نهالستان و فروشگاه گیاه جوانه‌زار؛ گیاه سالم با راهنمای نگهداری نور و آبیاری.',
  themeColor: '#38602a',
  backgroundColor: '#f6f1e7',
  display: 'standalone',
  lang: 'fa',
  dir: 'rtl',
  startUrl: '/',
  scope: '/',
};

export default pwaConfig;
