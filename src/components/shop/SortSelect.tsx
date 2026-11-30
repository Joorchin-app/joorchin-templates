"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const OPTIONS = [
  ["", "Sort — Curated"],
  ["newest", "Newest first"],
  ["selling", "Best selling"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
  ["rating", "Highest rated"],
];

export default function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();

  return (
    <label className="flex items-center gap-2">
      <span className="label hidden text-muted sm:block">Sort</span>
      <select
        value={sp.get("sort") ?? ""}
        onChange={(e) => {
          const next = new URLSearchParams(sp.toString());
          if (e.target.value) next.set("sort", e.target.value);
          else next.delete("sort");
          router.push(`${pathname}?${next.toString()}`, { scroll: false });
        }}
        className="border border-rule bg-transparent px-3 py-2 text-xs uppercase tracking-[0.14em] outline-none hover:border-ink"
      >
        {OPTIONS.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
