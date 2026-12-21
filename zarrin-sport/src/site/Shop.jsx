import { useMemo, useState } from "react";
import { APP_ID } from "@/api/joorchin";
import {
  addToCart,
  useCategories,
  useProductSearch,
} from "@/api/plugins/ecommerce";
import { SeoHead } from "@/seo/SeoHead";
import Chrome, { useLanguage } from "./Chrome";
import ProductCard from "./ProductCard";
import { useBag, useShopMode } from "./state";
import {
  searchProducts,
  sortProducts,
  text,
  words,
} from "./shared";
import config from "./config.json";

/** Sample/live catalogue mode switch — the two catalogues never mix. */
export function ModeSwitch({ mode, setMode, configured, lang }) {
  const t = words[lang];
  return (
    <div className="mode-switch" role="group" aria-label={t.catalog}>
      <button
        type="button"
        className={mode === "demo" ? "is-on" : ""}
        aria-pressed={mode === "demo"}
        onClick={() => setMode("demo")}
      >
        {t.demoMode}
      </button>
      <button
        type="button"
        className={mode === "live" ? "is-on" : ""}
        aria-pressed={mode === "live"}
        disabled={!configured}
        title={configured ? undefined : t.unavailable}
        onClick={() => setMode("live")}
      >
        {t.liveMode}
      </button>
    </div>
  );
}

/**
 * Catalogue page (`/catalog`): search, category filter and sort over the
 * illustrated sample catalogue, or the live store catalogue from the shop
 * plugin. Failures show the error and a retry; they never fall back to the
 * other catalogue.
 */
export default function Shop({ categoryId = "all" }) {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const { add } = useBag();
  const configured = Boolean(APP_ID?.trim());
  const [mode, setMode] = useShopMode(configured);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [category, setCategory] = useState(categoryId);
  const [status, setStatus] = useState("");
  const [pendingId, setPendingId] = useState("");

  const live = mode === "live" && configured;

  const liveCategories = useCategories({}, { enabled: live });
  const liveSearch = useProductSearch(
    {
      q: query.trim() || undefined,
      category: live && category !== "all" ? category : undefined,
      limit: 60,
    },
    { enabled: live },
  );

  const demoRows = useMemo(() => {
    const base = searchProducts(config.products, query, category);
    return sortProducts(base, sort);
  }, [query, category, sort]);

  const liveRows = useMemo(
    () => sortProducts(Array.from(liveSearch.data || []), sort),
    [liveSearch.data, sort],
  );

  const chips = live
    ? [
        { id: "all", label: t.all },
        ...Array.from(liveCategories.data || []).map((row) => ({
          id: row.slug || row._id,
          label: row.name || row.slug,
        })),
      ]
    : [
        { id: "all", label: t.all },
        ...config.categories.map((row) => ({
          id: row.id,
          label: text(row.title, lang),
        })),
      ];

  async function addLive(row) {
    if (pendingId) return;
    setPendingId(String(row._id || row.id));
    setStatus("");
    try {
      const variant = row.variants?.[0];
      await addToCart(row._id || row.id, 1, variant?.id || variant?._id);
      setStatus("pluginAdded");
    } catch {
      setStatus("error");
    } finally {
      setPendingId("");
    }
  }

  function addDemo(card) {
    add(card.id, 0, 1);
    setStatus("added");
  }

  const rows = live ? liveRows : demoRows;

  return (
    <Chrome>
      <SeoHead
        title={`${text(config.brand, lang)} — ${t.catalog}`}
        description={text(config.intro, lang)}
      />
      <main id="main">
        <section className="page-head">
          <span className="eyebrow">{t.catalog}</span>
          <h1>{t.catalog}</h1>
          <p className="lead">{text(config.intro, lang)}</p>
        </section>

        <section className="collection">
          <div className="toolbar">
            <label className="field field-grow">
              <span>{t.search}</span>
              <input
                type="search"
                value={query}
                placeholder={t.searchPlaceholder}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label className="field">
              <span>{t.sort}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">{t.sortFeatured}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
                <option value="name">{t.sortName}</option>
              </select>
            </label>
            <ModeSwitch
              mode={mode}
              setMode={setMode}
              configured={configured}
              lang={lang}
            />
            <span className="count">
              {rows.length} {t.results}
            </span>
          </div>

          <div className="chip-row" role="group" aria-label={t.filter}>
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`chip ${category === chip.id ? "is-on" : ""}`}
                aria-pressed={category === chip.id}
                onClick={() => setCategory(chip.id)}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <p className="notice" role="status">
            {live ? t.liveHint : t.demoHint}
          </p>
          <p role="status" className="notice">
            {live && liveSearch.isLoading ? t.loading : ""}
            {status ? t[status] || status : ""}
          </p>
          {live && liveSearch.isError && (
            <p className="notice error">
              {liveSearch.error?.message || t.error}{" "}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => liveSearch.refetch()}
              >
                {t.retry}
              </button>
            </p>
          )}

          {!live && rows.length === 0 && <p className="notice">{t.empty}</p>}
          {live && !liveSearch.isLoading && !liveSearch.isError && rows.length === 0 && (
            <p className="notice">{t.empty}</p>
          )}

          <div className="card-grid">
            {rows.map((card) => (
              <ProductCard
                key={live ? card._id || card.id : card.id}
                card={card}
                lang={lang}
                live={live}
                onAdd={live ? addLive : addDemo}
                disabled={live && Boolean(pendingId)}
              />
            ))}
          </div>
        </section>
      </main>
    </Chrome>
  );
}
