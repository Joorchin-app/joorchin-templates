import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useProductSearch, useCategories } from "@/api/plugins/ecommerce";
import { useEntityList } from "@/api/hooks";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows } from "@/site/lib/commerce";
import ProductCard from "@/site/components/ProductCard";

function routeFilters(initialCategory, initialQuery) {
  return { category: initialCategory, query: initialQuery };
}

export default function ProductsBrowser({ initialCategory = "", initialQuery = "" }) {
  const { locale, t, dir } = useSiteLanguage();
  const route = routeFilters(initialCategory, initialQuery);
  const [search, setSearch] = useState(() => route.query);
  const [submittedSearch, setSubmittedSearch] = useState(() => route.query);
  const [category, setCategory] = useState(() => route.category);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState("newest");
  const categoriesQuery = useCategories({}, { enabled: true });
  const categoryRows = asRows(categoriesQuery.data);
  const selectedCategory = categoryRows.find((row) => String(row._id) === category || String(row.slug) === category);
  const productsQuery = useProductSearch({
    ...(submittedSearch.trim() ? { q: submittedSearch.trim() } : {}),
    ...(selectedCategory?._id ? { categoryId: selectedCategory._id } : {}),
    ...(inStock ? { inStock: "true" } : {}),
    limit: 48,
    skip: 0,
  });
  const translationsQuery = useEntityList("product_copy", { limit: 100, sort: "created_at" });
  const translations = asRows(translationsQuery.data);
  const products = asRows(productsQuery.data);


  const sortedProducts = useMemo(() => {
    const rows = [...products];
    if (sort === "price-up") rows.sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "price-down") rows.sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === "title") rows.sort((a, b) => String(a.title || "").localeCompare(String(b.title || ""), locale));
    return rows;
  }, [products, sort, locale]);

  function submitSearch(event) {
    event.preventDefault();
    setSubmittedSearch(search.trim());
  }

  const hasFilters = Boolean(search || category || inStock);
  function clearFilters() {
    setSearch("");
    setSubmittedSearch("");
    setCategory("");
    setInStock(false);
  }

  return (
    <section className="catalog-section" dir={dir}>
      <div className="catalog-toolbar">
        <form className="catalog-search" onSubmit={submitSearch} role="search">
          <Search size={18} aria-hidden="true" />
          <label className="sr-only" htmlFor="catalog-search-input">{t("products.search")}</label>
          <input id="catalog-search-input" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("products.searchPlaceholder")} />
          <button className="search-submit" type="submit">{t("products.searchAction")}</button>
        </form>
        <label className="catalog-sort">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span>{t("products.sort")}</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="newest">{t("products.sortNewest")}</option>
            <option value="price-up">{t("products.sortPriceLow")}</option>
            <option value="price-down">{t("products.sortPriceHigh")}</option>
            <option value="title">{locale === "fa" ? "نام" : "Name"}</option>
          </select>
        </label>
        <label className="stock-filter">
          <input type="checkbox" checked={inStock} onChange={(event) => setInStock(event.target.checked)} />
          <span>{t("products.inStock")}</span>
        </label>
      </div>

      <div className="category-rail" aria-label={t("products.all")}>
        <button className={!category ? "category-pill is-active" : "category-pill"} type="button" onClick={() => setCategory("")}>{t("products.all")}</button>
        {categoryRows.map((row) => <button className={category === row._id || category === row.slug ? "category-pill is-active" : "category-pill"} key={row._id} type="button" onClick={() => setCategory(row._id)}>{locale === "en" ? row.nameEn || row.name : row.nameFa || row.name}</button>)}
        {hasFilters ? <button className="clear-filters" type="button" onClick={clearFilters}><X size={14} />{t("products.clearFilters")}</button> : null}
      </div>

      {categoriesQuery.error ? <p className="inline-alert" role="alert">{categoriesQuery.error.message}</p> : null}
      {productsQuery.isLoading ? <div className="catalog-state"><span className="loader-dot" /><p>{t("products.loading")}</p></div> : null}
      {productsQuery.error ? (
        <div className="catalog-state catalog-state-error" role="alert"><h2>{t("products.errorTitle")}</h2><p>{productsQuery.error.message}</p><button className="button button-outline" type="button" onClick={() => productsQuery.refetch()}>{t("common.retry")}</button></div>
      ) : null}
      {!productsQuery.isLoading && !productsQuery.error && sortedProducts.length === 0 ? (
        <div className="catalog-state"><span className="catalog-empty-mark" aria-hidden="true">—</span><h2>{t("products.emptyTitle")}</h2><p>{t("products.emptyBody")}</p>{hasFilters ? <button className="button button-outline" type="button" onClick={clearFilters}>{t("products.clearFilters")}</button> : <p className="muted-note">{t("setup.shopEmpty")}</p>}</div>
      ) : null}
      {!productsQuery.error && sortedProducts.length > 0 ? (
        <div className="product-grid">
          {sortedProducts.map((product, index) => <ProductCard key={product._id} product={product} translations={translations} index={index} />)}
        </div>
      ) : null}
      {translationsQuery.error ? <p className="inline-alert" role="status">{t("products.translationFallback")}</p> : null}
    </section>
  );
}
