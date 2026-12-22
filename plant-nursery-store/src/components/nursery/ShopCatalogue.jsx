import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Info, Search, SlidersHorizontal, Sprout, Truck, X } from "lucide-react";
import { APP_ID, listCollections, useCategories, useProductSearch } from "@/api/plugins/ecommerce";
import ProductCard from "@/components/nursery/ProductCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from "@/lib/nursery-content";
import { faNum } from "@/lib/nursery-ui";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;

/** Sort tokens the storefront search understands (`-created_at` newest). */
const SORTS = [
  { value: "", label: "پیشنهاد نهالستان" },
  { value: "-created_at", label: "تازه‌ترین‌ها" },
  { value: "price", label: "ارزان‌ترین" },
  { value: "-price", label: "گران‌ترین" },
];

function rowsOf(data) {
  if (Array.isArray(data)) return data;
  return data?.items || data?.data || data?.results || [];
}

function totalOf(data, rows) {
  const total = Number(data?.total);
  return Number.isFinite(total) ? total : rows.length;
}

/**
 * Live storefront catalogue with URL-driven search, category + stock
 * filters, sorting and pagination. When no app id is configured (local
 * preview) or the owner has not registered any product yet, clearly badged
 * sample rows are shown instead of a blank shelf; they are never
 * purchasable and never presented as server data.
 */
