import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useT } from "@/lib/store-i18n";
import {
  CATEGORIES,
  CATEGORY_FA,
  COLORS,
  GENDER_FA,
  ONE_SIZE,
  PRODUCTS,
  SIZES,
} from "@/data/catalog";
import { ProductCard } from "@/components/tt/bits.jsx";

const PRICE_BUCKETS = [
  { key: "b1", test: (p) => p.price < 500_000 },
  { key: "b2", test: (p) => p.price >= 500_000 && p.price < 800_000 },
  { key: "b3", test: (p) => p.price >= 800_000 && p.price < 1_000_000 },
  { key: "b4", test: (p) => p.price >= 1_000_000 },
];

const SORTS = ["featured", "price-asc", "price-desc", "rating", "newest"];

export default function Shop() {
  const { t, locale, num } = useT();
  const [searchParams, setSearchParams] = useSearchParams();

  const [cats, setCats] = useState(() => {
    const cat = searchParams.get("cat");
    return cat && CATEGORIES.includes(cat) ? [cat] : [];
  });
  const [gender, setGender] = useState(() => {
    const g = searchParams.get("gender");
    return g === "Men" || g === "Women" ? g : null;
  });
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("featured");
  const [sheetOpen, setSheetOpen] = useState(false);

  // Shareable URLs: keep gender/cat in the address bar.
  useEffect(() => {
    const next = new URLSearchParams();
    if (gender) next.set("gender", gender);
    if (cats.length === 1) next.set("cat", cats[0]);
    setSearchParams(next, { replace: true });
  }, [gender, cats, setSearchParams]);

  useEffect(() => {
    document.title = t("doc.shop");
  }, [t]);

  useEffect(() => {
    document.body.classList.toggle("tt-filters-open", sheetOpen);
    return () => document.body.classList.remove("tt-filters-open");
  }, [sheetOpen]);

  useEffect(() => {
    if (!sheetOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  const filtered = useMemo(() => {
    const bucket = PRICE_BUCKETS.find((b) => b.key === price);
    let list = PRODUCTS.filter((p) => {
      if (gender && p.gender !== gender && p.gender !== "Unisex") return false;
      if (cats.length && !cats.includes(p.category)) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c))) return false;
      if (bucket && !bucket.test(p)) return false;
      return true;
    });
    const rank = (p) => (p.badge === "Bestseller" ? 2 : p.badge === "New" ? 1 : 0);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === "newest") list = [...list].sort((a, b) => Number(b.newest) - Number(a.newest));
    else list = [...list].sort((a, b) => rank(b) - rank(a));
    return list;
  }, [gender, cats, sizes, colors, price, sort]);

  const activeCount = cats.length + sizes.length + colors.length + (price !== "all" ? 1 : 0) + (gender ? 1 : 0);
  const sizeOptions = [...SIZES, ONE_SIZE];
  const sizeOptionsFa = { [ONE_SIZE]: "فری سایز" };

  const toggle = (list, setList, value) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  function clearAll() {
    setCats([]);
    setSizes([]);
    setColors([]);
    setPrice("all");
    setGender(null);
  }

  const categoryLabel = (c) => (locale === "fa" ? CATEGORY_FA[c] || c : c);
  const genderLabel = (g) => (locale === "fa" ? GENDER_FA[g] || g : g);
  const priceLabel = (key) => t(`filters.${key}`);

  const pills = [
    ...(gender ? [{ spec: `gender:${gender}`, label: genderLabel(gender) }] : []),
    ...cats.map((c) => ({ spec: `cat:${c}`, label: categoryLabel(c) })),
    ...sizes.map((s) => ({ spec: `size:${s}`, label: `${t("filters.size")} ${s}` })),
    ...colors.map((c) => ({ spec: `color:${c}`, label: locale === "fa" ? COLORS[c].nameFa : COLORS[c].name })),
    ...(price !== "all" ? [{ spec: `price:${price}`, label: priceLabel(price) }] : []),
  ];

  function removePill(spec) {
    const [type, value] = spec.split(":");
    if (type === "gender") setGender(null);
    else if (type === "cat") setCats(cats.filter((c) => c !== value));
    else if (type === "size") setSizes(sizes.filter((s) => s !== value));
    else if (type === "color") setColors(colors.filter((c) => c !== value));
    else if (type === "price") setPrice("all");
  }

  const filterPanel = (
    <aside className={`filters ${sheetOpen ? "open" : ""}`} id="filters" aria-label={t("shop.filters")}>
      <div className="filters__head">
        <h2>{t("shop.filters")}</h2>
        <button type="button" className="icon-btn" onClick={() => setSheetOpen(false)} aria-label={t("common.close")}>
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
        </button>
      </div>
      <div className="filters__group">
        <h3>{t("filters.category")}</h3>
        <div>
          {CATEGORIES.map((c) => (
            <label className="check" key={c}>
              <input
                type="checkbox"
                checked={cats.includes(c)}
                onChange={() => toggle(cats, setCats, c)}
              />
              <span>{categoryLabel(c)}</span>
              <span className="count">{num(PRODUCTS.filter((p) => p.category === c).length)}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="filters__group">
        <h3>{t("filters.size")}</h3>
        <div className="chip-row">
          {sizeOptions.map((s) => (
            <button
              key={s}
              type="button"
              className={`chip ${sizes.includes(s) ? "on" : ""}`}
              onClick={() => toggle(sizes, setSizes, s)}
              aria-pressed={sizes.includes(s)}
            >
              {locale === "fa" ? sizeOptionsFa[s] || s : s}
            </button>
          ))}
        </div>
      </div>
      <div className="filters__group">
        <h3>{t("filters.colour")}</h3>
        <div className="swatch-row">
          {Object.entries(COLORS).map(([key, c]) => (
            <button
              key={key}
              type="button"
              className={`swatch ${colors.includes(key) ? "on" : ""}`}
              onClick={() => toggle(colors, setColors, key)}
              aria-pressed={colors.includes(key)}
            >
              <i style={{ background: c.hex }} />
              <span>{locale === "fa" ? c.nameFa : c.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="filters__group">
        <h3>{t("filters.price")}</h3>
        <div>
          <label className="radio">
            <input type="radio" name="price" checked={price === "all"} onChange={() => setPrice("all")} />
            <span>{t("filters.all")}</span>
          </label>
          {PRICE_BUCKETS.map((b) => (
            <label className="radio" key={b.key}>
              <input type="radio" name="price" checked={price === b.key} onChange={() => setPrice(b.key)} />
              <span>{priceLabel(b.key)}</span>
            </label>
          ))}
        </div>
      </div>
      <button type="button" className="btn btn--ghost filters__clear" onClick={clearAll}>
        {t("shop.clearAll")}
      </button>
      <button type="button" className="btn btn--primary filters__apply" onClick={() => setSheetOpen(false)}>
        {t("shop.showResults")}
      </button>
    </aside>
  );

  return (
    <>
      <section className="page-head wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ paddingTop: 0 }}>
          <Link to="/">{t("common.home")}</Link>
          <span>/</span>
          <span aria-current="page">{t("common.shop")}</span>
        </nav>
        <h1>{gender ? genderLabel(gender) : t("shop.title")}</h1>
        <p className="section-sub">{t("shop.sub")}</p>
      </section>

      <div className="wrap shop-layout">
        {filterPanel}
        <div className="sheet-backdrop" onClick={() => setSheetOpen(false)} aria-hidden="true" />

        <section className="shop-main" aria-label={t("common.shop")}>
          <div className="shop-toolbar">
            <button type="button" className="btn btn--ghost filters-toggle" onClick={() => setSheetOpen(true)}>
              <svg className="ic ic--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5.5h16l-6.2 7.2v5.1l-3.6 2.2v-7.3L4 5.5Z" /></svg>
              {t("shop.filters")}
              {activeCount > 0 ? <span className="pill-count">{num(activeCount)}</span> : null}
            </button>
            <p className="shop-count">{t("shop.showing", { n: num(filtered.length), total: num(PRODUCTS.length) })}</p>
            <label className="sort">
              {t("shop.sort")}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">{t("shop.sortFeatured")}</option>
                <option value="price-asc">{t("shop.sortPriceAsc")}</option>
                <option value="price-desc">{t("shop.sortPriceDesc")}</option>
                <option value="rating">{t("shop.sortRating")}</option>
                <option value="newest">{t("shop.sortNewest")}</option>
              </select>
            </label>
          </div>

          {pills.length > 0 ? (
            <div className="active-filters">
              {pills.map((pill) => (
                <button key={pill.spec} type="button" className="filter-pill" onClick={() => removePill(pill.spec)}>
                  {pill.label} <b>×</b>
                </button>
              ))}
            </div>
          ) : null}

          {filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 18.5C5 10.5 11 4.9 19.5 4.9c0 8.6-5.8 14.3-14 13.6Z" /><path d="M5.5 18.5C8.8 12.4 12.6 9 17 7.3" /></svg>
              <h2>{t("shop.emptyTitle")}</h2>
              <p>{t("shop.emptyText")}</p>
              <button type="button" className="btn btn--primary" onClick={clearAll}>
                {t("shop.clearAll")}
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
