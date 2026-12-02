"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { buildQuery, CONDITION_OPTIONS, PRICE_BANDS } from "@/lib/catalog-params";
import { formatNumber } from "@/lib/format";

type Facet = { slug: string; name: string; count: number };

export default function CatalogFilters({
  categories,
  brands,
  active,
}: {
  categories: Facet[];
  brands: Facet[];
  active: {
    q: string;
    category: string | null;
    brandSlugs: string[];
    condition: string | null;
    minPriceDollars: number | null;
    maxPriceDollars: number | null;
    inStock: boolean;
    deals: boolean;
  };
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [open, setOpen] = useState(false);

  const current = Object.fromEntries(params.entries());

  function apply(patch: Record<string, string | string[] | null | undefined>) {
    const next = buildQuery(current, { ...patch, page: null });
    router.push(`/catalog${next}`, { scroll: false });
  }

  function toggleBrand(slug: string) {
    const set = new Set(active.brandSlugs);
    if (set.has(slug)) set.delete(slug);
    else set.add(slug);
    apply({ brand: Array.from(set) });
  }

  const activeCount =
    (active.category ? 1 : 0) +
    active.brandSlugs.length +
    (active.condition ? 1 : 0) +
    (active.minPriceDollars ? 1 : 0) +
    (active.maxPriceDollars ? 1 : 0) +
    (active.inStock ? 1 : 0) +
    (active.deals ? 1 : 0);

  const body = (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <p className="display text-sm text-white">فیلترها</p>
        {activeCount > 0 ? (
          <Link
            href={active.q ? `/catalog?q=${encodeURIComponent(active.q)}` : "/catalog"}
            className="text-[10px] font-semibold text-accent hover:text-accent-soft"
          >
            پاک کردن {activeCount} فیلتر
          </Link>
        ) : null}
      </div>

      <div>
        <p className="label">گروه محصول</p>
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => apply({ category: null })}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
                active.category ? "text-zinc-400 hover:bg-white/5" : "bg-surface-2 text-white"
              }`}
            >
              همه‌ی گروه‌ها
            </button>
          </li>
          {categories.map((category) => (
            <li key={category.slug}>
              <button
                type="button"
                onClick={() => apply({ category: category.slug })}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
                  active.category === category.slug
                    ? "bg-surface-2 text-white"
                    : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
                }`}
              >
                <span>{category.name}</span>
                <span className="mono text-[10px] text-zinc-600">
                  {formatNumber(category.count)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="label">سازنده</p>
        <ul className="max-h-56 space-y-1 overflow-y-auto pe-1">
          {brands.map((brand) => {
            const checked = active.brandSlugs.includes(brand.slug);
            return (
              <li key={brand.slug}>
                <button
                  type="button"
                  onClick={() => toggleBrand(brand.slug)}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-start text-sm transition hover:bg-white/5"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                      checked ? "border-accent bg-accent text-white" : "border-zinc-700 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className={checked ? "text-white" : "text-zinc-400"} dir="ltr">
                    {brand.name}
                  </span>
                  <span className="mono ms-auto text-[10px] text-zinc-600">
                    {formatNumber(brand.count)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <p className="label">وضعیت قطعه</p>
        <div className="flex flex-wrap gap-2">
          {CONDITION_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => apply({ condition: active.condition === option.value ? null : option.value })}
              className={`chip ring-1 transition ${
                active.condition === option.value
                  ? "bg-accent text-white ring-accent"
                  : "bg-surface-2 text-zinc-300 ring-white/10 hover:text-white"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label">محدوده‌ی قیمت</p>
        <ul className="space-y-1">
          {PRICE_BANDS.map((band) => {
            const isActive = active.minPriceDollars === band.min && active.maxPriceDollars === band.max;
            return (
              <li key={band.label}>
                <button
                  type="button"
                  onClick={() =>
                    apply(
                      isActive
                        ? { min: null, max: null }
                        : {
                            min: band.min === null ? null : String(band.min),
                            max: band.max === null ? null : String(band.max),
                          },
                    )
                  }
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                    isActive ? "bg-surface-2 text-white" : "text-zinc-400 hover:bg-white/5"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${isActive ? "bg-accent" : "bg-zinc-700"}`} />
                  {band.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="space-y-2">
        <p className="label">موجودی</p>
        <ToggleRow
          label="فقط کالاهای موجود"
          on={active.inStock}
          onToggle={() => apply({ inStock: active.inStock ? null : "1" })}
        />
        <ToggleRow
          label="فقط تخفیف‌دارها"
          on={active.deals}
          onToggle={() => apply({ deals: active.deals ? null : "1" })}
        />
      </div>
    </div>
  );

  return (
    <>
      <button type="button" onClick={() => setOpen((value) => !value)} className="btn-dark btn-wide lg:hidden">
        {open ? "بستن فیلترها" : `فیلترها${activeCount > 0 ? ` (${activeCount})` : ""}`}
      </button>
      <aside
        className={`${open ? "block" : "hidden"} card sticky top-32 mt-4 max-h-[calc(100vh-9rem)] overflow-y-auto p-5 lg:mt-0 lg:block`}
      >
        {body}
      </aside>
    </>
  );
}

function ToggleRow({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
        on ? "bg-surface-2 text-white" : "text-zinc-400 hover:bg-white/5"
      }`}
    >
      {label}
      <span className={`h-5 w-9 rounded-full p-0.5 transition ${on ? "bg-accent" : "bg-zinc-700"}`}>
        {/* در حالت راست‌به‌چپ، کلید روشن به سمت چپ می‌لغزد. */}
        <span
          className={`block h-4 w-4 rounded-full bg-white transition-transform ${on ? "-translate-x-4" : ""}`}
        />
      </span>
    </button>
  );
}