export default function ShopCatalogue({ heading, intro }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const collection = searchParams.get("collection") || "";
  const sort = searchParams.get("sort") || "";
  const onlyStock = searchParams.get("stock") === "1";
  const page = Math.max(1, Number(searchParams.get("page") || "1") || 1);

  const [term, setTerm] = useState(q);
  const lastPushedQ = useRef(q);

  useEffect(() => {
    if (q !== lastPushedQ.current) {
      lastPushedQ.current = q;
      setTerm(q);
    }
  }, [q]);

  useEffect(() => {
    if (term === q) return undefined;
    const timer = setTimeout(() => {
      const trimmed = term.trim();
      lastPushedQ.current = trimmed;
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (trimmed) next.set("q", trimmed);
          else next.delete("q");
          next.delete("page");
          return next;
        },
        { replace: true },
      );
    }, 350);
    return () => clearTimeout(timer);
  }, [term, q, setSearchParams]);

  const hasAppId = Boolean(APP_ID);
  const hasFilters = Boolean(q || category || collection || onlyStock || sort);
  const isUnfilteredFirstPage = !hasFilters && page === 1;

  const liveParams = useMemo(
    () => ({
      q: q || undefined,
      categoryId: category || undefined,
      collectionId: collection || undefined,
      sort: sort || undefined,
      inStock: onlyStock ? "true" : undefined,
      limit: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
      facets: "true",
    }),
    [q, category, collection, sort, onlyStock, page],
  );
  const liveQuery = useProductSearch(liveParams, { enabled: hasAppId });
  const liveEmpty =
    liveQuery.isSuccess && !liveQuery.isPlaceholderData && totalOf(liveQuery.data, rowsOf(liveQuery.data)) === 0;

  // Sample rows only ever stand in for a completely empty (or unconfigured)
  // shelf. If the initial unfiltered first page is already empty, skip the
  // redundant probe request.
  const probe = useProductSearch({ limit: 1 }, { enabled: hasAppId && liveEmpty && !isUnfilteredFirstPage });
  const probeTotal = probe.isSuccess ? totalOf(probe.data, rowsOf(probe.data)) : null;
  const demoMode = !hasAppId || (liveEmpty && isUnfilteredFirstPage) || probeTotal === 0;
  // Same key as the Collections page; only needed to name an active filter.
  const collectionsQuery = useQuery({
    queryKey: ["nursery-collections"],
    queryFn: () => listCollections(),
    enabled: hasAppId && Boolean(collection),
  });
  const collectionName = rowsOf(collectionsQuery.data).find((row) => (row._id || row.id) === collection)?.name;
  const categoriesQuery = useCategories({ limit: 50 }, { enabled: hasAppId && !demoMode });

  const categories = demoMode
    ? DEMO_CATEGORIES
    : rowsOf(categoriesQuery.data).map((row) => ({
        _id: row._id || row.id,
        name: row.name || row.title || "",
      }));

  const demoRows = useMemo(() => {
    if (!demoMode) return [];
    let rows = DEMO_PRODUCTS.filter((row) => {
      if (collection) return false; // samples belong to no collection
      if (category && row.categoryId !== category) return false;
      if (onlyStock && !(Number(row.stock) > 0)) return false;
      if (q) {
        const hay = `${row.title} ${row.description}`;
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sort === "price") rows = [...rows].sort((a, b) => a.price - b.price);
    else if (sort === "-price") rows = [...rows].sort((a, b) => b.price - a.price);
    else if (sort === "-created_at") rows = [...rows].reverse();
    return rows;
  }, [demoMode, category, collection, onlyStock, q, sort]);

  const liveRows = rowsOf(liveQuery.data);
  const rows = demoMode ? demoRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) : liveRows;
  const total = demoMode ? demoRows.length : totalOf(liveQuery.data, liveRows);
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const isLoading = demoMode ? false : liveQuery.isLoading || (liveEmpty && !isUnfilteredFirstPage && probe.isLoading);

  function updateParams(patch) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(patch)) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        if (!("page" in patch)) next.delete("page");
        return next;
      },
      { replace: true },
    );
  }

  function clearFilters() {
    lastPushedQ.current = "";
    setTerm("");
    setSearchParams({}, { replace: true });
  }

  return (
    <>
      <section className="nur-dotwash">
        <div className="container-max px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <h1 className="max-w-3xl font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">{heading}</h1>
          <p className="max-w-2xl pt-5 text-lg leading-9 text-muted-foreground">{intro}</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 pt-7 text-sm font-medium">
            <li className="flex items-center gap-2">
              <Truck className="size-5 text-primary" aria-hidden />
              ارسال با بسته‌بندی امن برای گیاه
            </li>
            <li className="flex items-center gap-2">
              <Sprout className="size-5 text-primary" aria-hidden />
              گیاه سالم، ریشه‌پر و آماده کاشت یا نگهداری
            </li>
            <li className="flex items-center gap-2">
              <Info className="size-5 text-primary" aria-hidden />
              راهنمای نور و آبیاری کنار هر محصول
            </li>
          </ul>
        </div>
      </section>

      <section aria-label="فهرست محصولات فروشگاه" className="container-max px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {demoMode ? (
          <p role="status" className="mb-8 flex items-start gap-2 rounded-2xl border border-border bg-subtle px-5 py-4 text-sm leading-7 text-muted-foreground">
            <Info className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
            <span>
              این‌ها <strong className="text-foreground">نمونه‌های نمایشی</strong> هستند تا شکل فروشگاه را ببینید؛ خریدشان فعال نیست.
              به‌محض اینکه محصولات واقعی با قیمت و موجودی در پنل فروشگاه ثبت شوند، همین‌جا با امکان خرید نمایش داده می‌شوند.
            </span>
          </p>
        ) : null}

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside aria-label="فیلتر و مرتب‌سازی محصولات" className="grid content-start gap-6">
            <div>
              <label htmlFor="shop-search" className="text-sm font-bold">
                جست‌وجو در گیاهان
              </label>
              <div className="relative pt-2">
                <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <Input
                  id="shop-search"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="مثلاً مونسترا یا خاک"
                  className="h-12 rounded-pill ps-12"
                />
              </div>
            </div>

            <fieldset>
              <legend className="flex items-center gap-2 text-sm font-bold">
                <SlidersHorizontal className="size-4 text-primary" aria-hidden />
                دسته‌بندی
              </legend>
              <div className="flex flex-wrap gap-2 pt-3">
                <button
                  type="button"
                  aria-pressed={category === ""}
                  onClick={() => updateParams({ category: "" })}
                  className={cn(
                    "rounded-pill border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    category === ""
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-card hover:bg-subtle",
                  )}
                >
                  همه گیاهان
                </button>
                {categories.map((row) => (
                  <button
                    key={row._id}
                    type="button"
                    aria-pressed={category === row._id}
                    onClick={() => updateParams({ category: category === row._id ? "" : row._id })}
                    className={cn(
                      "rounded-pill border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      category === row._id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card hover:bg-subtle",
                    )}
                  >
                    {row.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
              <span id="shop-stock-label" className="text-sm font-bold">
                فقط گیاهان موجود
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={onlyStock}
                aria-labelledby="shop-stock-label"
                onClick={() => updateParams({ stock: onlyStock ? "" : "1" })}
                className={cn(
                  "relative h-7 w-12 shrink-0 rounded-pill transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  onlyStock ? "bg-primary" : "bg-border",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1 size-5 rounded-full bg-card shadow transition-all",
                    onlyStock ? "start-6" : "start-1",
                  )}
                />
              </button>
            </div>

            {hasFilters ? (
              <Button type="button" variant="outline" onClick={clearFilters} className="rounded-pill">
                حذف همه فیلترها
              </Button>
            ) : null}
          </aside>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
              <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                {isLoading ? "در حال بارگذاری گیاهان…" : `${faNum(total)} محصول یافت شد`}
              </p>
              <div role="group" aria-label="مرتب‌سازی محصولات" className="flex flex-wrap gap-2">
                {SORTS.map((option) => (
                  <button
                    key={option.value || "default"}
                    type="button"
                    aria-pressed={sort === option.value}
                    onClick={() => updateParams({ sort: option.value })}
                    className={cn(
                      "rounded-pill border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      sort === option.value
                        ? "border-brand-900 bg-brand-900 text-brand-50"
                        : "border-input bg-card hover:bg-subtle",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {collection ? (
              <button
                type="button"
                onClick={() => updateParams({ collection: "" })}
                className="mb-5 inline-flex items-center gap-2 rounded-pill border border-primary bg-brand-50 px-4 py-2 text-sm font-bold transition hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                مجموعه: {collectionName || "انتخاب‌شده"}
                <X className="size-4" aria-hidden />
                <span className="sr-only">حذف فیلتر مجموعه</span>
              </button>
            ) : null}

            {isLoading ? (
              <LoadingState label="در حال بارگذاری گیاهان از فروشگاه…" />
            ) : !demoMode && liveQuery.isError ? (
              <ErrorState error={liveQuery.error} onRetry={() => liveQuery.refetch()} />
            ) : rows.length === 0 ? (
              <EmptyState
                title="گیاهی با این شرایط پیدا نشد"
                body="فیلترها یا عبارت جست‌وجو را تغییر دهید؛ اگر گیاهی مدنظرتان است و اینجا نیست، با ما تماس بگیرید تا موجودی روز را بررسی کنیم."
                action={
                  <Button type="button" variant="outline" className="rounded-pill" onClick={clearFilters}>
                    مشاهده همه گیاهان
                  </Button>
                }
              />
            ) : (
              <>
                <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {rows.map((product, index) => (
                    <li key={product._id || product.id || product.title}>
                      <ProductCard product={product} index={index} demo={demoMode} />
                    </li>
                  ))}
                </ul>

                {pageCount > 1 ? (
                  <nav aria-label="صفحه‌بندی محصولات" className="flex items-center justify-center gap-3 pt-10">
                    <Button
                      type="button"
                      variant="outline"
                      className="rounded-pill"
                      disabled={page <= 1}
                      onClick={() => updateParams({ page: String(page - 1) })}
                    >
                      <ChevronRight className="size-4" aria-hidden />
                      قبلی
                    </Button>
                    <span className="text-sm text-muted-foreground">
                      صفحه {faNum(page)} از {faNum(pageCount)}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      className="rounded-pill"
                      disabled={page >= pageCount}
                      onClick={() => updateParams({ page: String(page + 1) })}
                    >
                      بعدی
                      <ChevronLeft className="size-4" aria-hidden />
                    </Button>
                  </nav>
                ) : null}
              </>
            )}
          </div>
        </div>

        <div className="nur-bandwash mt-14 flex flex-wrap items-center justify-between gap-4 rounded-surface px-6 py-6 sm:px-8">
          <div>
            <h2 className="font-heading text-xl font-bold">بین دو گیاه مردد هستید؟</h2>
            <p className="pt-1 text-sm leading-7 text-muted-foreground">
              گیاه‌یاب با چند پرسش درباره نور و وقت رسیدگی، گزینه مناسب فضای شما را پیشنهاد می‌دهد.
            </p>
          </div>
          <Link
            to="/plant-finder"
            className="inline-flex items-center gap-2 rounded-pill bg-brand-900 px-5 py-2.5 text-sm font-bold text-brand-50 transition hover:bg-brand-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            شروع گیاه‌یابی
            <ArrowLeft className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
