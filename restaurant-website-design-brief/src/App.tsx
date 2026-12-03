import { useEffect } from "react";

import { RouterProvider, useRoute, scrollToId } from "@/lib/router";
import { I18nProvider } from "@/i18n/I18nProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileDock } from "@/components/MobileDock";
import { HomePage } from "@/pages/Home";
import { MenuPage } from "@/pages/Menu";
import { ReservationsPage } from "@/pages/Reservations";

function Routes() {
  const { path, query } = useRoute();

  // Handle in-page anchor scrolls (e.g. #reserve) on the home route.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("/") || hash === "") return;
    const el = document.getElementById(hash);
    if (el) scrollToId(hash);
  }, [path]);

  let page;
  if (path === "/menu") {
    page = <MenuPage />;
  } else if (path === "/reservations") {
    page = <ReservationsPage />;
  } else {
    page = <HomePage />;
  }

  // The query string is available for future use (e.g. ?locale=).
  void query;

  return (
    <I18nProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-cream"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="pb-20 md:pb-0">
        {page}
      </main>
      <MobileDock />
    </I18nProvider>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Routes />
    </RouterProvider>
  );
}
