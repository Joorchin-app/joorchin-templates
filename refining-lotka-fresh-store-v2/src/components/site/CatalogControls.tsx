import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState, useTransition } from "react";
import { Search, SortAsc, X } from "lucide-react";

const SORTS = [
  { value: "newest", label: "پیشفرض پیشخوان" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "name", label: "الفبا" },
];

export default function CatalogControls({ total }: { total: number }) {
  const router = useNavigate();
  const [params] = useSearchParams();
  const [pending, startTransition] = useTransition();

  const apply = (next: Record<string, string | null>) => {
    const q = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v === null || v === "") q.delete(k);
      else q.set(k, v);
    }
    startTransition(() => {
      router(`/products${q.toString() ? `?${q}` : ""}`, { replace: true, preventScrollReset: true });
    });
  };

  const q = params.get("q") ?? "";
  const sort = params.get("sort") ?? "newest";
  // Controlled input: an uncontrolled defaultValue kept showing the old query
  // after "remove filters" navigation, lying about the active filter.
  const [value, setValue] = useState(q);
  useEffect(() => setValue(q), [q]);

  return (
    <div className="flex flex-col gap-3 border-b border-kraft-line pb-5 sm:flex-row sm:items-center">
      <form
        role="search"
        className="relative flex-1"
        onSubmit={(e) => {
          e.preventDefault();
          apply({ q: value.trim() || null });
        }}
      >
        <Search
          size={16}
          className="pointer-events-none absolute inset-y-0 right-3 my-auto text-ink-faint"
        />
        <input
          type="search"
          name="q"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="جستجو در پیشخوان…"
          aria-label="جستجوی محصول"
          className="field pl-11 pr-9 [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button
            type="button"
            aria-label="پاک کردن جستجو"
            onClick={() => {
              setValue("");
              apply({ q: null });
            }}
            className="absolute inset-y-0 left-1 my-auto grid h-11 w-11 place-items-center text-ink-faint hover:text-pine"
          >
            <X size={16} />
          </button>
        )}
      </form>

      <div className="flex items-center gap-3">
        <label className="relative flex items-center">
          <SortAsc size={15} className="pointer-events-none absolute right-3 text-ink-faint" />
          <span className="sr-only">مرتب‌سازی</span>
          <select
            value={sort}
            onChange={(e) => apply({ sort: e.target.value })}
            className="field min-h-11 cursor-pointer pr-9 sm:w-52"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <span
          className={`shrink-0 text-xs text-ink-faint transition-opacity ${
            pending ? "opacity-40" : "opacity-100"
          }`}
          aria-live="polite"
        >
          {total} قلم
        </span>
      </div>
    </div>
  );
}
