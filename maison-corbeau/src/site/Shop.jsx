import { APP_ID } from "@/api/joorchin";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { listProducts, addToCart } from "@/api/plugins/ecommerce";
import { formatMoney } from "@/lib/money";
import config from "./config.json";
import Chrome from "./Chrome";
import { useBag, useLanguage } from "./state";
import ProductCard from "./ProductCard";
import { Newsletter } from "./Newsletter";
import {
  searchProducts,
  sortProducts,
  text,
  validateBag,
  words,
} from "./shared";

/** Demo catalog search/filter/sort, or the live plugin catalog when available. */
function ShopBody({ lang }) {
  const t = words[lang];
  const { add, openBag } = useBag();
  const [params, setParams] = useSearchParams();
  const collection = params.get("collection") || "all";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [mode, setMode] = useState("demo");
  const [liveRows, setLiveRows] = useState([]);
  const [liveOptions, setLiveOptions] = useState({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");

  const configured = Boolean(APP_ID?.trim());
  const categories = useMemo(
    () => [...new Map(config.products.map((p) => [p.categoryId, p.category])).values()],
    [],
  );
  const demo = useMemo(() => {
    const base = searchProducts(
      config.products,
      query,
      category,
      collection === "all" ? undefined : collection,
    );
    return sortProducts(base, sort);
  }, [query, category, collection, sort]);

  useEffect(() => {
    if (collection !== "all" && !config.collections.some((c) => c.id === collection))
      setParams({}, { replace: true });
  }, [collection, setParams]);

  async function loadLive() {
    if (!configured || pending) return;
    setPending(true);
    setStatus("");
    try {
      const rows = Array.from(await listProducts({ limit: 100 }));
      setLiveRows(rows);
      setMode("live");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  async function addLive(row) {
    if (!configured || pending) return;
    setPending(true);
    setStatus("");
    try {
      const id = row._id || row.id;
      const picked = liveOptions[id] ?? 0;
      const variantId =
        row.variants?.[picked]?.id ||
        row.variants?.[picked]?._id ||
        undefined;
      await addToCart(row._id || row.id, 1, variantId);
      setStatus("addedAtelier");
      setNote(t.pluginHint);
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  function onAdd(id) {
    add(id, 0, 1);
    setStatus("added");
  }

  const activeCollection = config.collections.find((c) => c.id === collection);
  const rows = mode === "live" ? liveRows : demo;

  return (
    <>
      <div className="wrap page-head">
        <nav className="breadcrumbs" aria-label={t.shop}>
          <Link to="/">{t.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{activeCollection ? text(activeCollection.title, lang) : t.shop}</span>
        </nav>
        <h1>
          {activeCollection
            ? text(activeCollection.title, lang)
            : lang === "fa"
              ? "همه‌ی قطعه‌ها"
              : "Every piece"}
        </h1>
        <p className="lead">
          {activeCollection
            ? text(activeCollection.body, lang)
            : lang === "fa"
              ? "مجموعه‌ی کامل پاییز و زمستان — پشم، ابریشم و پنبه، در سه لایه‌ی کمد."
              : "The full autumn–winter collection — wool, silk and cotton, in the three layers of a wardrobe."}
        </p>
      </div>

      <div className="wrap">
        <div className="toolbar">
          <label className="field field-grow">
            <span>{t.search}</span>
            <input
              type="search"
              value={query}
              placeholder={t.searchPlaceholder}
              onChange={(e) => setQuery(e.target.value)}
              disabled={mode === "live"}
            />
          </label>
          <label className="field">
            <span>{t.filter}</span>
            <select
              value={collection}
              onChange={(e) => {
                const value = e.target.value;
                setParams(value === "all" ? {} : { collection: value });
              }}
              disabled={mode === "live"}
            >
              <option value="all">{t.all}</option>
              {config.collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {text(c.title, lang)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{t.collections}</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              disabled={mode === "live"}
            >
              <option value="all">{t.all}</option>
              {categories.map((category) => (
                <option key={category.en} value={category.en}>
                  {text(category, lang)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{t.sort}</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              disabled={mode === "live"}
            >
              <option value="featured">{t.sortFeatured}</option>
              <option value="price-asc">{t.sortPriceAsc}</option>
              <option value="price-desc">{t.sortPriceDesc}</option>
              <option value="name">{t.sortName}</option>
            </select>
          </label>
          <span className="count">
            {rows.length} {t.results}
          </span>
        </div>

        <div className="section-head" style={{ marginBottom: "1.4rem" }}>
          <div className="segment" role="group" aria-label={t.products}>
            <button
              className={mode === "demo" ? "is-on" : ""}
              onClick={() => {
                setMode("demo");
                setStatus("");
              }}
              aria-pressed={mode === "demo"}
            >
              {t.demoMode}
            </button>
            <button
              className={mode === "live" ? "is-on" : ""}
              onClick={() => {
                if (mode === "live") setMode("demo");
                else loadLive();
              }}
              disabled={!configured || pending}
              aria-pressed={mode === "live"}
            >
              {pending ? t.sending : t.loadLive}
            </button>
          </div>
          {(query || category !== "all" || collection !== "all") &&
            mode === "demo" && (
              <button
                className="link-btn"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                  setSort("featured");
                  setParams({});
                }}
              >
                {t.clearFilters}
              </button>
            )}
        </div>

        <p className="notice" style={{ marginBottom: "1.6rem" }}>
          {mode === "live" ? t.liveHint : t.demoHint}
        </p>
        <p
          className="status"
          role="status"
          aria-live="polite"
          data-tone={status === "error" ? "error" : status ? "ok" : undefined}
        >
          {status === "error" ? t.error : t[status] || status}
        </p>

        {rows.length === 0 ? (
          <div className="empty">
            <p>{t.empty}</p>
            <button
              className="btn btn-ghost"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setParams({});
              }}
            >
              {t.clearFilters}
            </button>
          </div>
        ) : mode === "demo" ? (
          <div className="grid">
            {demo.map((card) => (
              <ProductCard key={card.id} card={card} lang={lang} onAdd={onAdd} />
            ))}
          </div>
        ) : (
          <div className="grid">
            {liveRows.map((row) => (
              <article className="card" key={row._id || row.id}>
                <div className="card-media card-placeholder">
                  <span>{t.liveLabel}</span>
                </div>
                <div className="card-body">
                  <span className="eyebrow">{row.sku || t.live}</span>
                  <h3 className="card-title">
                    {typeof row.title === "string" ? row.title : row.name}
                  </h3>
                  <p className="card-price">
                    <span>{formatMoney(row.price, row.currency)}</span>
                  </p>
                  <p className="muted small">{t.priceServer}</p>
                  {row.variants?.length > 0 && (
                    <label className="field">
                      <span>{t.variant}</span>
                      <select
                        value={liveOptions[row._id || row.id] ?? 0}
                        onChange={(e) =>
                          setLiveOptions({
                            ...liveOptions,
                            [row._id || row.id]: Number(e.target.value),
                          })
                        }
                      >
                        {row.variants.map((variant, index) => (
                          <option key={variant._id || variant.id || index} value={index}>
                            {variant.name || variant.title || variant.sku || `#${index + 1}`}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <div className="card-actions">
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => addLive(row)}
                      disabled={pending}
                    >
                      {t.addBag}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="status" role="status" aria-live="polite">
          {note}
        </p>
        <p className="notice" style={{ marginBlock: "2rem" }}>
          {text(config.note, lang)}
        </p>
      </div>

      <Newsletter lang={lang} />
      {note && (
        <button className="added-toast" onClick={() => { openBag(); setNote(""); }}>
          {t.addedAtelier} <span aria-hidden="true">→</span>
        </button>
      )}
    </>
  );
}

export default function Shop() {
  const [lang, setLang] = useLanguage();
  return (
    <Chrome lang={lang} setLang={setLang} validateBag={validateBag}>
      <ShopBody lang={lang} />
    </Chrome>
  );
}
