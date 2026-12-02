import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PRODUCT_FILTERS } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-cream-300 bg-cream-50">
      <div className="aspect-[4/3] animate-pulse bg-cream-200" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 animate-pulse rounded-full bg-cream-200" />
        <div className="h-4 w-4/5 animate-pulse rounded-full bg-cream-200" />
        <div className="h-8 w-full animate-pulse rounded-full bg-cream-200" />
      </div>
    </div>
  );
}

/** Rotate a list so the carousel controls cycle the visible order. */
function rotate(list, offset) {
  if (list.length < 2) return list;
  const start = ((offset % list.length) + list.length) % list.length;
  return [...list.slice(start), ...list.slice(0, start)];
}

/**
 * Best sellers (DESIGN.md §4.6): paw-flanked heading, filter tabs, carousel
 * controls and a four-column product grid with wishlist toggle + quick view.
 *
 * The same component backs the `غذای خشک` and `لوازم جانبی` pages: pass
 * `allowedFilters` (e.g. `["dog", "cat"]`) and `hideTabs` to drop the tabs that
 * would leave the page's own filter, and `heading`/`subtitle` for the copy.
 */
export function BestSellers({
  id = "best-sellers",
  heading = "پرفروش‌ترین محصولات",
  subtitle = "منتخب مشتریان پتی‌پا در هفته گذشته",
  allowedFilters,
  hideTabs = false,
  products,
  loading,
  error,
  filter,
  onFilterChange,
  query,
  onClearQuery,
  wishlist,
  onAdd,
  onQuickView,
}) {
  const [offset, setOffset] = useState(0);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const inTab = filter === "all" || product.groups.includes(filter);
      if (!inTab) return false;
      if (!needle) return true;
      return `${product.title} ${product.categoryLabel} ${product.description}`.toLowerCase().includes(needle);
    });
  }, [products, filter, query]);

  // `offset` restarts at 0 because the page remounts this section (key =
  // filter + query) whenever the visible set changes.

  const visible = rotate(filtered, offset);

  const tabs = allowedFilters
    ? PRODUCT_FILTERS.filter((tab) => tab.id === "all" || allowedFilters.includes(tab.id))
    : PRODUCT_FILTERS;

  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={heading} subtitle={subtitle} />

        <div className="relative mt-8 flex flex-col gap-3 lg:block">
          <div
            role="tablist"
            aria-label="فیلتر محصولات"
            className={cn(
              "flex flex-wrap items-center justify-center gap-2",
              hideTabs ? "hidden" : "lg:px-28",
            )}
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(tab.id)}
                  className={cn(
                    "h-11 rounded-full px-5 text-sm font-black transition-colors",
                    active
                      ? "bg-orange text-ink shadow-glow"
                      : "border border-cream-300 bg-white text-muted hover:border-orange hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-2 lg:absolute lg:inset-y-0 lg:end-0 lg:items-center">
            <button
              type="button"
              onClick={() => setOffset((value) => value - 1)}
              disabled={filtered.length < 2}
              aria-label="محصولات قبلی"
              className="grid size-11 place-items-center rounded-full border border-cream-300 bg-white text-ink transition-colors hover:border-orange hover:text-orange-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setOffset((value) => value + 1)}
              disabled={filtered.length < 2}
              aria-label="محصولات بعدی"
              className="grid size-11 place-items-center rounded-full border border-cream-300 bg-white text-ink transition-colors hover:border-orange hover:text-orange-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
          </div>
        </div>

        {query.trim() ? (
          <div className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white px-4 py-1.5 text-xs font-bold text-ink sm:text-sm">
              نتایج جستجو برای «{query.trim()}»
              <button
                type="button"
                onClick={onClearQuery}
                aria-label="پاک کردن جستجو"
                className="grid size-5 place-items-center rounded-full text-muted transition-colors hover:bg-cream-200 hover:text-ink"
              >
                <X aria-hidden className="size-3.5" />
              </button>
            </span>
          </div>
        ) : null}

        <div className="mt-8">
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : error ? (
            <p role="alert" className="rounded-3xl border border-cream-300 bg-white p-8 text-center text-sm text-muted">
              {error.message || "دریافت محصولات ناموفق بود."}
            </p>
          ) : visible.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wished={wishlist.has(product.id)}
                  onToggleWishlist={wishlist.toggle}
                  onQuickView={onQuickView}
                  onAdd={onAdd}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-cream-300 bg-white p-10 text-center">
              <p className="text-sm font-bold text-ink">محصولی در این بخش پیدا نشد.</p>
              <button
                type="button"
                onClick={() => {
                  onFilterChange("all");
                  onClearQuery();
                }}
                className="mt-4 inline-flex h-10 items-center rounded-full bg-orange-light px-5 text-sm font-black text-orange-ink transition-colors hover:bg-orange hover:text-ink"
              >
                نمایش همه محصولات
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
