import { Link, useSearchParams } from "@/lib/router";
import CatalogFilters from "@/components/catalog-filters";
import PartCard from "@/components/part-card";
import SortSelect from "@/components/sort-select";
import { useAsync } from "@/lib/use-async";
import { buildQuery, parseCatalogParams } from "@/lib/catalog-params";
import { getBrandCounts, getBrands, getCategories, getCategoryCounts, listParts } from "@/lib/data";
import { formatNumber, tomanToCents } from "@/lib/format";

type RawParams = Record<string, string | string[] | undefined>;

function toRawParams(params: URLSearchParams): RawParams {
  const raw: RawParams = {};
  for (const [key, value] of params.entries()) {
    raw[key] = value;
  }
  return raw;
}

export default function CatalogPage() {
  const params = useSearchParams();
  const raw = toRawParams(params);
  const parsed = parseCatalogParams(raw);

  const { data } = useAsync(async () => {
    return Promise.all([
      getCategories(),
      getCategoryCounts(),
      getBrands(),
      getBrandCounts(),
      listParts({
        q: parsed.q || undefined,
        category: parsed.category ?? undefined,
        brand: parsed.brandSlugs.length > 0 ? parsed.brandSlugs : undefined,
        condition: parsed.condition ?? undefined,
        minPrice: parsed.minPriceDollars ? tomanToCents(parsed.minPriceDollars) : undefined,
        maxPrice: parsed.maxPriceDollars ? tomanToCents(parsed.maxPriceDollars) : undefined,
        inStock: parsed.inStock,
        dealsOnly: parsed.deals,
        sort: parsed.sort,
        page: parsed.page,
        perPage: 12,
      }),
    ]);
  }, [params.toString()]);

  if (!data) return null;
  const [categories, categoryCounts, brandList, brandCounts, result] = data;

  const current = Object.fromEntries(
    Object.entries(raw).flatMap(([key, value]) => {
      if (value === undefined) return [];
      return [[key, Array.isArray(value) ? value.join(",") : value] as const];
    }),
  );

  const pageHref = (page: number) => `/catalog${buildQuery(current, { page: String(page) })}`;
  const activeDepartment = categories.find((category) => category.slug === parsed.category);

  const from = (result.page - 1) * result.perPage + 1;
  const to = Math.min(result.total, result.page * result.perPage);

  return (
    <div className="shell py-10 lg:py-14">
      <nav className="flex items-center gap-2 text-[11px] text-zinc-500">
        <Link href="/" className="hover:text-white">
          خانه
        </Link>
        <span>/</span>
        <span className="text-zinc-300">کاتالوگ</span>
        {activeDepartment ? (
          <>
            <span>/</span>
            <span className="text-accent">{activeDepartment.name}</span>
          </>
        ) : null}
      </nav>

      <header className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="display text-3xl text-white sm:text-4xl">
            {activeDepartment ? activeDepartment.name : "همه‌ی قطعات"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-loose text-zinc-400">
            {activeDepartment
              ? activeDepartment.description
              : "همه‌ی قطعات شبکه، قابل فیلتر بر اساس گروه، سازنده، وضعیت، قیمت و موجودی. شمارش موجودی هر ۹۰ ثانیه به‌روزرسانی می‌شود."}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <p className="kicker">
            {result.total === 0
              ? "نتیجه‌ای پیدا نشد"
              : `نمایش ${formatNumber(from)} تا ${formatNumber(to)} از ${formatNumber(result.total)}`}
          </p>
          <SortSelect value={parsed.sort} />
        </div>
      </header>

      {parsed.q ? (
        <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl bg-surface-2/60 px-4 py-3 text-sm">
          <span className="text-zinc-400">عبارت جست‌وجو:</span>
          <span className="font-semibold text-white">«{parsed.q}»</span>
          <Link
            href={`/catalog${buildQuery(current, { q: null, page: null })}`}
            className="ms-2 text-[10px] font-semibold text-accent hover:text-accent-soft"
          >
            پاک کردن
          </Link>
        </div>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <CatalogFilters
            categories={categories.map((category) => ({
              slug: category.slug,
              name: category.name,
              count: categoryCounts.get(category.slug) ?? 0,
            }))}
            brands={brandList.map((brand) => ({
              slug: brand.slug,
              name: brand.name,
              count: brandCounts.get(brand.slug) ?? 0,
            }))}
            active={{
              q: parsed.q,
              category: parsed.category,
              brandSlugs: parsed.brandSlugs,
              condition: parsed.condition,
              minPriceDollars: parsed.minPriceDollars,
              maxPriceDollars: parsed.maxPriceDollars,
              inStock: parsed.inStock,
              deals: parsed.deals,
            }}
          />
        </div>

        <div>
          {result.items.length === 0 ? (
            <div className="card flex flex-col items-center justify-center gap-4 p-14 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2 text-2xl">
                🔍
              </span>
              <div>
                <p className="display text-lg text-white">هیچ قطعه‌ای با این فیلترها پیدا نشد</p>
                <p className="mt-2 text-sm leading-loose text-zinc-500">
                  بازه‌ی قیمت را گسترده‌تر کنید، سازنده را بردارید یا کد قطعه را جست‌وجو کنید.
                </p>
              </div>
              <Link href="/catalog" className="btn-primary">
                بازنشانی کاتالوگ
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((part) => (
                <PartCard key={part.id} part={part} />
              ))}
            </div>
          )}

          {result.pages > 1 ? (
            <nav className="mt-10 flex flex-wrap items-center justify-center gap-2">
              {result.page > 1 ? (
                <Link href={pageHref(result.page - 1)} className="btn-dark h-10 px-4 text-xs">
                  ← قبلی
                </Link>
              ) : null}
              {Array.from({ length: result.pages }, (_, index) => index + 1)
                .filter((page) => page === 1 || page === result.pages || Math.abs(page - result.page) <= 2)
                .map((page, index, array) => (
                  <span key={page} className="flex items-center gap-2">
                    {index > 0 && page - array[index - 1] > 1 ? (
                      <span className="mono text-xs text-zinc-600">…</span>
                    ) : null}
                    <Link
                      href={pageHref(page)}
                      aria-current={page === result.page ? "page" : undefined}
                      className={`mono flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-xs font-bold transition ${
                        page === result.page
                          ? "bg-accent text-white"
                          : "bg-surface-2 text-zinc-400 ring-1 ring-white/10 hover:text-white"
                      }`}
                    >
                      {formatNumber(page)}
                    </Link>
                  </span>
                ))}
              {result.page < result.pages ? (
                <Link href={pageHref(result.page + 1)} className="btn-dark h-10 px-4 text-xs">
                  بعدی →
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
