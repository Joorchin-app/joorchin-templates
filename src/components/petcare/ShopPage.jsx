import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, PawPrint, ShieldCheck, Truck, Undo2 } from "lucide-react";
import { Newsletter } from "./Newsletter";
import { BestSellers } from "./BestSellers";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";
import {
  ARTICLES,
  FEATURED_PRODUCT_IDS,
  PRODUCT_PAGE,
  ROUTES,
  TRUST_CARDS,
} from "@/content/petcare";
import { cn } from "@/lib/utils";

const TRUST_ICONS = { truck: Truck, shield: ShieldCheck, headset: Undo2 };

/**
 * Shell for the two catalog routes (`غذای خشک`, `لوازم جانبی`).
 *
 * Both pages are the best-sellers grid with a locked-in slice of the same
 * catalog, so products have one source of truth and no list is duplicated.
 * `baseGroup` pre-filters the rows; `petTabs` adds a second, narrower filter.
 * The header search still narrows everything through `query`.
 */
export function ShopPage({
  eyebrow,
  title,
  description,
  baseGroup,
  petTabs = [],
  catalog,
  wishlist,
  query,
  onClearQuery,
  onAdd,
  onQuickView,
  crossLink,
}) {
  const [pet, setPet] = useState("all");

  const rows = useMemo(
    () => catalog.products.filter((product) => product.groups.includes(baseGroup)),
    [catalog.products, baseGroup],
  );

  const featured = useMemo(
    () =>
      FEATURED_PRODUCT_IDS.map((id) => catalog.products.find((product) => product.id === id))
        .filter((product) => product && product.groups.includes(baseGroup))
        .slice(0, 3),
    [catalog.products, baseGroup],
  );

  const relatedArticle = ARTICLES.find((article) =>
    baseGroup === "dry" ? article.slug === "dry-cat-food-guide" : article.slug === "leash-training",
  );

  return (
    <>
      <section aria-label={title} className="relative overflow-hidden border-b border-cream-300 bg-cream-50">
        <PawPrint
          aria-hidden
          strokeWidth={1.25}
          className="pet-doodle top-6 end-[6%] size-16 -rotate-12 sm:size-24"
        />
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-light px-3 py-1 text-xs font-bold text-orange-ink">
                <PawPrint aria-hidden className="size-3.5 fill-orange text-orange" />
                {eyebrow}
              </span>
              <h1 className="mt-3 text-3xl leading-tight font-black text-ink sm:text-4xl">{title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-base">{description}</p>
            </div>

            {crossLink ? (
              <Link
                to={crossLink.href}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-cream-300 bg-white px-5 text-sm font-bold text-ink transition-colors hover:border-orange hover:text-orange-ink"
              >
                {crossLink.label}
                <ChevronLeft aria-hidden className="size-4" />
              </Link>
            ) : null}
          </div>

          {petTabs.length ? (
            <div role="tablist" aria-label="فیلتر نوع حیوان" className="mt-6 flex flex-wrap gap-2">
              {[{ id: "all", label: "همه" }, ...petTabs].map((row) => {
                const active = pet === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPet(row.id)}
                    className={cn(
                      "h-10 rounded-full px-4 text-sm font-black transition-colors",
                      active
                        ? "bg-sage text-white shadow-soft"
                        : "border border-cream-300 bg-white text-muted hover:border-sage hover:text-ink",
                    )}
                  >
                    {row.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>

      {featured.length ? (
        <section aria-label={PRODUCT_PAGE.recentlyTitle} className="pt-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title={PRODUCT_PAGE.recentlyTitle}
              subtitle="پیشنهاد تیم پتی‌پا برای شروع؛ هر کدام صفحه اختصاصی با مشخصات کامل دارند."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wished={wishlist ? wishlist.has(product.id) : false}
                  onToggleWishlist={(id) => wishlist?.toggle(id)}
                  onQuickView={onQuickView}
                  onAdd={onAdd}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <BestSellers
        id="best-sellers"
        heading={`${title} — ${rows.length ? "منتخب پتی‌پا" : "به‌زودی"}`}
        subtitle="قیمت‌ها به‌روز و ارسال سریع به سراسر کشور"
        products={rows}
        loading={catalog.loading}
        error={catalog.error}
        filter={pet}
        onFilterChange={setPet}
        hideTabs
        query={query}
        onClearQuery={onClearQuery}
        wishlist={wishlist}
        onAdd={onAdd}
        onQuickView={onQuickView}
      />

      <section aria-label="مزیت‌های خرید" className="pb-6">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {TRUST_CARDS.map((card) => {
            const Icon = TRUST_ICONS[card.icon] || Truck;
            return (
              <div
                key={card.id}
                className="flex items-center gap-3 rounded-3xl border border-cream-300 bg-white p-4 shadow-soft"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-orange-light text-orange-ink">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-black text-ink">{card.title}</span>
                  <span className="mt-0.5 block text-xs leading-6 text-muted">{card.description}</span>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {relatedArticle ? (
        <section aria-label="راهنمای خرید" className="pb-2">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              to={ROUTES.article(relatedArticle.slug)}
              className="group flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-cream-300 bg-cream-50 p-5 transition-colors hover:border-orange"
            >
              <span>
                <span className="block text-xs font-bold text-orange-ink">راهنمای خرید در مجله سلامت</span>
                <span className="mt-1 block text-sm font-black text-ink">{relatedArticle.title}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted transition-colors group-hover:text-orange-ink">
                {relatedArticle.readTime}
                <ChevronLeft aria-hidden className="size-4" />
              </span>
            </Link>
          </div>
        </section>
      ) : null}

      <Newsletter />
    </>
  );
}

export default ShopPage;
