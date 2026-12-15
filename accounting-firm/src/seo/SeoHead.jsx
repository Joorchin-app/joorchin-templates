import { siteConfig } from '../config/site';
import { pwaConfig } from '../config/pwa';
import { JsonLd } from './EntitySeo';

/**
 * Per-route SEO, OpenGraph, Twitter Card, and JSON-LD structured data head.
 */
export function SeoHead({
  title = 'Tara Ledger Advisors | Accounting, Tax & Financial Advisory',
  description = 'Certified accounting, proactive tax planning, audit readiness, and financial advisory for businesses and private households.',
  ogImage,
  ogType = 'website',
  canonical,
  jsonLd,
}) {
  const siteTitle = title;
  const siteDesc = description;
  const logoUrl = siteConfig?.logoUrl || '';
  const ogImageUrl = ogImage || logoUrl || '/og-image.png';
  const canonicalUrl =
    canonical ||
    (typeof window !== 'undefined' ? window.location.href : '');
  const pwaOn = Boolean(pwaConfig?.enabled) && import.meta.env.PROD;
  const themeColor = pwaConfig?.themeColor || '#1e4d4f';
  const icon192 = '/icons/icon-192.png';

  return (
    <>
      <title>{siteTitle}</title>
      <meta name="description" content={siteDesc} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDesc} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDesc} />
      {logoUrl ? <link rel="icon" href={logoUrl} /> : null}
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}
      {jsonLd ? <JsonLd data={jsonLd} /> : null}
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

export default SeoHead;
