import { useEffect } from "react";
import {
  consumePendingSection,
  useRoute,
  scrollToId,
  type Route,
} from "@/lib/router";
import { LanguageProvider } from "@/components/language-provider";
import { StoreProvider } from "@/components/storefront";
import { HomePage } from "@/pages/Home";
import { ShopPage } from "@/pages/Shop";
import { ProductPage } from "@/pages/Product";
import { CheckoutPage } from "@/pages/Checkout";
import { InfoPage } from "@/pages/Info";
import { NotFoundPage } from "@/pages/NotFound";

function matchPage(route: Route) {
  const [root, sub, info] = route.segments;
  if (!root) return { Component: HomePage };
  if (root === "shop") return { Component: ShopPage, params: { category: route.query.get("category") ?? "All" } };
  if (root === "product" && sub) return { Component: ProductPage, params: { id: sub } };
  if (root === "checkout") return { Component: CheckoutPage };
  if (root && sub === undefined && ["shipping", "contact", "faq"].includes(root)) {
    return { Component: InfoPage, params: { info: root } };
  }
  return { Component: NotFoundPage };
}

function Shell() {
  const route = useRoute();
  const { Component, params } = matchPage(route);

  useEffect(() => {
    const section = consumePendingSection();
    if (section) {
      const id = window.setTimeout(() => scrollToId(section), 80);
      return () => window.clearTimeout(id);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route.path]);

  return (
    <StoreProvider>
      <Component params={params ?? {}} />
    </StoreProvider>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  );
}
