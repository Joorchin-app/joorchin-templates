import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Filter, LayoutGrid, List, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, toFa } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { CATEGORIES, PRODUCTS, type CategoryKey, type Product } from "@/data/catalog";
import { CATEGORY_GLYPHS } from "@/components/glyphs";
import { ProductCard } from "@/components/Cards";
import { ActionLink, Chip, Img, MaskedHeading, Reveal, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";

const FEATURE_FILTERS = ["ColorVu", "PoE", "IP67", "میکروفون‌دار", "Starlight", "هوش مصنوعی", "۴K", "گارانتی تعویض"];
const BRAND_FILTERS = Array.from(new Set(PRODUCTS.map((p) => p.brand.split(" ")[0])));
const SORTS = [
  { key: "popular", label: "پرفروش‌ترین" },
  { key: "cheap", label: "ارزان‌ترین" },
  { key: "expensive", label: "گران‌ترین" },
  { key: "rating", label: "بیشترین امتیاز" },
] as const;

const PRICE_MAX = Math.max(...PRODUCTS.map((p) => p.price));

function matchesFeatures(p: Product, selected: string[]) {
  if (selected.length === 0) return true;
  const haystack = [...p.features, p.name, p.summary, p.specs.protection, p.warranty].join(" ");
  return selected.every((f) => {
    if (f === "۴K") return /4K|8MP|8 مگا/.test(haystack);
    if (f === "هوش مصنوعی") return /AI|SMD|Face|Recogn|هوش/.test(haystack);
    if (f === "گارانتی تعویض") return /گارانتی تعویض/.test(p.warranty);
    return haystack.includes(f);
  });
}

export default function Products() {
  const [params, setParams] = useSearchParams();
  const { pushToast } = useShop();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cats, setCats] = useState<CategoryKey[]>((() => {
    const c = params.get("cat") as CategoryKey | null;
    return c ? [c] : [];
  })());
  const [brands, setBrands] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [visible, setVisible] = useState(12);
  const [compare, setCompare] = useState<string[]>([]);

  useEffect(() => {
    const nq = params.get("q") ?? "";
    setQ(nq);
  }, [params]);

  useEffect(() => {
    setVisible(12);
  }, [q, cats, brands, features, maxPrice, sort, view]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const inTerm =
        !term ||
        [p.name, p.brand, p.form, p.summary, ...p.features].join(" ").toLowerCase().includes(term);
      const inCat = cats.length === 0 || cats.includes(p.category);
      const inBrand = brands.length === 0 || brands.some((b) => p.brand.startsWith(b));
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

  const toggle = <T,>(arr: T[], value: T, setter: (v: T[]) => void) =>
    setter(arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]);

  function reset() {
    setQ("");
    setCats([]);
    setBrands([]);
    setFeatures([]);
    setMaxPrice(PRICE_MAX);
    setSort("popular");
    setParams({});
    pushToast("فیلترها حذف شدند؛ همه ۲۱ کالا نمایش داده می‌شود.", "info");
  }

  const compareItems = PRODUCTS.filter((p) => compare.includes(p.id));

  return (
    <>
      <section className="bg-arch-grid relative overflow-hidden pt-10 pb-14 text-white lg:pt-14">
        <div className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-end gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionKicker tone="light">کاتالوگ ۰۲ — تجهیزات اصیل با گارانتی</SectionKicker>
            <MaskedHeading
              lines={["محصولات ایمن صنعت", <span key="y" className="text-brand-yellow">از دوربین تا زیرساخت ضبط</span>]}
              className="mt-3 text-3xl leading-[1.22] font-black sm:text-4xl lg:text-[46px]"
            />
            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
              {toFa(PRODUCTS.length)} کالای منتخب در ۶ دسته تخصصی؛ دوربین بالت، دام، اسپیددام، تحت شبکه، دستگاه ضبط و
              متعلقات. با فیلترهای مهندسی، دقیقاً همان چیزی را پیدا کنید که پروژه شما لازم دارد.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-4 lg:col-span-5">
            {[
              { k: "برند فعال", v: "۶+" },
              { k: "حداقل قیمت", v: `${faNumber(Math.min(...PRODUCTS.map((p) => p.price)))}` },
              { k: "گارانتی", v: "تا ۳۶ ماه" },
            ].map((s) => (
              <div key={s.k} className="rounded-xl border border-white/10 bg-brand-surface p-4">
                <dt className="font-mono text-[10px] tracking-[0.14em] text-brand-steel uppercase">{s.k}</dt>
                <dd className="tnum mt-1 text-lg font-black text-brand-yellow">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-brand-light py-10 lg:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* ------------------------------- filters ------------------------------- */}
          <aside className="lg:col-span-3">
            <div className="sticky top-32 space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-industrial">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-black text-brand-graphite">
                  <SlidersHorizontal className="h-4 w-4 text-brand-yellow" /> فیلترهای مهندسی
                </h3>
                <button onClick={reset} className="flex items-center gap-1 text-[11px] font-bold text-brand-steel transition hover:text-red-500">
                  <RotateCcw className="h-3.5 w-3.5" /> حذف
                </button>
              </div>

              <div className="relative">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="جستجو در نام، برند، فناوری..."
                  className="w-full rounded-xl border border-gray-200 bg-brand-light py-2.5 pr-4 pl-9 text-sm focus:border-brand-yellow focus:bg-white focus:outline-none"
                />
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-brand-steel" />
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] tracking-[0.14em] text-brand-steel uppercase">دسته‌بندی</p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((c) => {
                    const Glyph = CATEGORY_GLYPHS[c.key];
                    const active = cats.includes(c.key);
                    return (
                      <button
                        key={c.key}
                        onClick={() => toggle(cats, c.key, setCats)}
                        className={cn(
                          "flex flex-col items-center gap-1 rounded-xl border p-2 text-[11px] font-bold transition",
                          active ? "border-brand-yellow bg-brand-yellow/10 text-brand-graphite" : "border-gray-200 text-brand-steel hover:border-brand-steel/50",
                        )}
                      >
                        <span className="scale-[0.42]">
                          <Glyph />
                        </span>
                        <span className="-mt-3.5">{c.fa.replace("دوربین‌های ", "")}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] tracking-[0.14em] text-brand-steel uppercase">برند</p>
                <div className="flex flex-wrap gap-1.5">
                  {BRAND_FILTERS.map((b) => (
                    <button
                      key={b}
                      onClick={() => toggle(brands, b, setBrands)}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-[11px] font-bold transition",
                        brands.includes(b) ? "bg-brand-graphite text-brand-yellow" : "bg-brand-light text-brand-graphite hover:bg-gray-200",
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] tracking-[0.14em] text-brand-steel uppercase">فناوری</p>
                <div className="flex flex-wrap gap-1.5">
                  {FEATURE_FILTERS.map((f) => (
                    <button
                      key={f}
                      onClick={() => toggle(features, f, setFeatures)}
                      className={cn(
                        "rounded-md border px-2 py-1 text-[11px] font-semibold transition",
                        features.includes(f) ? "border-brand-yellow bg-brand-yellow/15 text-brand-graphite" : "border-gray-200 text-brand-steel hover:border-brand-steel/50",
                      )}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-brand-steel uppercase">سقف قیمت</p>
                  <span className="tnum text-xs font-black text-brand-graphite">{faNumber(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min={1500000}
                  max={PRICE_MAX}
                  step={500000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-brand-mist accent-brand-yellow"
                />
              </div>
            </div>
          </aside>

          {/* ------------------------------- results ------------------------------- */}
          <div className="lg:col-span-9">
            <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-sm text-brand-steel">
                <Filter className="h-4 w-4 text-brand-yellow" />
                <strong className="text-brand-graphite">{toFa(results.length)}</strong> کالا یافت شد
                {cats.length > 0 && <span className="text-xs">({cats.map((c) => CATEGORIES.find((x) => x.key === c)?.fa).join("، ")})</span>}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="rounded-xl border border-gray-200 bg-brand-light px-3 py-2 text-xs font-bold text-brand-graphite focus:border-brand-yellow focus:outline-none"
                >
                  {SORTS.map((s) => (
                    <option key={s.key} value={s.key}>
                      مرتب‌سازی: {s.label}
                    </option>
                  ))}
                </select>
                <div className="flex rounded-xl border border-gray-200 p-0.5">
                  <button
                    onClick={() => setView("grid")}
                    aria-label="نمایش شبکه‌ای"
                    className={cn("rounded-lg p-1.5", view === "grid" ? "bg-brand-graphite text-brand-yellow" : "text-brand-steel")}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    aria-label="نمایش لیستی"
                    className={cn("rounded-lg p-1.5", view === "list" ? "bg-brand-graphite text-brand-yellow" : "text-brand-steel")}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {(q || cats.length || brands.length || features.length) && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {[q && `«${q}»`, ...cats.map((c) => CATEGORIES.find((x) => x.key === c)?.fa ?? c), ...brands, ...features].filter(Boolean).map((chip) => (
                  <span key={chip as string} className="flex items-center gap-1 rounded-md bg-brand-graphite px-2 py-1 text-[11px] font-bold text-brand-yellow">
                    {chip}
                  </span>
                ))}
              </div>
            )}

            {results.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-brand-steel/40 bg-white p-14 text-center">
                <p className="text-base font-black text-brand-graphite">هیچ کالایی با این فیلترها پیدا نشد</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-brand-steel">
                  سقف قیمت را بالاتر ببرید یا فناوری‌ها را کمتر کنید؛ یا با کارشناس ما مشخصات پروژه را در میان بگذارید.
                </p>
                <div className="mt-6 flex justify-center">
                  <ActionLink onClick={reset}>بازنشانی فیلترها</ActionLink>
                </div>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.slice(0, visible).map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * 80}>
                    <ProductCard product={p} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {results.slice(0, visible).map((p, i) => (
                  <Reveal key={p.id} delay={i * 40}>
                    <ProductRow product={p} onCompare={() => setCompare((c) => (c.includes(p.id) ? c.filter((x) => x !== p.id) : c.length >= 3 ? (pushToast("حداکثر ۳ کالا قابل مقایسه است.", "warn"), c) : [...c, p.id]))} compared={compare.includes(p.id)} />
                  </Reveal>
                ))}
              </div>
            )}

            {visible < results.length && (
              <div className="mt-10 flex justify-center">
                <ActionLink variant="outline" onClick={() => setVisible((v) => v + 9)}>
                  نمایش بیشتر ({toFa(results.length - visible)} کالا)
                </ActionLink>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------ compare tray ------------------------------ */}
      {compareItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-brand-steel">مقایسه:</span>
              {compareItems.map((p) => (
                <span key={p.id} className="flex items-center gap-1 rounded-lg bg-brand-light px-2 py-1 text-[11px] font-bold text-brand-graphite">
                  {p.name.slice(0, 26)}…
                  <button onClick={() => setCompare((c) => c.filter((x) => x !== p.id))} aria-label="حذف">
                    <X className="h-3 w-3 text-brand-steel" />
                  </button>
                </span>
              ))}
            </div>
            {compareItems.length >= 2 ? (
              <CompareTable items={compareItems} />
            ) : (
              <span className="text-[11px] text-brand-steel">برای مقایسه حداقل ۲ کالا انتخاب کنید.</span>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------- list row -------------------------------- */

function ProductRow({ product, onCompare, compared }: { product: Product; onCompare: () => void; compared: boolean }) {
  const { addToCart, pushToast } = useShop();
  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-brand-yellow hover:shadow-industrial sm:flex-row">
      <Link
        to={`${ROUTES.products}/${product.id}`}
        className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-[#F8F9FA] sm:w-40"
      >
        <Img src={product.image} alt={product.name} fallbackText={product.form} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {product.oldPrice && <span className="absolute top-2 right-2 rounded bg-brand-yellow px-1.5 py-0.5 text-[10px] font-black text-brand-graphite">تخفیف</span>}
      </Link>
      <div className="flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-brand-steel">{product.brand}</span>
          <span className="flex items-center gap-1 text-[11px] font-bold text-brand-steel">
            <span className="relative flex h-2 w-2">
              <span className={cn("absolute inline-flex h-full w-full rounded-full opacity-70", product.stock === "in" ? "bg-emerald-400" : product.stock === "low" ? "bg-amber-400" : "bg-gray-400")} />
            </span>
            {product.stock === "in" ? "موجود در انبار" : product.stock === "low" ? "تعداد محدود" : "سفارش‌گذاری ۷ روزه"}
          </span>
        </div>
        <h3 className="mt-1 text-sm font-extrabold text-brand-graphite sm:text-base">
          <Link to={`${ROUTES.products}/${product.id}`} className="transition-colors hover:text-brand-yellow-hover">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-xs leading-6 text-brand-steel">{product.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.features.map((f) => (
            <Chip key={f}>{f}</Chip>
          ))}
        </div>
      </div>
      <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-gray-100 pt-3 sm:w-52 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
        <span className="tnum text-base font-black text-brand-graphite">{faNumber(product.price)} <span className="text-[11px] font-medium text-brand-steel">تومان</span></span>
        <div className="flex w-full flex-col gap-2 sm:w-full">
          <button
            onClick={() => {
              addToCart({ id: product.id, title: product.name, price: product.price, kind: "product", meta: product.brand });
              pushToast(`«${product.name}» به سبد خرید اضافه شد.`, "success");
            }}
            className="rounded-xl bg-brand-yellow py-2 text-xs font-extrabold text-brand-graphite transition hover:bg-brand-yellow-hover"
          >
            افزودن به سبد
          </button>
          <button
            onClick={onCompare}
            className={cn("rounded-xl border py-2 text-[11px] font-bold transition", compared ? "border-brand-yellow bg-brand-yellow/10 text-brand-graphite" : "border-gray-300 text-brand-steel hover:border-brand-graphite hover:text-brand-graphite")}
          >
            {compared ? "در حال مقایسه" : "افزودن به مقایسه"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ compare table ----------------------------- */

function CompareTable({ items }: { items: Product[] }) {
  const [open, setOpen] = useState(false);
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
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-xl bg-brand-graphite px-4 py-2 text-xs font-bold text-brand-yellow transition hover:bg-brand-surface"
      >
        {open ? "بستن جدول مقایسه" : "نمایش جدول مقایسه"}
      </button>
      {open && (
        <div className="absolute right-0 bottom-full mb-3 max-h-[60vh] w-[min(92vw,760px)] overflow-auto rounded-2xl border border-gray-200 bg-white shadow-2xl">
          <table className="w-full text-right text-xs">
            <thead className="bg-brand-light">
              <tr>
                <th className="sticky right-0 bg-brand-light p-3 font-bold text-brand-steel">مشخصه</th>
                {items.map((p) => (
                  <th key={p.id} className="min-w-[180px] p-3 font-extrabold text-brand-graphite">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.k} className="border-t border-gray-100">
                  <td className="sticky right-0 bg-white p-3 font-bold text-brand-steel">{r.k}</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3 text-brand-graphite">
                      {r.get(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
