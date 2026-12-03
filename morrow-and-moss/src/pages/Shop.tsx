import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, products } from "@/lib/catalog";
import { persianProducts } from "@/lib/catalog-fa";
import { ProductCard } from "@/components/storefront";
import { useLanguage, usePageTitle } from "@/components/language-provider";
import { categoryKeys, translate } from "@/lib/translations";

const normalizeSearch = (value: string) =>
  value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[̀-ͯͰ‎‏\s]/g, "");

export function ShopPage({ params }: { params: { category?: string } }) {
  const initialCategory = params.category ?? "All";
  const { t, locale, price, number, categoryName, localizeProduct } = useLanguage();
  const [category, setCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "All",
  );
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  usePageTitle(category === "All" ? t("shopAll") : categoryName(category));
  useEffect(() => {
    setCategory(categories.includes(initialCategory) ? initialCategory : "All");
  }, [initialCategory]);
  const filtered = useMemo(() => {
    const search = normalizeSearch(query);
    const list = products.filter((product) => {
      const fa = persianProducts[product.id];
      const searchable = normalizeSearch(
        [
          product.name,
          product.category,
          product.description,
          fa?.name,
          fa?.description,
          translate("fa", categoryKeys[product.category]),
        ].join(" "),
      );
      return (
        (category === "All" || product.category === category) &&
        (maxPrice === "all" || product.price < Number(maxPrice)) &&
        searchable.includes(search)
      );
    });
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    if (sort === "name")
      list.sort((a, b) =>
        localizeProduct(a).name.localeCompare(localizeProduct(b).name, locale),
      );
    if (sort === "top-rated") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, query, sort, maxPrice, locale, localizeProduct]);
  function pickCategory(value: string) {
    setCategory(value);
    setFiltersOpen(false);
    window.history.replaceState(
      null,
      "",
      value === "All" ? "#/shop" : `#/shop?category=${encodeURIComponent(value)}`,
    );
  }
  function clear() {
    pickCategory("All");
    setQuery("");
    setMaxPrice("all");
    setSort("featured");
  }
  return (
    <main className="shop-page">
      <div className="shop-hero">
        <div className="container-wide shop-hero-inner">
          <span className="eyebrow">{t("collectionEyebrow")}</span>
          <h1>
            {t("shopTitle")} <em>{t("shopEmphasis")}</em>
          </h1>
          <p>{t("shopIntro")}</p>
        </div>
      </div>
      <div className="container-wide shop-layout">
        <aside className={`shop-sidebar ${filtersOpen ? "shop-sidebar-open" : ""}`}>
          <div className="sidebar-heading">
            <span>{t("filters")}</span>
            <button
              className="mobile-filter-close"
              onClick={() => setFiltersOpen(false)}
              aria-label={t("closeFilters")}
            >
              <X size={20} />
            </button>
          </div>
          <div className="filter-group">
            <h3>{t("categories")}</h3>
            <div className="category-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => pickCategory(cat)}
                  className={category === cat ? "selected" : ""}
                >
                  <span>{cat === "All" ? t("shopAll") : categoryName(cat)}</span>
                  <span>
                    {number(
                      cat === "All"
                        ? products.length
                        : products.filter((product) => product.category === cat).length,
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group price-filter">
            <h3>{t("priceRange")}</h3>
            <label htmlFor="price-select">{t("showProducts")}</label>
            <select
              id="price-select"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            >
              <option value="all">{t("anyPrice")}</option>
              {[40, 75, 100].map((amount) => (
                <option value={amount} key={amount}>
                  {t("underPrice", { amount: price(amount) })}
                </option>
              ))}
            </select>
          </div>
          <div className="sidebar-note">
            <span>✳</span>
            <p>{t("sidebarNote")}</p>
          </div>
        </aside>
        <div className="shop-results">
          <div className="shop-toolbar">
            <div className="shop-toolbar-title">
              <span className="eyebrow">{t("theCollection")}</span>
              <h2>
                {category === "All" ? t("shopAll") : categoryName(category)}
                <span className="result-count"> ({number(filtered.length)})</span>
              </h2>
            </div>
            <div className="shop-controls">
              <button className="filter-toggle" onClick={() => setFiltersOpen(true)}>
                <SlidersHorizontal size={17} /> {t("filters")}
              </button>
              <label className="sort-control">
                <span>{t("sortBy")}</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label={t("sortProducts")}
                >
                  <option value="featured">{t("featured")}</option>
                  <option value="price-low">{t("priceLow")}</option>
                  <option value="price-high">{t("priceHigh")}</option>
                  <option value="top-rated">{t("topRated")}</option>
                  <option value="name">{t("nameAZ")}</option>
                </select>
              </label>
            </div>
          </div>
          <div className="shop-search">
            <Search size={19} strokeWidth={1.5} />
            <input
              type="search"
              dir="auto"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchProducts")}
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label={t("clearSearch")}>
                <X size={17} />
              </button>
            )}
          </div>
          {filtered.length ? (
            <div className="product-grid shop-product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <Search size={32} strokeWidth={1.2} />
              <h3>{t("nothingFound")}</h3>
              <p>{t("nothingFoundBody")}</p>
              <button onClick={clear} className="button button-dark">
                {t("clearFilters")}
              </button>
            </div>
          )}
        </div>
      </div>
      {filtersOpen && (
        <div className="filter-backdrop" onClick={() => setFiltersOpen(false)} />
      )}
    </main>
  );
}
