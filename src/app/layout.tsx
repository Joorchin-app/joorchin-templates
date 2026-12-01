import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { MobileDock } from "@/components/MobileDock";
import { SiteHeader } from "@/components/SiteHeader";
import { HTML_LANG, LOCALE_LABEL } from "@/i18n/config";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getI18n } from "@/i18n/server";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#17110e",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const title = t("meta.title");

  return {
    metadataBase: new URL("https://emberandoak.example.com"),
    title: { default: title, template: `%s · ${t("brand.name")}` },
    description: t("meta.description"),
    keywords: [
      "Portland restaurant",
      "wood-fired",
      "live fire kitchen",
      "Alberta Arts District",
      "reserve a table",
      "رستوران پورتلند",
      "آشپزخانه آتش چوب",
      "رزرو میز",
    ],
    alternates: { canonical: "/", languages: { en: "/", "fa-IR": "/" } },
    openGraph: {
      title,
      description: t("meta.description"),
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: locale === "fa" ? "en_US" : "fa_IR",
      images: [{ url: "/images/hero-feast.jpg", width: 1600, height: 900, alt: t("meta.ogAlt") }],
    },
    twitter: { card: "summary_large_image", title, description: t("meta.description") },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { locale, dir } = await getI18n();

  return (
    <html lang={HTML_LANG[locale]} dir={dir} data-locale={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Karla:ital,wght@0,300..800;1,300..800&display=swap"
        />
        <meta name="format-detection" content="telephone=no" />
        <link
          rel="alternate"
          hrefLang="fa-IR"
          href="https://emberandoak.example.com/"
          title={LOCALE_LABEL.fa}
        />
        <link rel="alternate" hrefLang="en" href="https://emberandoak.example.com/" title={LOCALE_LABEL.en} />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2317110e'/%3E%3Cpath d='M16 5c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-2.5 1.2-4.2 2.6-5.6.3 1.7 1.2 2.8 2.4 3.2C14.6 10.8 15 8 16 5z' fill='%23d8703f'/%3E%3C/svg%3E"
        />
      </head>
      <body className="bg-cream font-sans text-ink antialiased">
        <I18nProvider initialLocale={locale}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-cream"
          >
            {locale === "fa" ? "پرش به محتوا" : "Skip to content"}
          </a>
          <SiteHeader />
          <main id="main" className="pb-20 md:pb-0">
            {children}
          </main>
          <MobileDock />
        </I18nProvider>
      </body>
    </html>
  );
}
