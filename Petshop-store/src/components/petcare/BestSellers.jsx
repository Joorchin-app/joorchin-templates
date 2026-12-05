import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { PRODUCT_FILTERS } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

function SkeletonCard() {
  return (
    <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4">
      <div className="mb-3.5 h-48 animate-pulse rounded-lg bg-light-surface-container" />
      <div className="space-y-2.5">
        <div className="h-3 w-1/3 animate-pulse rounded-full bg-light-surface-container" />
        <div className="h-4 w-4/5 animate-pulse rounded-full bg-light-surface-container" />
        <div className="h-9 w-full animate-pulse rounded-lg bg-light-surface-container" />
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
 * Best sellers section: Powder Blue & Blush Pink paw-flanked heading,
 * filter pill tabs, carousel controls, and 4-column editorial product grid.
 */
export function BestSellers({
  id = "best-sellers",
  heading = "پرفروش‌ترین محصولات",
  subtitle = "محبوب‌ترین انتخاب‌های صاحبان پت در شیراز پاوز",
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

  const visible = rotate(filtered, offset);

  const tabs = allowedFilters
    ? PRODUCT_FILTERS.filter((tab) => tab.id === "all" || allowedFilters.includes(tab.id))
    : PRODUCT_FILTERS;

  return (
    <section id={id} className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-10 sm:px-8 sm:pb-16">
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <SectionHeading title={heading} subtitle={subtitle} />

        {!hideTabs ? (
          <div role="tablist" aria-label="فیلتر محصولات" className="flex flex-wrap items-center justify-center gap-2 pt-3">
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
                    "rounded-full px-5 py-2 font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150",
                    active
                      ? "bg-light-primary text-light-on-primary"
                      : "border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-powder-blue",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        ) : null}

        {query.trim() ? (
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-1.5 font-label text-[12px] font-semibold text-light-on-surface">
              نتایج جستجو برای «{query.trim()}»
              <button
                type="button"
                onClick={onClearQuery}
                aria-label="پاک کردن جستجو"
                className="grid size-5 place-items-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container hover:text-light-on-surface"
              >
                <X aria-hidden className="size-3.5" />
              </button>
            </span>
          </div>
        ) : null}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => setOffset((value) => value - 1)}
          disabled={filtered.length < 2}
          aria-label="محصول قبلی"
          className="hidden size-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary disabled:cursor-not-allowed disabled:opacity-40 xl:absolute xl:-start-5 xl:top-1/2 xl:z-20 xl:flex xl:-translate-y-1/2"
        >
          <ArrowRight aria-hidden className="size-4" />
        </button>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <SkeletonCard key={item} />
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center font-body text-[14px] text-light-on-surface-variant"
          >
            {error}
          </div>
        ) : visible.length ? (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
          <div className="rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center">
            <p className="font-title text-[16px] font-semibold text-light-on-surface">
              محصولی در این دسته پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                onFilterChange("all");
                onClearQuery();
              }}
              className="mt-4 rounded-lg bg-light-primary px-5 py-2 font-label text-[14px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue"
            >
              نمایش همه محصولات
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOffset((value) => value + 1)}
          disabled={filtered.length < 2}
          aria-label="محصول بعدی"
          className="hidden size-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary disabled:cursor-not-allowed disabled:opacity-40 xl:absolute xl:-end-5 xl:top-1/2 xl:z-20 xl:flex xl:-translate-y-1/2"
        >
          <ArrowLeft aria-hidden className="size-4" />
        </button>
      </div>
    </section>
  );
}

export default BestSellers;
