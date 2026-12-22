import { useEffect } from 'react';
import { siteConfig } from '../config/site';
import { pwaConfig } from '../config/pwa';

const DEFAULT_TITLE = 'باشگاه بدنسازی دات | DOT GYM — لاهیجان';
const DEFAULT_DESCRIPTION =
  'باشگاه بدنسازی دات در لاهیجان؛ سانس اختصاصی بانوان با برنامه‌های قدرتی، چربی‌سوزی (HIIT) و اصلاحی.';

/** Default SEO + OG tags + runtime tab title/favicon sync for DOT GYM. */
export function SeoHead({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  ogImage,
  canonical,
}) {
  const siteTitle = title;
  const siteDesc = description;
  // og:image + favicon default to the active logo (single source: siteConfig).
  const logoUrl = siteConfig?.logoUrl || '/favicon.svg';
  const ogImageUrl = ogImage || logoUrl || '/og-image.png';
  const canonicalUrl =
    canonical ||
    (typeof window !== 'undefined' ? window.location.href : '');
  const pwaOn = Boolean(pwaConfig?.enabled) && import.meta.env.PROD;
  const themeColor = pwaConfig?.themeColor || '#0F0E0D';
  const icon192 = '/icons/icon-192.png';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = siteTitle;

    let iconLink = document.querySelector('link[rel="icon"]');
    if (!iconLink) {
      iconLink = document.createElement('link');
      iconLink.setAttribute('rel', 'icon');
      document.head.appendChild(iconLink);
    }
    iconLink.setAttribute('type', 'image/svg+xml');
    iconLink.setAttribute('href', logoUrl);

    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', siteDesc);
  }, [siteTitle, siteDesc, logoUrl]);

  return (
    <>
      <title>{siteTitle}</title>
      <meta name="description" content={siteDesc} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDesc} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImageUrl} />
      {logoUrl ? <link rel="icon" type="image/svg+xml" href={logoUrl} /> : null}
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}
      {pwaOn ? (
        <>
          <link rel="manifest" href="/manifest.webmanifest" />
          <meta name="theme-color" content={themeColor} />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-title" content={pwaConfig.shortName || siteTitle} />
          <link rel="apple-touch-icon" href={logoUrl || icon192} />
        </>
      ) : null}
    </>
  );
}

// Default export so agents can use either default or named import of SeoHead.
// (Do not put example import statements in comments — validators may misread them.)
export default SeoHead;
