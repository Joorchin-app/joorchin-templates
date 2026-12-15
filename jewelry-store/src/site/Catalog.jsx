import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  listCollections,
  useCategories,
  useProductSearch,
} from "@/api/plugins/ecommerce";
import { Search, SlidersHorizontal } from "lucide-react";
import { image } from "@/lib/images";
import Chrome, { Breadcrumb, Status, num, online, outward } from "./Chrome";
import { ProductGrid, productPath } from "./Store";

const pageSize = 12;
const campaign = {
  rings: ["انگشتر", "ara-rings"],
  necklaces: ["گردنبند", "ara-necklaces"],
  earrings: ["گوشواره", "ara-earrings"],
};
const sorts = [
  ["", "ترتیب پیشنهادی"],
  ["-created_at", "جدیدترین"],
  ["price", "کمترین قیمت"],
  ["-price", "بیشترین قیمت"],
];
function useCollections() {
  return useQuery({
    queryKey: ["ara", "collections"],
    queryFn: () => listCollections(),
    enabled: online,
    staleTime: 60_000,
  });
}

export function Collections() {
  const query = useCollections();
  const categories = useCategories({}, { enabled: online });
  return (
    <Chrome title="مجموعه‌ها | آرا">
      <div className="ara-shell ara-section">
        <Breadcrumb title="مجموعه‌ها" />
        <div className="ara-page-intro">
          <p className="ara-kicker" lang="en">
            THE COLLECTIONS
          </p>
          <h1>مجموعه‌های آرا</h1>
          <p>روایت‌هایی متفاوت برای سلیقه‌ها و لحظه‌های متفاوت.</p>
        </div>
        <Status query={query} empty="هنوز مجموعه‌ای منتشر نشده است.">
          {query.data?.length ? (
            <div className="ara-taxonomy">
              {query.data.map((row) => (
                <article key={row._id}>
                  {row.image && <img src={row.image} alt="" loading="lazy" />}
                  <div>
                    <h2>{row.name}</h2>
                    {row.description && <p>{row.description}</p>}
                    <Link
                      className="ara-text-link"
                      to={`/collections/${encodeURIComponent(row.slug || row._id)}`}
                    >
                      کشف مجموعه {outward}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </Status>
        <div className="ara-section-heading">
          <h2>بر اساس نوع زیور</h2>
        </div>
        {categories.data?.length > 0 && (
          <nav className="ara-category-links" aria-label="دسته‌های فروشگاه">
            {categories.data.map((row) => (
              <Link
                className="ara-text-link"
                key={row._id}
                to={`/categories/${encodeURIComponent(row.slug || row._id)}`}
              >
                {row.name} {outward}
              </Link>
            ))}
          </nav>
        )}
        <div className="ara-edits">
          {Object.entries(campaign).map(([slug, [label, key]]) => (
            <Link className="ara-edit" key={slug} to={`/categories/${slug}`}>
              <div className="ara-edit-image">
                <img
                  src={image(key, { width: 720, format: "webp" })}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="ara-edit-label">
                <h3>{label}</h3>
                {outward}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

function SearchField({ initial, suggestions }) {
  const [value, setValue] = useState(initial);
  const [settled, setSettled] = useState(initial);
  const [open, setOpen] = useState(false);
  const phrase = value.trim();
  useEffect(() => {
    const handle = setTimeout(() => setSettled(phrase), 280);
    return () => clearTimeout(handle);
  }, [phrase]);
  const matches = useProductSearch(
    { q: settled, limit: 4 },
    {
      enabled:
        online &&
        suggestions &&
        open &&
        settled.length >= 2 &&
        settled !== initial,
    },
  );
  const rows =
    open &&
    phrase === settled &&
    settled !== initial &&
    !matches.isFetching &&
    !matches.isError
      ? matches.data || []
      : [];
  return (
    <div
      className="ara-suggestions"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <label>
        جست‌وجو
        <input
          name="q"
          type="search"
          maxLength={120}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setValue(event.target.value);
            setOpen(true);
          }}
          placeholder="نام یا کد کالا"
        />
      </label>
      {rows.length > 0 && (
        <ul aria-label="پیشنهادهای جست‌وجو">
          {rows.map((row) => (
            <li key={row._id}>
              <Link to={productPath(row._id)}>{row.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Catalog({ mode = "catalog" }) {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const [resetCount, setResetCount] = useState(0);
  const categories = useCategories({}, { enabled: online });
  const collections = useCollections();
  const category =
    mode === "category"
      ? categories.data?.find((row) => row.slug === slug || row._id === slug)
      : null;
  const collection =
    mode === "collection"
      ? collections.data?.find((row) => row.slug === slug || row._id === slug)
      : null;
  const campaignEntry =
    mode === "category" && slug && Object.hasOwn(campaign, slug)
      ? campaign[slug]
      : null;
  const scope =
    mode === "category"
      ? categories
      : mode === "collection"
        ? collections
        : null;
  const missing = Boolean(scope?.isSuccess && !category && !collection);
  const pendingScope = Boolean(scope && !scope.isSuccess);
  const page = Math.min(
    1000,
    Math.max(1, Number.parseInt(params.get("page") || "1", 10) || 1),
  );
  const inputPrice = (key) => {
    const value = params.get(key);
    return value && /^\d{1,15}$/.test(value) ? Number(value) : undefined;
  };
  const min = inputPrice("minPrice"),
    max = inputPrice("maxPrice");
  const invalid = min != null && max != null && min > max;
  const sort = params.get("sort");
  const q = (params.get("q") || "").trim().slice(0, 120);
  const filters = {
    q,
    categoryId:
      category?._id ||
      (mode !== "category" ? params.get("category") || undefined : undefined),
    collectionId:
      collection?.slug ||
      collection?._id ||
      (mode !== "collection"
        ? params.get("collection") || undefined
        : undefined),
    minPrice: min,
    maxPrice: max,
    inStock:
      params.get("inStock") === "true"
        ? /** @type {const} */ ("true")
        : undefined,
    sort: sorts.some(([value]) => value === sort) ? sort : undefined,
    attributes: Object.fromEntries(
      [...params]
        .filter(([key, value]) => key.startsWith("attr.") && value)
        .map(([key, value]) => [key.slice(5), value]),
    ),
    limit: pageSize,
    skip: (page - 1) * pageSize,
    facets: /** @type {const} */ ("true"),
  };
  const query = useProductSearch(filters, {
    enabled: online && !missing && !pendingScope && !invalid,
  });
  const baseline = useProductSearch(
    {
      categoryId: filters.categoryId,
      collectionId: filters.collectionId,
      limit: 1,
      facets: "true",
    },
    { enabled: online && !missing && !pendingScope },
  );
  const facets = Array.isArray(baseline.data?.facets)
    ? baseline.data.facets
    : [];
  const results = query.data;
  const title =
    category?.name ||
    collection?.name ||
    campaignEntry?.[0] ||
    (mode === "search"
      ? "جست‌وجوی زیورآلات"
      : mode === "collection"
        ? "مجموعه"
        : mode === "category"
          ? "دسته‌بندی"
          : "فروشگاه زیورآلات");
  const cover =
    category?.image ||
    collection?.image ||
    (campaignEntry && image(campaignEntry[1], { width: 800, format: "webp" }));
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = new URLSearchParams();
    for (const [key, value] of data)
      if (String(value).trim()) next.set(key, String(value).trim());
    setParams(next);
  }
  function paginate(nextPage) {
    const next = new URLSearchParams(params);
    next.set("page", String(nextPage));
    setParams(next);
    document.getElementById("ara-results")?.focus();
  }
  return (
    <Chrome
      title={`${title} | آرا`}
      description={category?.description || collection?.description}
    >
      <div className="ara-shell ara-section">
        <Breadcrumb title={title} />
        <div className={`ara-page-intro${cover ? " with-cover" : ""}`}>
          <div>
            <p className="ara-kicker" lang="en">
              {mode === "search" ? "SEARCH THE EDIT" : "THE JEWELRY EDIT"}
            </p>
            <h1>{title}</h1>
            <p>
              {category?.description ||
                collection?.description ||
                "قطعه‌ای پیدا کنید که داستان شما را کامل کند."}
            </p>
          </div>
          {cover && <img src={cover} alt="" />}
        </div>
        <div className="ara-catalog">
          <form
            className="ara-filters"
            key={`${params}:${resetCount}`}
            onSubmit={submit}
          >
            <h2>
              <SlidersHorizontal size={18} aria-hidden="true" /> پالایش
            </h2>
            <SearchField initial={q} suggestions={mode === "search"} />

            {mode !== "category" && (
              <label>
                دسته‌بندی
                <select
                  name="category"
                  defaultValue={params.get("category") || ""}
                >
                  <option value="">همه</option>
                  {categories.data?.map((row) => (
                    <option key={row._id} value={row._id}>
                      {row.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {mode !== "collection" && (
              <label>
                مجموعه
                <select
                  name="collection"
                  defaultValue={params.get("collection") || ""}
                >
                  <option value="">همه</option>
                  {collections.data?.map((row) => (
                    <option key={row._id} value={row.slug || row._id}>
                      {row.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label>
              مرتب‌سازی
              <select name="sort" defaultValue={sort || ""}>
                {sorts.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <div className="ara-price-range">
              <label>
                از قیمت
                <input
                  name="minPrice"
                  type="number"
                  min="0"
                  max="999999999999999"
                  defaultValue={min}
                />
              </label>
              <label>
                تا قیمت
                <input
                  name="maxPrice"
                  type="number"
                  min="0"
                  max="999999999999999"
                  defaultValue={max}
                />
              </label>
            </div>
            <label className="ara-check">
              <input
                name="inStock"
                type="checkbox"
                value="true"
                defaultChecked={params.get("inStock") === "true"}
              />{" "}
              فقط موجود
            </label>
            {facets.map((facet) => (
              <label key={facet.key}>
                {facet.label}
                <select
                  name={`attr.${facet.key}`}
                  defaultValue={params.get(`attr.${facet.key}`) || ""}
                >
                  <option value="">همه</option>
                  {facet.values?.map((entry) => (
                    <option key={entry.value} value={entry.value}>
                      {entry.value} ({num.format(entry.count)})
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <button className="ara-button" type="submit">
              <Search size={16} aria-hidden="true" /> اعمال فیلتر
            </button>
            <button
              className="ara-plain"
              type="button"
              onClick={(event) => {
                event.currentTarget.form?.reset();
                setResetCount((count) => count + 1);
                setParams({});
              }}
            >
              پاک کردن فیلترها
            </button>
          </form>
          <section
            id="ara-results"
            tabIndex={-1}
            aria-label="نتایج"
            aria-busy={online && query.isFetching}
          >
            {invalid ? (
              <div className="ara-status" role="alert">
                حداقل قیمت نباید از حداکثر بیشتر باشد.
              </div>
            ) : pendingScope ? (
              <Status query={scope} />
            ) : missing ? (
              <div className="ara-status">
                این صفحه در فهرست فروشگاه نیست.{" "}
                <Link to="/products">مشاهدهٔ فروشگاه</Link>
              </div>
            ) : (
              <Status query={query} empty="زیوری مطابق این انتخاب پیدا نشد.">
                {results?.length || page > 1 ? (
                  <>
                    <p role="status" className="ara-count">
                      {num.format(results?.total ?? results?.length ?? 0)} نتیجه{" "}
                      {query.isFetching ? "· در حال به‌روزرسانی" : ""}
                    </p>
                    <ProductGrid rows={results || []} />
                    <div className="ara-pagination">
                      <button
                        disabled={page === 1 || query.isFetching}
                        onClick={() => paginate(page - 1)}
                      >
                        قبلی
                      </button>
                      <span>صفحهٔ {num.format(page)}</span>
                      <button
                        disabled={
                          query.isFetching ||
                          page * pageSize >=
                            (results?.total ?? results?.length ?? 0)
                        }
                        onClick={() => paginate(page + 1)}
                      >
                        بعدی
                      </button>
                    </div>
                  </>
                ) : null}
              </Status>
            )}
          </section>
        </div>
        {mode === "category" && collections.data?.length > 0 && (
          <section className="ara-section-heading">
            <h2>مجموعه‌های آرا</h2>
            <Link className="ara-text-link" to="/collections">
              مشاهدهٔ مجموعه‌ها {outward}
            </Link>
          </section>
        )}
      </div>
    </Chrome>
  );
}
