import { useEffect } from "react";

import { RouterProvider, useRoute, scrollToId } from "@/lib/router";
import { resolveLocale } from "@/lib/api";
import { LOCALE_META, getDict, type Locale } from "@/i18n/config";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileDock } from "@/components/MobileDock";
import { HomePage } from "@/pages/Home";
import { MenuPage } from "@/pages/Menu";
import { ReservationsPage } from "@/pages/Reservations";
import { NotFoundPage } from "@/pages/NotFound";

function Shell() {
  const { path } = useRoute();

  // Resolve the locale from the first path segment (/en, /fa, ...).
  const segments = path.split("/").filter(Boolean);
  const localeRaw = segments[0];
  const locale: Locale = resolveLocale(localeRaw);
  const subPath = "/" + segments.slice(1).join("/");

  // Keep <html> lang/dir in sync with the active locale.
  useEffect(() => {
    const meta = LOCALE_META[locale];
    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dir = meta.dir;
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  // Handle in-page anchor scrolls (e.g. #reserve) on the home route.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const slashIdx = hash.indexOf("/");
    if (slashIdx === -1) return;
    const anchor = hash.slice(slashIdx + 1);
    if (anchor.startsWith("menu") || anchor.startsWith("reservations")) return;
    if (anchor) scrollToId(anchor);
  }, [path]);

  const dict = getDict(locale);

  let page;
  if (subPath === "/menu") {
    page = <MenuPage locale={locale} />;
  } else if (subPath === "/reservations") {
    page = <ReservationsPage locale={locale} />;
  } else if (subPath === "/" || subPath === "") {
    page = <HomePage locale={locale} />;
  } else {
    page = <NotFoundPage locale={locale} />;
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-cream"
      >
        {dict.common.skipToContent}
      </a>
      <SiteHeader locale={locale} />
      <main id="main" className="pb-20 md:pb-0">
        {page}
      </main>
      <MobileDock locale={locale} />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
