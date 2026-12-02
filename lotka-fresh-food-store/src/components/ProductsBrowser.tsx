"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, PackageCheck } from "lucide-react";
import type { Category, Product } from "@/lib/catalog";
import { faNum } from "@/lib/format";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type Sort = "newest" | "cheap" | "expensive" | "rating";

const SORTS: { id: Sort; label: string }[] = [
  { id: "newest", label: "تازه‌ترین" },
  { id: "cheap", label: "ارزان‌ترین" },
  { id: "expensive", label: "گران‌ترین" },
  { id: "rating", label: "محبوب‌ترین" },
];

export default function ProductsBrowser({
  products,
  categories,
  initialCat,
  initialQuery,
}: {
  products: Product[];
  categories: Category[];
  initialCat?: string;
  initialQuery?: string;
}) {
  const [cat, setCat] = useState(initialCat || "all");
  const [q, setQ] = useState(initialQuery || "");
  const [sort, setSort] = useState<Sort>("newest");
  const [inStock, setInStock] = useState(false);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) map.set(p.categorySlug, (map.get(p.categorySlug) ?? 0) + 1);
    return map;
  }, [products]);

  const list = useMemo(() => {
    const needle = q.trim();
    let out = products.filter((p) => {
      if (cat !== "all" && p.categorySlug !== cat) return false;
      if (inStock && p.stockKg <= 0) return false;
      if (!needle) return true;
      return (
        p.nameFa.includes(needle) ||
        (p.description ?? "").includes(needle) ||
        p.tags.some((t) => t.includes(needle)) ||
        (p.origin ?? "").includes(needle)
      );
    });
    out = [...out].sort((a, b) => {
      if (sort === "cheap") return a.priceToman - b.priceToman;
      if (sort === "expensive") return b.priceToman - a.priceToman;
      if (sort === "rating") return b.rating - a.rating || b.reviewCount - a.reviewCount;
      return Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount;
    });
    return out;
  }, [products, cat, q, sort, inStock]);

  return (
    <>
      {/* نوار ابزار */}
      <div className="sticky top-[96px] z-30 -mx-4 mb-8 border-b-2 border-pine bg-kraft/95 px-4 py-3 backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex min-w-[220px] flex-1 items-center gap-2 border border-pine/40 bg-[#fbf7ee] px-3 py-2 focus-within:border-pine">
            <Search size={16} className="text-sage" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جست‌وجو: سینه، سفید، میگو…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-sage"
            />
          </label>

          <div className="flex items-center gap-2 border border-pine/40 bg-[#fbf7ee] px-3 py-2">
            <SlidersHorizontal size={15} className="text-sage" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="bg-transparent text-sm font-semibold outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setInStock((v) => !v)}
            className={`flex items-center gap-1.5 border px-3 py-2 text-[0.8rem] font-bold ${
              inStock
                ? "border-pine bg-pine text-kraft"
                : "border-pine/40 bg-[#fbf7ee] text-ink/70"
            }`}
          >
            <PackageCheck size={15} />
            فقط موجود
          </button>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          <FilterChip active={cat === "all"} onClick={() => setCat("all")} label="همه" count={products.length} />
          {categories.map((c) => (
            <FilterChip
              key={c.slug}
              active={cat === c.slug}
              onClick={() => setCat(c.slug)}
              label={c.nameFa}
              count={counts.get(c.slug) ?? 0}
            />
          ))}
        </div>
      </div>

      {/* نوار تخفیف تعداد */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-2 border-dashed border-persimmon/60 bg-persimmon/8 px-4 py-3 text-[0.82rem]">
        <p className="font-bold text-persimmon-600">
          تخفیف پلکانی: سفارش بالای {faNum(2500000)} تومان {faNum(7)}٪ و بالای{" "}
          {faNum(5000000)} تومان {faNum(12)}٪ — خودکار در فاکتور اعمال می‌شود.
        </p>
        <p className="text-ink/60">مشتریان ثابت: امتیاز ماهانهٔ وفاداری</p>
      </div>

      {list.length === 0 ? (
        <div className="border-2 border-dashed border-pine/40 bg-[#fbf7ee] px-6 py-20 text-center">
          <p className="font-display text-3xl text-pine">چیزی پیدا نشد</p>
          <p className="mt-2 text-sm text-ink/60">
            با عبارت دیگری جست‌وجو کنید یا دسته را عوض کنید.
          </p>
          <button
            onClick={() => {
              setQ("");
              setCat("all");
              setInStock(false);
            }}
            className="btn btn-ghost mt-5"
          >
            پاک کردن فیلترها
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 0.05} className="h-full">
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>
      )}

      <p className="mt-8 text-center text-[0.78rem] text-ink/50">
        نمایش {faNum(list.length)} کالا از {faNum(products.length)} کالای فروشگاه
      </p>
    </>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 border px-3.5 py-1.5 text-[0.82rem] font-bold transition-colors ${
        active
          ? "border-pine bg-pine text-kraft"
          : "border-pine/35 bg-[#fbf7ee] text-ink/70 hover:border-pine"
      }`}
    >
      {label}
      <span className={`text-[0.7rem] ${active ? "text-sage-2" : "text-sage"}`}>
        {faNum(count)}
      </span>
    </button>
  );
}
