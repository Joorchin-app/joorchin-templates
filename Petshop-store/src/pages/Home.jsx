import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { organizationJsonLd } from "@/seo/jsonld";
import { SiteShell } from "@/components/petcare/SiteShell";
import { Hero } from "@/components/petcare/Hero";
import { CategoryCircles } from "@/components/petcare/CategoryCircles";
import { PromoBanner } from "@/components/petcare/PromoBanner";
import { FoodFinder } from "@/components/petcare/FoodFinder";
import { BestSellers } from "@/components/petcare/BestSellers";
import { PetBox } from "@/components/petcare/PetBox";
import { Brands } from "@/components/petcare/Brands";
import { Testimonials } from "@/components/petcare/Testimonials";
import { Articles } from "@/components/petcare/Articles";
import { Newsletter } from "@/components/petcare/Newsletter";
import { BRAND } from "@/content/petcare";

const SCROLL_TOP = { top: 0, behavior: "auto" };

/**
 * سرآوا — the 12-section landing page (DESIGN.md §4).
 *
 * Catalog, cart and storefront data come from the Joorchin SDK. Until the
 * ecommerce plugin is installed for this app the page renders the showcase
 * catalog and a clearly labelled browser-local preview cart (see
 * `components/petcare/hooks.js`).
 *
 * `?q=` prefills the search/grid (the header sends cross-page searches here).
 */
export default function Home() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [filter, setFilter] = useState("all");

  // Scroll to the grid when arriving with a search query from another page.
  useEffect(() => {
    if (!initialQuery) return;
    const timer = window.setTimeout(
      () => document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      120,
    );
    return () => window.clearTimeout(timer);
  }, [initialQuery]);

  return (
    <SiteShell initialQuery={initialQuery}>
      {({ catalog, query, wishlist, onAdd, onQuickView, setQuery }) => (
        <>
          <SeoHead title={BRAND.title} description={BRAND.description} />
          <JsonLd data={organizationJsonLd({ name: BRAND.name, url: "/" })} />

          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-light-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-light-on-primary"
          >
            پرش به محتوای اصلی
          </a>

          <main id="main" className="bg-light-surface text-light-on-surface">
            <Hero />
            <CategoryCircles
              onSelect={(next) => {
                setFilter(next);
                setQuery("");
                document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            />
            <PromoBanner />
            <FoodFinder catalog={catalog} onAdd={onAdd} />
            <BestSellers
              key={`${filter}|${query}`}
              products={catalog.products}
              loading={catalog.loading}
              error={catalog.error}
              filter={filter}
              onFilterChange={setFilter}
              query={query}
              onClearQuery={() => setQuery("")}
              wishlist={wishlist}
              onAdd={onAdd}
              onQuickView={onQuickView}
            />
            <PetBox onSubscribe={(plan) => onAdd(plan, 1)} />
            <Brands />
            <Testimonials />
            <Articles />
            <Newsletter />
          </main>
        </>
      )}
    </SiteShell>
  );
}
