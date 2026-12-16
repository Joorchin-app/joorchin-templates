import { useNavigate, useSearchParams } from "react-router-dom";
import { useTransition } from "react";
import { Search, SortAsc } from "lucide-react";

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

  return (
    <div className="flex flex-col gap-3 border-b border-kraft-line pb-5 sm:flex-row sm:items-center">
      <form
        role="search"
        className="relative flex-1"
        onSubmit={(e) => {
          e.preventDefault();
          const value = new FormData(e.currentTarget).get("q");
          apply({ q: String(value ?? "").trim() || null });
        }}
      >
        <Search
          size={16}
          className="pointer-events-none absolute inset-y-0 right-3 my-auto text-ink-faint"
        />
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="جستجو در پیشخوان…"
          aria-label="جستجوی محصول"
          className="field pr-9"
        />
      </form>

      <div className="flex items-center gap-3">
        <label className="relative flex items-center">
          <SortAsc size={15} className="pointer-events-none absolute right-3 text-ink-faint" />
          <span className="sr-only">مرتب‌سازی</span>
          <select
            value={sort}
            onChange={(e) => apply({ sort: e.target.value })}
            className="field cursor-pointer pr-9 sm:w-52"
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
