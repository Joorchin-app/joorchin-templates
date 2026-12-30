import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Filter, GitCompareArrows, LayoutGrid, List, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, isLtrTechnical, toFa } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { CATEGORIES, PRODUCTS, type CategoryKey, type Product } from "@/data/catalog";
import { CATEGORY_GLYPHS } from "@/components/glyphs";
import { ProductCard } from "@/components/Cards";
import UkSelect from "@/components/UkSelect";
import { ActionLink, Chip, Img, MaskedHeading, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";

const FEATURE_FILTERS = ["ColorVu", "PoE", "IP67", "میکروفون‌دار", "Starlight", "هوش مصنوعی", "۴K", "گارانتی تعویض"];

function brandLabel(brand: string) {
  return brand.replace(/\s*\(.*\)\s*$/, "").trim();
}

const BRAND_FILTERS = Array.from(new Set(PRODUCTS.map((p) => brandLabel(p.brand))));
const VALID_CATS = new Set<CategoryKey>(CATEGORIES.map((c) => c.key));

const SORTS = [
  { key: "popular", label: "پرفروش‌ترین" },
  { key: "cheap", label: "ارزان‌ترین" },
  { key: "expensive", label: "گران‌ترین" },
  { key: "rating", label: "بیشترین امتیاز" },
] as const;

type SortKey = (typeof SORTS)[number]["key"];
type ViewMode = "grid" | "list";

const SORT_OPTIONS = SORTS.map((s) => ({ value: s.key, label: s.label }));
const PRICE_MIN = 1500000;
const PRICE_MAX = Math.max(...PRODUCTS.map((p) => p.price));
const PRICE_MIN_PRODUCT = Math.min(...PRODUCTS.map((p) => p.price));
const VALID_SORTS = new Set<SortKey>(SORTS.map((s) => s.key));

function parseCats(raw: string | null): CategoryKey[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((v) => v.trim() as CategoryKey)
    .filter((v) => VALID_CATS.has(v));
}

function parseSort(raw: string | null): SortKey {
  return raw && VALID_SORTS.has(raw as SortKey) ? (raw as SortKey) : "popular";
}

function parseView(raw: string | null): ViewMode {
  return raw === "list" ? "list" : "grid";
}

function matchesFeatures(p: Product, selected: string[]) {
  if (selected.length === 0) return true;
  const haystack = [...p.features, p.name, p.summary, p.specs.protection, p.warranty].join(" ");
  return selected.every((f) => {
    if (f === "۴K") return /4K|8MP|8 مگا/.test(haystack);
    if (f === "هوش مصنوعی") return /AI|SMD|Face|Recogn|هوش|تشخیص چهره/.test(haystack);
    if (f === "گارانتی تعویض") return /گارانتی تعویض/.test(p.warranty);
    return haystack.includes(f);
  });
}

export default function Products() {
  const [params, setParams] = useSearchParams();
  const { pushToast } = useShop();

  const q = params.get("q") ?? "";
  const catParam = params.get("cat");
  const cats = useMemo(() => parseCats(catParam), [catParam]);
  const sort = parseSort(params.get("sort"));
  const view = parseView(params.get("view"));

  const [brands, setBrands] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [compare, setCompare] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset pagination when filtering or sorting changes (NOT when switching grid/list view)
  const filterKey = `${q}|${catParam ?? ""}|${brands.join(",")}|${features.join(",")}|${maxPrice}|${sort}`;
  const [pageState, setPageState] = useState({ key: filterKey, count: 12 });
  const visible = pageState.key === filterKey ? pageState.count : 12;

  function updateQueryParam(patch: { q?: string; cats?: CategoryKey[]; sort?: SortKey; view?: ViewMode }) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (patch.q !== undefined) {
          if (patch.q.trim()) next.set("q", patch.q);
          else next.delete("q");
        }
        if (patch.cats !== undefined) {
          if (patch.cats.length > 0) next.set("cat", patch.cats.join(","));
          else next.delete("cat");
        }
        if (patch.sort !== undefined) {
          if (patch.sort !== "popular") next.set("sort", patch.sort);
          else next.delete("sort");
        }
        if (patch.view !== undefined) {
          if (patch.view !== "grid") next.set("view", patch.view);
          else next.delete("view");
        }
        return next;
      },
      { replace: true },
    );
  }

  // Lock body scroll and support Escape for mobile filter drawer
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileFiltersOpen]);

  // Notify FloatingTools & Toaster when compare tray is visible
  useEffect(() => {
    if (compare.length > 0) document.body.dataset.compareOpen = "true";
    else delete document.body.dataset.compareOpen;
    return () => {
      delete document.body.dataset.compareOpen;
    };
  }, [compare.length]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const inTerm =
        !term ||
        [p.name, p.brand, p.form, p.summary, ...p.features].join(" ").toLowerCase().includes(term);
      const inCat = cats.length === 0 || cats.includes(p.category);
      const inBrand = brands.length === 0 || brands.includes(brandLabel(p.brand));
      const inPrice = p.price <= maxPrice;
      return inTerm && inCat && inBrand && inPrice && matchesFeatures(p, features);
    });
    const sorted = [...list];
    if (sort === "cheap") sorted.sort((a, b) => a.price - b.price);
    if (sort === "expensive") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sort === "popular") sorted.sort((a, b) => b.popularity - a.popularity);
    return sorted;
  }, [q, cats, brands, features, maxPrice, sort]);

  const handleQueryChange = (val: string) => {
    updateQueryParam({ q: val });
  };

  const toggleCat = (key: CategoryKey) => {
    const next = cats.includes(key) ? cats.filter((v) => v !== key) : [...cats, key];
    updateQueryParam({ cats: next });
  };

  const toggleBrand = (b: string) =>
    setBrands((prev) => (prev.includes(b) ? prev.filter((v) => v !== b) : [...prev, b]));

  const toggleFeature = (f: string) =>
    setFeatures((prev) => (prev.includes(f) ? prev.filter((v) => v !== f) : [...prev, f]));

  const handleSortChange = (next: string) => {
    updateQueryParam({ sort: parseSort(next) });
  };

  const handleViewChange = (next: ViewMode) => {
    updateQueryParam({ view: next });
  };

  const toggleCompare = (productId: string) => {
    setCompare((c) => {
      if (c.includes(productId)) return c.filter((x) => x !== productId);
      if (c.length >= 3) {
        pushToast("حداکثر ۳ کالا قابل مقایسه است.", "warn");
        return c;
      }
      return [...c, productId];
    });
  };

  function reset() {
    setBrands([]);
    setFeatures([]);
    setMaxPrice(PRICE_MAX);
    setPageState({ key: filterKey, count: 12 });
    setParams(view === "list" ? { view: "list" } : {}, { replace: true });
    pushToast(`فیلترها حذف شدند؛ همه ${toFa(PRODUCTS.length)} کالا نمایش داده می‌شود.`, "info");
  }

  const activeFilterCount =
    (q.trim() ? 1 : 0) + cats.length + brands.length + features.length + (maxPrice < PRICE_MAX ? 1 : 0);

  const activeChips: { key: string; label: string; remove: () => void; ltr?: boolean }[] = [
    ...(q.trim() ? [{ key: `q-${q}`, label: `«${q.trim()}»`, remove: () => handleQueryChange("") }] : []),
    ...cats.map((c) => ({
      key: `cat-${c}`,
      label: CATEGORIES.find((x) => x.key === c)?.fa ?? c,
      remove: () => toggleCat(c),
    })),
    ...brands.map((b) => ({ key: `brand-${b}`, label: b, remove: () => toggleBrand(b) })),
    ...features.map((f) => ({ key: `feat-${f}`, label: f, remove: () => toggleFeature(f), ltr: isLtrTechnical(f) })),
    ...(maxPrice < PRICE_MAX
      ? [{ key: "price", label: `تا ${faNumber(maxPrice)} تومان`, remove: () => setMaxPrice(PRICE_MAX) }]
      : []),
  ];

  const compareItems = PRODUCTS.filter((p) => compare.includes(p.id));
  const remaining = results.length - visible;

  const filterPanelProps = {
    q,
    cats,
    brands,
    features,
    maxPrice,
    activeFilterCount,
    onQueryChange: handleQueryChange,
    onToggleCat: toggleCat,
    onToggleBrand: toggleBrand,
    onToggleFeature: toggleFeature,
    onMaxPriceChange: setMaxPrice,
    onReset: reset,
  };

  return (
    <>
      <section className="bg-arch-grid relative overflow-hidden pt-10 pb-12 text-white sm:pb-14 lg:pt-14">
        <div className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionKicker tone="light">کاتالوگ ۰۲ — تجهیزات اصیل با گارانتی</SectionKicker>
            <MaskedHeading
              as="h1"
              immediate
              lines={["محصولات ایمن صنعت", <span key="y" className="text-brand-yellow">از دوربین تا زیرساخت ضبط</span>]}
              className="mt-3 text-3xl leading-[1.3] font-black text-white sm:text-4xl lg:text-[46px]"
            />
            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
              {toFa(PRODUCTS.length)} کالای منتخب در ۶ دسته تخصصی؛ دوربین بالت، دام، اسپیددام، تحت شبکه، دستگاه ضبط و
              متعلقات. با فیلترهای مهندسی، دقیقاً همان چیزی را پیدا کنید که پروژه شما لازم دارد.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:col-span-5">
            <div className="rounded-xl border border-white/10 bg-brand-surface p-3.5 sm:p-4">
              <dt className="text-[11px] font-medium text-gray-300">برند فعال</dt>
              <dd className="tnum mt-1 text-lg font-black text-brand-yellow">
                <span dir="ltr">{toFa(BRAND_FILTERS.length)}+</span>
              </dd>
            </div>
            <div className="rounded-xl border border-white/10 bg-brand-surface p-3.5 sm:p-4">
              <dt className="text-[11px] font-medium text-gray-300">گارانتی</dt>
              <dd className="tnum mt-1 text-lg font-black text-brand-yellow">تا ۳۶ ماه</dd>
            </div>
            <div className="col-span-2 rounded-xl border border-white/10 bg-brand-surface p-3.5 sm:col-span-1 sm:p-4">
              <dt className="text-[11px] font-medium text-gray-300">حداقل قیمت</dt>
              <dd className="tnum mt-1 text-lg font-black text-brand-yellow">
                {faNumber(PRICE_MIN_PRODUCT)}{" "}
                <span className="text-[11px] font-medium text-gray-300">تومان</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-brand-light py-8 sm:py-10 lg:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* -------------------------- desktop filters -------------------------- */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-[128px] max-h-[calc(100dvh-148px)] overflow-y-auto overscroll-contain rounded-2xl border border-gray-200 bg-white p-5 shadow-industrial">
              <FilterPanel idPrefix="desktop" {...filterPanelProps} />
            </div>
          </aside>

          {/* ------------------------------- results ------------------------------- */}
          <div className="lg:col-span-9">
            <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3.5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:p-4">
              <div className="flex items-center justify-between gap-3">
                <p aria-live="polite" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-steel">
                  <Filter aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-yellow" />
                  <span>
                    <strong className="tnum text-brand-graphite">{toFa(results.length)}</strong> کالا یافت شد
                  </span>
                  {cats.length > 0 && (
                    <span className="text-xs">
                      ({cats.map((c) => CATEGORIES.find((x) => x.key === c)?.fa).join("، ")})
                    </span>
                  )}
                </p>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-brand-light px-3.5 text-xs font-extrabold text-brand-graphite transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.97] lg:hidden"
                >
                  <SlidersHorizontal aria-hidden="true" className="h-4 w-4 text-brand-graphite" />
                  <span>فیلترها</span>
                  {activeFilterCount > 0 && (
                    <span className="tnum inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-yellow px-1.5 text-[11px] font-black text-brand-graphite">
                      {toFa(activeFilterCount)}
                    </span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 sm:shrink-0">
                <div className="min-w-0 flex-1 sm:w-52 sm:flex-initial">
                  <UkSelect
                    tone="light"
                    value={sort}
                    onChange={handleSortChange}
                    options={SORT_OPTIONS}
                    prefix="مرتب‌سازی:"
                    ariaLabel="مرتب‌سازی محصولات"
                    triggerClassName="px-3 py-2 text-xs"
                  />
                </div>
                <div className="flex shrink-0 rounded-xl border border-gray-200 bg-brand-light/60 p-0.5">
                  <button
                    type="button"
                    onClick={() => handleViewChange("grid")}
                    aria-label="نمایش شبکه‌ای"
                    aria-pressed={view === "grid"}
                    className={cn(
                      "flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.95] sm:h-9 sm:w-9",
                      view === "grid" ? "bg-brand-graphite text-brand-yellow" : "text-brand-steel hover:text-brand-graphite",
                    )}
                  >
                    <LayoutGrid aria-hidden="true" className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleViewChange("list")}
                    aria-label="نمایش لیستی"
                    aria-pressed={view === "list"}
                    className={cn(
                      "flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.95] sm:h-9 sm:w-9",
                      view === "list" ? "bg-brand-graphite text-brand-yellow" : "text-brand-steel hover:text-brand-graphite",
                    )}
                  >
                    <List aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.remove}
                    aria-label={`حذف فیلتر ${chip.label}`}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-brand-graphite px-2.5 py-1 text-xs font-bold text-brand-yellow transition-[transform,background-color] duration-150 ease-out hover:bg-brand-surface active:scale-[0.96] sm:min-h-0"
                  >
                    <span dir={chip.ltr ? "ltr" : undefined}>{chip.label}</span>
                    <X aria-hidden="true" className="h-3.5 w-3.5 text-gray-300" />
                  </button>
                ))}
                {activeChips.length > 1 && (
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-xs font-bold text-brand-graphite transition-[transform,border-color,color] duration-150 ease-out hover:border-red-400 hover:text-red-600 active:scale-[0.96] sm:min-h-0"
                  >
                    <RotateCcw aria-hidden="true" className="h-3 w-3" />
                    <span>حذف همه</span>
                  </button>
                )}
              </div>
            )}

            {results.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-brand-steel/40 bg-white px-6 py-14 text-center">
                <p className="text-base font-black text-brand-graphite">هیچ کالایی با این فیلترها پیدا نشد</p>
                <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-brand-steel">
                  سقف قیمت را بالاتر ببرید یا فناوری‌ها را کمتر کنید؛ یا با کارشناس ما مشخصات پروژه را در میان بگذارید.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <ActionLink onClick={reset}>بازنشانی فیلترها</ActionLink>
                  <ActionLink variant="outline" to={ROUTES.consultation}>
                    مشاوره فنی رایگان
                  </ActionLink>
                </div>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
                {results.slice(0, visible).map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onCompare={() => toggleCompare(p.id)}
                    compared={compare.includes(p.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {results.slice(0, visible).map((p) => (
                  <ProductRow
                    key={p.id}
                    product={p}
                    onCompare={() => toggleCompare(p.id)}
                    compared={compare.includes(p.id)}
                  />
                ))}
              </div>
            )}

            {remaining > 0 && (
              <div className="mt-10 flex justify-center">
                <ActionLink
                  variant="outline"
                  onClick={() =>
                    setPageState((prev) => ({
                      key: filterKey,
                      count: (prev.key === filterKey ? prev.count : 12) + 9,
                    }))
                  }
                >
                  نمایش بیشتر (<span className="tnum">{toFa(remaining)}</span> کالا)
                </ActionLink>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------- mobile filter drawer ------------------------ */}
      <div
        onClick={() => setMobileFiltersOpen(false)}
        aria-hidden={!mobileFiltersOpen}
        className={cn(
          "fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 ease-out lg:hidden",
          mobileFiltersOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="فیلترهای مهندسی"
        aria-hidden={!mobileFiltersOpen}
        className={cn(
          "fixed top-0 right-0 z-50 flex h-dvh w-[min(92vw,360px)] flex-col bg-white shadow-2xl transition-transform duration-250 ease-out lg:hidden",
          mobileFiltersOpen ? "translate-x-0" : "pointer-events-none translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="flex items-center gap-2 text-base font-black text-brand-graphite">
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4 text-brand-yellow" />
            <span>فیلترهای مهندسی</span>
          </h2>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            aria-label="بستن فیلترها"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-gray-200 text-brand-graphite transition-[transform,background-color] duration-150 ease-out active:scale-[0.94]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain p-5">
          <FilterPanel idPrefix="mobile" showHeader={false} {...filterPanelProps} />
        </div>

        <div className="flex items-center gap-2 border-t border-gray-200 bg-brand-light px-5 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))]">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl bg-brand-yellow px-4 text-sm font-extrabold text-brand-graphite transition-[transform,background-color] duration-150 ease-out active:scale-[0.97]"
          >
            مشاهده <span className="tnum mx-1">{toFa(results.length)}</span> کالا
          </button>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={reset}
              className="flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-gray-300 bg-white px-3.5 text-xs font-bold text-brand-graphite transition-[transform,border-color,color] duration-150 ease-out hover:border-red-400 hover:text-red-600 active:scale-[0.97]"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              <span>حذف</span>
            </button>
          )}
        </div>
      </aside>

      {/* ------------------------------ compare tray ------------------------------ */}
      {compareItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 shadow-2xl backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-brand-steel">
                <GitCompareArrows aria-hidden="true" className="h-3.5 w-3.5 text-brand-yellow" />
                مقایسه (<span className="tnum">{toFa(compareItems.length)}</span> از ۳):
              </span>
              {compareItems.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex max-w-[170px] items-center gap-1.5 rounded-lg bg-brand-light py-1 pr-2.5 pl-1.5 text-[11px] font-bold text-brand-graphite"
                >
                  <span className="truncate">{p.name}</span>
                  <button
                    type="button"
                    onClick={() => setCompare((c) => c.filter((x) => x !== p.id))}
                    aria-label={`حذف ${p.name} از مقایسه`}
                    className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-brand-steel transition-colors hover:bg-gray-200 hover:text-brand-graphite"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 sm:shrink-0 sm:justify-end">
              {compareItems.length >= 2 ? (
                <CompareTable items={compareItems} />
              ) : (
                <span className="text-[11px] text-brand-steel">برای مقایسه حداقل ۲ کالا انتخاب کنید.</span>
              )}
              <button
                type="button"
                onClick={() => setCompare([])}
                className="min-h-[38px] cursor-pointer rounded-xl border border-gray-200 px-3 text-[11px] font-bold text-brand-steel transition-colors hover:border-red-300 hover:text-red-600"
              >
                پاک کردن
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------ filter panel ------------------------------ */

function FilterPanel({
  idPrefix,
  showHeader = true,
  q,
  cats,
  brands,
  features,
  maxPrice,
  activeFilterCount,
  onQueryChange,
  onToggleCat,
  onToggleBrand,
  onToggleFeature,
  onMaxPriceChange,
  onReset,
}: {
  idPrefix: string;
  showHeader?: boolean;
  q: string;
  cats: CategoryKey[];
  brands: string[];
  features: string[];
  maxPrice: number;
  activeFilterCount: number;
  onQueryChange: (v: string) => void;
  onToggleCat: (c: CategoryKey) => void;
  onToggleBrand: (b: string) => void;
  onToggleFeature: (f: string) => void;
  onMaxPriceChange: (v: number) => void;
  onReset: () => void;
}) {
  const searchId = `${idPrefix}-product-search`;
  const priceId = `${idPrefix}-price-range`;
  const rangePct = Math.max(0, Math.min(100, ((maxPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100));

  return (
    <div className="space-y-5">
      {showHeader && (
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-black text-brand-graphite">
            <SlidersHorizontal aria-hidden="true" className="h-4 w-4 text-brand-yellow" /> فیلترهای مهندسی
          </h2>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2 text-xs font-bold text-brand-steel transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> حذف
            </button>
          )}
        </div>
      )}

      <div>
        <label htmlFor={searchId} className="sr-only">
          جستجو در نام، برند و فناوری
        </label>
        <div className="relative">
          <input
            id={searchId}
            value={q}
            onChange={(e) => onQueryChange(e.target.value)}
            dir="auto"
            enterKeyHint="search"
            placeholder="جستجو در نام، برند، فناوری…"
            className="min-h-[44px] w-full rounded-xl border border-gray-200 bg-brand-light py-2.5 pr-4 pl-10 text-base text-brand-graphite transition-[border-color,background-color] duration-150 ease-out placeholder:text-brand-steel focus:border-brand-yellow focus:bg-white focus:outline-none sm:min-h-[40px] sm:text-sm"
          />
          {q ? (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="پاک کردن متن جستجو"
              className="absolute top-1/2 left-1.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-brand-steel transition-colors hover:bg-gray-200 hover:text-brand-graphite"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          ) : (
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand-steel" />
          )}
        </div>
      </div>

      <div>
        <p className="mb-2.5 text-xs font-bold text-brand-steel">دسته‌بندی</p>
        <div className="grid grid-cols-2 gap-2">
          {CATEGORIES.map((c) => {
            const Glyph = CATEGORY_GLYPHS[c.key];
            const active = cats.includes(c.key);
            return (
              <button
                key={c.key}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleCat(c.key)}
                className={cn(
                  "flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-[11px] font-bold transition-[transform,border-color,background-color,color] duration-150 ease-out active:scale-[0.97]",
                  active
                    ? "border-brand-yellow bg-brand-yellow/15 text-brand-graphite"
                    : "border-gray-200 bg-white text-brand-steel hover:border-brand-steel/50 hover:text-brand-graphite",
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-light text-brand-graphite [&>svg]:h-7 [&>svg]:w-7">
                  <Glyph />
                </span>
                <span className="leading-4">{c.fa.replace("دوربین‌های ", "")}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold text-brand-steel">برند</p>
        <div className="flex flex-wrap gap-1.5">
          {BRAND_FILTERS.map((b) => {
            const active = brands.includes(b);
            return (
              <button
                key={b}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleBrand(b)}
                className={cn(
                  "min-h-[38px] cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-bold transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] lg:min-h-[32px] lg:text-[11px]",
                  active
                    ? "bg-brand-graphite text-brand-yellow"
                    : "bg-brand-light text-brand-graphite hover:bg-gray-200",
                )}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold text-brand-steel">فناوری</p>
        <div className="flex flex-wrap gap-1.5">
          {FEATURE_FILTERS.map((f) => {
            const active = features.includes(f);
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                dir={isLtrTechnical(f) ? "ltr" : undefined}
                onClick={() => onToggleFeature(f)}
                className={cn(
                  "min-h-[38px] cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-[transform,border-color,background-color,color] duration-150 ease-out active:scale-[0.96] lg:min-h-[32px] lg:text-[11px]",
                  active
                    ? "border-brand-yellow bg-brand-yellow/20 font-bold text-brand-graphite"
                    : "border-gray-200 bg-white text-brand-steel hover:border-brand-steel/50 hover:text-brand-graphite",
                )}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label htmlFor={priceId} className="text-xs font-bold text-brand-steel">
            سقف قیمت
          </label>
          <span className="tnum text-xs font-black text-brand-graphite">
            {faNumber(maxPrice)} <span className="font-medium text-brand-steel">تومان</span>
          </span>
        </div>
        <div className="py-2">
          <input
            id={priceId}
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={500000}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            style={{ "--range-pct": `${rangePct}%` } as CSSProperties}
            className="range-industrial w-full"
          />
        </div>
        <div className="flex items-center justify-between text-[10px] font-medium text-brand-steel">
          <span className="tnum">{faNumber(PRICE_MIN)}</span>
          <span className="tnum">{faNumber(PRICE_MAX)}</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- list row -------------------------------- */

function ProductRow({ product, onCompare, compared }: { product: Product; onCompare: () => void; compared: boolean }) {
  const { addToCart, pushToast } = useShop();
  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <article className="card-lift group grid grid-cols-[96px_minmax(0,1fr)] gap-3 rounded-2xl border border-gray-200 bg-white p-3 transition-[transform,border-color,box-shadow] duration-200 ease-out sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4 sm:p-4 md:flex md:flex-row">
      <Link
        to={`${ROUTES.products}/${product.id}`}
        className="relative h-24 w-24 shrink-0 self-start overflow-hidden rounded-xl bg-[#F8F9FA] sm:h-28 sm:w-[120px] md:h-36 md:w-44 md:self-auto"
      >
        <Img
          src={product.image}
          alt={product.name}
          fallbackText={product.form}
          className="card-img-zoom h-full w-full object-cover transition-transform duration-300 ease-out"
        />
        {product.oldPrice && (
          <span className="absolute top-1.5 right-1.5 rounded-md bg-brand-yellow px-1.5 py-0.5 text-[10px] font-black text-brand-graphite md:top-2 md:right-2">
            {off > 0 ? `${toFa(off)}٪ تخفیف` : "تخفیف"}
          </span>
        )}
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] text-brand-steel md:text-xs">{product.brand}</span>
          <span className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-brand-steel md:gap-1.5 md:text-[11px]">
            <span
              className={cn(
                "inline-block h-2 w-2 rounded-full",
                product.stock === "in" ? "bg-emerald-500" : product.stock === "low" ? "bg-amber-500" : "bg-gray-400",
              )}
            />
            <span className="md:hidden">
              {product.stock === "in" ? "موجود" : product.stock === "low" ? "محدود" : "سفارشی"}
            </span>
            <span className="hidden md:inline">
              {product.stock === "in" ? "موجود در انبار" : product.stock === "low" ? "تعداد محدود" : "سفارش‌گذاری ۷ روزه"}
            </span>
          </span>
        </div>
        <h3 className="mt-1 line-clamp-2 text-[13px] leading-5 font-extrabold text-brand-graphite sm:text-sm sm:leading-6 md:line-clamp-none md:text-base">
          <Link
            to={`${ROUTES.products}/${product.id}`}
            className="decoration-brand-yellow decoration-2 underline-offset-4 transition-colors hover:underline"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 hidden text-xs leading-6 text-brand-steel md:block">{product.summary}</p>
        <div className="mt-2 flex flex-wrap gap-1 md:mt-3 md:gap-1.5">
          {product.features.map((f) => (
            <Chip key={f}>{f}</Chip>
          ))}
        </div>
      </div>
      <div className="col-span-2 flex flex-wrap items-center justify-between gap-2.5 border-t border-gray-100 pt-2.5 md:col-span-1 md:w-52 md:shrink-0 md:flex-col md:flex-nowrap md:items-end md:justify-between md:gap-3 md:border-t-0 md:pt-0">
        <div className="flex flex-col items-start gap-0.5 md:w-full md:items-end">
          {product.oldPrice && (
            <span className="tnum text-[10px] leading-tight text-brand-steel line-through sm:text-[11px]">
              {faNumber(product.oldPrice)}
            </span>
          )}
          <span className="tnum whitespace-nowrap text-sm font-black text-brand-graphite sm:text-base">
            {faNumber(product.price)} <span className="text-[10px] font-medium text-brand-steel sm:text-[11px]">تومان</span>
          </span>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2 sm:flex-initial md:w-full md:flex-col md:items-stretch">
          <button
            type="button"
            onClick={() => {
              addToCart({ id: product.id, title: product.name, price: product.price, kind: "product", meta: product.brand });
              pushToast(`«${product.name}» به سبد خرید اضافه شد.`, "success");
            }}
            className="min-h-[40px] flex-1 cursor-pointer whitespace-nowrap rounded-xl bg-brand-yellow px-3.5 py-2 text-xs font-extrabold text-brand-graphite transition-[transform,background-color] duration-150 ease-out hover:bg-brand-yellow-hover active:scale-[0.97] sm:flex-initial sm:px-4"
          >
            افزودن به سبد
          </button>
          <button
            type="button"
            aria-pressed={compared}
            aria-label={compared ? `حذف «${product.name}» از مقایسه` : `افزودن «${product.name}» به مقایسه`}
            title={compared ? "در حال مقایسه" : "افزودن به مقایسه"}
            onClick={onCompare}
            className={cn(
              "flex min-h-[40px] w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border px-0 py-2 text-xs font-bold transition-[transform,border-color,background-color,color] duration-150 ease-out active:scale-[0.97] sm:w-auto sm:px-3 md:min-h-[38px] md:text-[11px]",
              compared
                ? "border-brand-yellow bg-brand-yellow/20 text-brand-graphite"
                : "border-gray-300 text-brand-steel hover:border-brand-graphite hover:text-brand-graphite",
            )}
          >
            <GitCompareArrows aria-hidden="true" className="h-4 w-4 sm:hidden" />
            <span className="hidden whitespace-nowrap sm:inline">
              {compared ? "در حال مقایسه" : "افزودن به مقایسه"}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------ compare table ----------------------------- */

function CompareTable({ items }: { items: Product[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const rows = [
    { k: "برند", get: (p: Product) => p.brand },
    { k: "نوع بدنه", get: (p: Product) => p.form },
    { k: "رزولوشن", get: (p: Product) => p.specs.resolution },
    { k: "لنز / زاویه", get: (p: Product) => p.specs.lens },
    { k: "دید در شب", get: (p: Product) => p.specs.ir },
    { k: "محافظت", get: (p: Product) => p.specs.protection },
    { k: "صدا", get: (p: Product) => p.specs.audio },
    { k: "گارانتی", get: (p: Product) => p.warranty },
    { k: "قیمت", get: (p: Product) => `${faNumber(p.price)} تومان` },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="min-h-[38px] cursor-pointer rounded-xl bg-brand-graphite px-4 py-2 text-xs font-bold text-brand-yellow transition-[transform,background-color] duration-150 ease-out hover:bg-brand-surface active:scale-[0.97]"
      >
        نمایش جدول مقایسه
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="جدول مقایسه محصولات"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-200 bg-brand-graphite px-5 py-4 text-white">
              <h2 className="flex items-center gap-2 text-sm font-black sm:text-base">
                <GitCompareArrows aria-hidden="true" className="h-4 w-4 text-brand-yellow" />
                <span>مقایسه فنی محصولات</span>
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن جدول مقایسه"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-auto overscroll-contain">
              <table className="w-full text-right text-xs">
                <thead className="sticky top-0 z-10 bg-brand-light">
                  <tr>
                    <th className="sticky right-0 z-20 bg-brand-light p-3 font-bold whitespace-nowrap text-brand-steel">
                      مشخصه
                    </th>
                    {items.map((p) => (
                      <th key={p.id} className="min-w-[190px] p-3 font-extrabold text-brand-graphite">
                        <Link
                          to={`${ROUTES.products}/${p.id}`}
                          onClick={() => setOpen(false)}
                          className="decoration-brand-yellow decoration-2 underline-offset-4 hover:underline"
                        >
                          {p.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.k} className="border-t border-gray-100">
                      <td className="sticky right-0 bg-white p-3 font-bold whitespace-nowrap text-brand-steel">
                        {r.k}
                      </td>
                      {items.map((p) => (
                        <td key={p.id} className="tnum p-3 text-brand-graphite">
                          {r.get(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
