import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { EmptyState } from "@/components/States";
import { useStore } from "@/lib/store";
import { useSearchParams } from "react-router-dom";
import { faNum } from "@/lib/format";
import type { Category } from "@/lib/types";

type Sort = "featured" | "price-asc" | "price-desc" | "name" | "newest";

const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "پیشنهاد لوتکا" },
  { value: "newest", label: "تازه‌ترین" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "name", label: "الفبا" },
];

export function ProductBrowser({
  categories,
  initialCategory = "",
}: {
  categories: Category[];
  initialCategory?: string;
}) {
  const [, setParams] = useSearchParams();
  const category = initialCategory;
  const setCategory = (value: string) => setParams(value ? { category: value } : {}, { replace: true, preventScrollReset: true });
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const term = q.trim().toLowerCase();
  const products = useStore().products.filter(p =>
    (!category || p.categorySlug === category) &&
    (!term || (p.name + " " + p.description).toLowerCase().includes(term)),
  );
  if (sort === "price-asc") products.sort((a, b) => a.priceToman - b.priceToman);
  if (sort === "price-desc") products.sort((a, b) => b.priceToman - a.priceToman);
  if (sort === "name") products.sort((a, b) => a.name.localeCompare(b.name, "fa"));
  if (sort === "featured") products.sort((a, b) => Number(b.featured) - Number(a.featured) || a.sortOrder - b.sortOrder);

  const activeCategory = categories.find((c) => c.slug === category);

  return (
    <div>
      <div className="sticky top-[72px] z-20 -mx-5 mb-8 border-b border-line bg-ice/92 px-5 py-3 backdrop-blur-md">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <button
              type="button"
              onClick={() => setCategory("")}
              className={`shrink-0 rounded-full border px-4 py-2 text-[0.85rem] transition ${
                category === ""
                  ? "border-deep bg-deep font-bold text-ice"
                  : "border-line text-ink-soft hover:border-deep hover:text-deep"
              }`}
            >
              همه
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategory(c.slug === category ? "" : c.slug)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[0.85rem] transition ${
                  category === c.slug
                    ? "border-deep bg-deep font-bold text-ice"
                    : "border-line text-ink-soft hover:border-deep hover:text-deep"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex gap-2 lg:mr-auto">
            <label className="relative flex-1 lg:w-56 lg:flex-none">
              <span className="sr-only">جست‌وجوی محصول</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="جست‌وجو: ماهی، چرخ‌کرده…"
                className="w-full rounded-full border border-line bg-paper px-4 py-2 text-sm outline-none transition focus:border-deep"
              />
            </label>
            <label className="shrink-0">
              <span className="sr-only">مرتب‌سازی</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-full rounded-full border border-line bg-paper px-3 py-2 text-sm outline-none transition focus:border-deep"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="mb-6 flex items-baseline justify-between gap-3">
        <h2 className="font-heading text-lg font-bold">
          {activeCategory ? activeCategory.name : "همهٔ محصولات"}
          {activeCategory?.tagline ? (
            <span className="mr-3 text-[0.85rem] font-normal text-ink-soft">
              {activeCategory.tagline}
            </span>
          ) : null}
        </h2>
        {products ? (
          <span className="num shrink-0 text-sm text-ink-soft">
            {faNum(products.length)} کالا
          </span>
        ) : null}
      </div>

      {products.length === 0 ? (
        <EmptyState
          title="چیزی با این جست‌وجو پیدا نشد"
          message="فیلترها را بردارید یا عبارت دیگری را امتحان کنید."
        />
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard
              key={product.slug}
              product={product}
              category={categories.find((c) => c.slug === product.categorySlug)}
              priority={i < 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}
