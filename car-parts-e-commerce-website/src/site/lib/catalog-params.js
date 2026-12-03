const SORTS = ["featured", "price-asc", "price-desc", "rating", "newest", "name"];
function single(value) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}
function parseCatalogParams(params) {
  const brandParam = params.brand;
  const brandSlugs = Array.isArray(brandParam) ? brandParam.flatMap((value) => value.split(",")).filter(Boolean) : (brandParam ?? "").split(",").filter(Boolean);
  const sortParam = single(params.sort);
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
    page: Math.max(1, Number(single(params.page)) || 1)
  };
}
function buildQuery(current, patch) {
  const search = new URLSearchParams();
  const merged = {};
  for (const [key, value] of Object.entries(current)) merged[key] = value;
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) delete merged[key];
    else merged[key] = value;
  }
  for (const [key, value] of Object.entries(merged)) {
    if (value === null || value === void 0 || value === "" || value === "all") continue;
    if (Array.isArray(value)) {
      if (value.length === 0) continue;
      search.set(key, value.join(","));
      continue;
    }
    search.set(key, String(value));
  }
  if (patch.page === void 0 && current.page === void 0) search.delete("page");
  const query = search.toString();
  return query ? `?${query}` : "";
}
const PRICE_BANDS = [
  { label: "\u0632\u06CC\u0631 \u06F5\u06F0\u06F0 \u0647\u0632\u0627\u0631 \u062A\u0648\u0645\u0627\u0646", min: null, max: 5e5 },
  { label: "\u06F5\u06F0\u06F0 \u0647\u0632\u0627\u0631 \u062A\u0627 \u06F2 \u0645\u06CC\u0644\u06CC\u0648\u0646", min: 5e5, max: 2e6 },
  { label: "\u06F2 \u062A\u0627 \u06F5 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646", min: 2e6, max: 5e6 },
  { label: "\u06F5 \u062A\u0627 \u06F1\u06F5 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646", min: 5e6, max: 15e6 },
  { label: "\u0628\u0627\u0644\u0627\u06CC \u06F1\u06F5 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646", min: 15e6, max: null }
];
const CONDITION_OPTIONS = [
  { value: "new", label: "\u0646\u0648" },
  { value: "oem", label: "\u0627\u0635\u0644 (OE)" },
  { value: "refurb", label: "\u0628\u0627\u0632\u0633\u0627\u0632\u06CC \u06A9\u0627\u0631\u062E\u0627\u0646\u0647\u200C\u0627\u06CC" }
];
const SORT_OPTIONS = [
  { value: "featured", label: "\u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u0627\u0646" },
  { value: "price-asc", label: "\u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631\u06CC\u0646" },
  { value: "price-desc", label: "\u06AF\u0631\u0627\u0646\u200C\u062A\u0631\u06CC\u0646" },
  { value: "rating", label: "\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632" },
  { value: "newest", label: "\u062C\u062F\u06CC\u062F\u062A\u0631\u06CC\u0646" },
  { value: "name", label: "\u062A\u0631\u062A\u06CC\u0628 \u0627\u0644\u0641\u0628\u0627" }
];
export {
  CONDITION_OPTIONS,
  PRICE_BANDS,
  SORT_OPTIONS,
  buildQuery,
  parseCatalogParams
};
