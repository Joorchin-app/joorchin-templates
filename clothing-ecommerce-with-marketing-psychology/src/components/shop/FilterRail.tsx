"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

type Facets = {
  sizes: string[];
  colors: string[];
  categories: string[];
  min: number;
  max: number;
  count: number;
};

const CAT_LABELS: Record<string, string> = {
  outerwear: "Outerwear",
  knitwear: "Knitwear",
  shirting: "Shirting",
  tailoring: "Tailoring",
  dresses: "Dresses",
  accessories: "Accessories",
};

const PRICE_BANDS: Array<{ label: string; min?: number; max?: number }> = [
  { label: "Under $200", max: 19999 },
  { label: "$200 – $349", min: 20000, max: 34999 },
  { label: "$350 – $499", min: 35000, max: 49999 },
  { label: "$500 and over", min: 50000 },
];

export default function FilterRail({ facets }: { facets: Facets }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  const apply = useCallback(
    (mutate: (next: URLSearchParams) => void) => {
      const next = new URLSearchParams(sp.toString());
      mutate(next);
      router.push(`${pathname}?${next.toString()}`, { scroll: false });
    },
    [sp, router, pathname],
  );

  const toggleList = (key: string, value: string) =>
    apply((next) => {
      const current = (next.get(key) ?? "").split(",").filter(Boolean);
      const idx = current.indexOf(value);
      if (idx >= 0) current.splice(idx, 1);
      else current.push(value);
      if (current.length) next.set(key, current.join(","));
      else next.delete(key);
    });

  const setScalar = (key: string, value: string | undefined) =>
    apply((next) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });

  const active = (key: string) => sp.get(key);
  const activeSizes = (active("sizes") ?? "").split(",").filter(Boolean);
  const activeColors = (active("colors") ?? "").split(",").filter(Boolean);
  const isPriceBand = (b: (typeof PRICE_BANDS)[number]) => {
    const min = active("min");
    const max = active("max");
    if (!min && !max) return false;
    return (b.min ? Number(min) === b.min : !min) && (b.max ? Number(max) === b.max : !max);
  };

  const clearAll = () => router.push(pathname, { scroll: false });

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="flex items-baseline justify-between border-b border-ink pb-3">
        <p className="label-lg">Refine</p>
        <button onClick={clearAll} className="label text-vermilion hover:underline">
          Clear all
        </button>
      </div>

      <Group title="Department">
        {[
          ["", "Everything"],
          ["men", "Men"],
          ["women", "Women"],
        ].map(([val, label]) => {
          const on = (active("gender") ?? "") === val;
          return (
            <button
              key={label}
              onClick={() => setScalar("gender", val || undefined)}
              className={`flex w-full items-center justify-between py-1.5 text-left text-sm transition-colors ${
                on ? "text-vermilion" : "text-ink hover:text-vermilion"
              }`}
            >
              <span className={on ? "font-medium" : ""}>{label}</span>
              <span className={`h-2.5 w-2.5 border ${on ? "border-vermilion bg-vermilion" : "border-rule"}`} />
            </button>
          );
        })}
      </Group>

      <Group title="Category">
        {facets.categories.map((c) => {
          const on = active("category") === c;
          return (
            <button
              key={c}
              onClick={() => setScalar("category", on ? undefined : c)}
              className={`flex w-full items-center justify-between py-1.5 text-left text-sm ${
                on ? "font-medium text-vermilion" : "hover:text-vermilion"
              }`}
            >
              <span>{CAT_LABELS[c] ?? c}</span>
              <span className={`h-2.5 w-2.5 border ${on ? "border-vermilion bg-vermilion" : "border-rule"}`} />
            </button>
          );
        })}
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-1.5 pt-1">
          {facets.sizes.map((s) => {
            const on = activeSizes.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggleList("sizes", s)}
                className={`num min-w-10 border px-2 py-1.5 text-xs transition ${
                  on ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Colour">
        <div className="space-y-2 pt-1">
          {facets.colors.map((c) => {
            const on = activeColors.includes(c);
            return (
              <button
                key={c}
                onClick={() => toggleList("colors", c)}
                className="flex w-full items-center gap-2.5 py-1 text-left text-sm"
              >
                <span
                  className={`h-3.5 w-3.5 border ${on ? "border-vermilion ring-1 ring-vermilion ring-offset-2 ring-offset-paper" : "border-ink/30"}`}
                  style={{ background: shadeFor(c) }}
                />
                <span className={on ? "font-medium" : ""}>{c}</span>
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Price">
        <div className="space-y-1.5 pt-1">
          {PRICE_BANDS.map((b) => {
            const on = isPriceBand(b);
            return (
              <button
                key={b.label}
                onClick={() =>
                  apply((next) => {
                    if (on) {
                      next.delete("min");
                      next.delete("max");
                    } else {
                      if (b.min) next.set("min", String(b.min));
                      else next.delete("min");
                      if (b.max) next.set("max", String(b.max));
                      else next.delete("max");
                    }
                  })
                }
                className={`num block w-full border px-3 py-2 text-left text-xs transition ${
                  on ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"
                }`}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </Group>

      <p className="mt-6 border-t border-rule pt-4 text-xs leading-relaxed text-muted">
        Everything ships from the atelier in Brooklyn. Duties are included in the price shown — no
        surprises on delivery.
      </p>
    </aside>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-rule py-5">
      <p className="label mb-2 text-muted">{title}</p>
      {children}
    </div>
  );
}

function shadeFor(name: string): string {
  const map: Record<string, string> = {
    Charcoal: "#3A3A38",
    Ivory: "#EFE7DA",
    Oatmeal: "#D9CFBC",
    Chocolate: "#4A342A",
    "Washed Indigo": "#3E4C63",
    Cognac: "#8A4B2A",
    "Heather Grey": "#B7B2AA",
  };
  return map[name] ?? "#CFC6B6";
}
