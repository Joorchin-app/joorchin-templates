import { useRouter, useSearchParams } from "@/site/lib/router";
import { SORT_OPTIONS, buildQuery } from "@/site/lib/catalog-params";
function SortSelect({ value }) {
  const router = useRouter();
  const params = useSearchParams();
  const current = Object.fromEntries(params.entries());
  return <label className="flex items-center gap-2 text-xs text-zinc-500">
      <span>ترتیب</span>
      <select
    value={value}
    onChange={(event) => {
      const next = buildQuery(current, { sort: event.target.value, page: null });
      router.push(`/catalog${next}`, { scroll: false });
    }}
    className="field h-10 w-auto py-0 text-sm"
    aria-label="ترتیب نتایج"
  >
        {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>
            {option.label}
          </option>)}
      </select>
    </label>;
}
export {
  SortSelect as default
};
