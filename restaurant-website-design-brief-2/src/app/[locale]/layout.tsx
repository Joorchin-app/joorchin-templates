import type { ReactNode } from "react";

import { MobileDock } from "@/components/MobileDock";
import { SiteHeader } from "@/components/SiteHeader";
import { DEFAULT_LOCALE, LOCALE_META, getDict, isLocale, type Locale } from "@/i18n/config";
import "@/app/globals.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDict(locale);
  return {
    metadataBase: new URL("https://emberandoak.example.com"),
    title: { default: dict.meta.homeTitle, template: `%s · ${dict.common.brand}` },
    description: dict.meta.homeDesc,
    keywords: [dict.common.brand, "wood-fired", dict.common.city, "reserve a table"],
  };
}

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const meta = LOCALE_META[locale];
  const dict = getDict(locale);

  return (
    <html lang={meta.htmlLang} dir={meta.dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Karla:ital,wght@0,300..800;1,300..800&family=Vazirmatn:wght@300..800&display=swap"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2317110e'/%3E%3Cpath d='M16 5c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-2.5 1.2-4.2 2.6-5.6.3 1.7 1.2 2.8 2.4 3.2C14.6 10.8 15 8 16 5z' fill='%23d8703f'/%3E%3C/svg%3E"
        />
      </head>
      <body className="bg-cream font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-cream"
        >
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="main" className="pb-20 md:pb-0">
          {children}
        </main>
        <MobileDock locale={locale} />
      </body>
    </html>
  );
}
