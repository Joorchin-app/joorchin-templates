/**
 * PWA metadata for the published site. Preview (Vite dev) never registers a
 * service worker — this file is read at prod `vite build` only.
 *
 * Publish overwrites `enabled` / name / theme from the app record. The agent
 * may set `name`/`description` via SeoHead / site title; do not hand-write a SW.
 */
export const pwaConfig = {
  enabled: true,
  name: 'چکوارا | انقلاب در مدیریت چک',
  shortName: 'چکوارا',
  description: 'دفترچهٔ چک هوشمند: ثبت و پیگیری چک‌ها، تقویم شمسی سررسید و جریان نقدی.',
  themeColor: '#00704f',
  backgroundColor: '#f6f8f7',
  display: 'standalone',
  lang: 'fa',
  dir: 'rtl',
  startUrl: '/',
  scope: '/',
};

export default pwaConfig;
