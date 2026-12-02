import Link from "next/link";
import { listProducts, facets, type Filters } from "@/lib/catalog";
import { ProductCard, Eyebrow } from "@/components/ui";
import FilterRail from "@/components/shop/FilterRail";
import SortSelect from "@/components/shop/SortSelect";

export const dynamic = "force-dynamic";

type Params = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const list = (v: string | string[] | undefined) => {
  const raw = one(v);
  return raw ? raw.split(",").filter(Boolean) : [];
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<Params> }) {
  const sp = await searchParams;

  const filters: Filters = {
    gender: one(sp.gender),
    category: one(sp.category),
    sizes: list(sp.sizes),
    colors: list(sp.colors),
    min: one(sp.min) ? Number(one(sp.min)) : undefined,
    max: one(sp.max) ? Number(one(sp.max)) : undefined,
    q: one(sp.q),
    sort: one(sp.sort),
  };

  const [items, f] = await Promise.all([listProducts(filters), facets()]);

  const title = filters.gender
    ? filters.gender === "men"
      ? "Men"
      : "Women"
    : filters.category
      ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1)
      : filters.q
        ? `Results for “${filters.q}”`
        : "The index";

  const chips: Array<{ label: string; clear: string }> = [];
  if (filters.gender) chips.push({ label: filters.gender === "men" ? "Men" : "Women", clear: "gender" });
  if (filters.category) chips.push({ label: filters.category, clear: "category" });
  filters.sizes?.forEach((s) => chips.push({ label: `Size ${s}`, clear: `sizes:${s}` }));
  filters.colors?.forEach((c) => chips.push({ label: c, clear: `colors:${c}` }));
  if (filters.min || filters.max)
    chips.push({
      label: filters.max ? `Under $${Math.round(filters.max / 100)}` : `$${Math.round((filters.min ?? 0) / 100)}+`,
      clear: "price",
    });

  return (
    <main className="mx-auto max-w-[1600px] px-4 md:px-8">
      <header className="border-b border-ink py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow tone="vermilion">Catalogue — updated today</Eyebrow>
            <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5.5rem)] leading-none">{title}</h1>
          </div>
          <div className="flex items-end gap-6">
            <p className="num text-sm text-muted">
              {items.length} {items.length === 1 ? "piece" : "pieces"} in stock
            </p>
            <SortSelect />
          </div>
        </div>

        {chips.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="label mr-1 text-muted">Active</span>
            {chips.map((c) => (
              <Link
                key={c.label + c.clear}
                href={{ pathname: "/shop", query: chipQuery(sp, c.clear) }}
                className="group flex items-center gap-2 border border-ink px-3 py-1.5 text-xs hover:bg-ink hover:text-paper"
              >
                {c.label}
                <span className="text-vermilion group-hover:text-paper">×</span>
              </Link>
            ))}
          </div>
        )}
      </header>

      <div className="grid gap-10 pb-24 pt-8 lg:grid-cols-[230px_1fr] lg:gap-14">
        <FilterRail
          facets={{
            sizes: f.sizes,
            colors: f.colors,
            categories: f.categories,
            min: f.min,
            max: f.max,
            count: f.count,
          }}
        />

        <section>
          {items.length === 0 ? (
            <div className="border border-rule px-6 py-20 text-center">
              <p className="display text-3xl">Nothing matches those filters.</p>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted">
                The index is deliberately small — seven pieces this season. Widen the search and
                something will fit.
              </p>
              <Link href="/shop" className="btn-ink mt-7">
                Reset the index
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8">
              {items.map((p, i) => (
                <ProductCard key={p.id} product={p} delay={Math.min(i, 5) * 0.05} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function chipQuery(sp: Params, clear: string) {
  const q: Record<string, string> = {};
  for (const [k, v] of Object.entries(sp)) {
    const val = Array.isArray(v) ? v[0] : v;
    if (val) q[k] = val;
  }
  if (clear === "price") {
    delete q.min;
    delete q.max;
  } else if (clear.includes(":")) {
    const [key, value] = clear.split(":");
    const rest = (q[key] ?? "").split(",").filter((s) => s && s !== value);
    if (rest.length) q[key] = rest.join(",");
    else delete q[key];
  } else {
    delete q[clear];
  }
  return q;
}
