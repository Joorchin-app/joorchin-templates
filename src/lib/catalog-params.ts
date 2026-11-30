import type { SortKey } from "@/lib/queries";

export type ParsedParams = {
  q: string;
  category: string | null;
  brandSlugs: string[];
  condition: string | null;
  minPriceDollars: number | null;
  maxPriceDollars: number | null;
  inStock: boolean;
  deals: boolean;
  sort: SortKey;
  page: number;
};

type RawParams = Record<string, string | string[] | undefined>;

const SORTS: SortKey[] = ["featured", "price-asc", "price-desc", "rating", "newest", "name"];

function single(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function parseCatalogParams(params: RawParams): ParsedParams {
  const brandParam = params.brand;
  const brandSlugs = Array.isArray(brandParam)
    ? brandParam.flatMap((value) => value.split(",")).filter(Boolean)
    : (brandParam ?? "").split(",").filter(Boolean);

  const sortParam = single(params.sort) as SortKey;
  const min = Number(single(params.min));
  const max = Number(single(params.max));

  return {
    q: single(params.q).trim(),
    category: single(params.category) || null,
    brandSlugs: Array.from(new Set(brandSlugs)),
    condition: single(params.condition) || null,
    minPriceDollars: Number.isFinite(min) && min > 0 ? min : null,
    maxPriceDollars: Number.isFinite(max) && max > 0 ? max : null,
    inStock: single(params.inStock) === "1",
    deals: single(params.deals) === "1",
    sort: SORTS.includes(sortParam) ? sortParam : "featured",
    page: Math.max(1, Number(single(params.page)) || 1),
  };
}

export type QueryPatch = Record<string, string | string[] | null | undefined>;

export function buildQuery(current: RawParams, patch: QueryPatch) {
  const search = new URLSearchParams();
  const merged: Record<string, string | string[] | undefined> = {};
  for (const [key, value] of Object.entries(current)) merged[key] = value;
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) delete merged[key];
    else merged[key] = value;
  }

  for (const [key, value] of Object.entries(merged)) {
    if (value === null || value === undefined || value === "" || value === "all") continue;
    if (Array.isArray(value)) {
      if (value.length === 0) continue;
      search.set(key, value.join(","));
      continue;
    }
    search.set(key, String(value));
  }
  if (patch.page === undefined && current.page === undefined) search.delete("page");
  const query = search.toString();
  return query ? `?${query}` : "";
}

/* بازه‌های قیمتی بر حسب تومان؛ در فیلتر به سنت (تقسیم بر ۱۰۰) تبدیل می‌شوند. */
export const PRICE_BANDS = [
  { label: "زیر ۵۰۰ هزار تومان", min: null, max: 500_000 },
  { label: "۵۰۰ هزار تا ۲ میلیون", min: 500_000, max: 2_000_000 },
  { label: "۲ تا ۵ میلیون تومان", min: 2_000_000, max: 5_000_000 },
  { label: "۵ تا ۱۵ میلیون تومان", min: 5_000_000, max: 15_000_000 },
  { label: "بالای ۱۵ میلیون تومان", min: 15_000_000, max: null },
];

export const CONDITION_OPTIONS = [
  { value: "new", label: "نو" },
  { value: "oem", label: "اصل (OE)" },
  { value: "refurb", label: "بازسازی کارخانه‌ای" },
];

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "انتخاب کارشناسان" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "rating", label: "بیشترین امتیاز" },
  { value: "newest", label: "جدیدترین" },
  { value: "name", label: "ترتیب الفبا" },
];
