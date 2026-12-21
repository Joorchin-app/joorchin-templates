import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { APP_ID } from "@/api/joorchin";
import { addToCart, useProductSearch } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import { SeoHead } from "@/seo/SeoHead";
import Chrome, { useLanguage } from "./Chrome";
import ProductCard from "./ProductCard";
import { ModeSwitch } from "./Shop";
import { useBag, useShopMode } from "./state";
import { sortProducts, text, words } from "./shared";
import config from "./config.json";

/**
 * Category landing (`/categories/:slug`): the category banner plus only that
 * category's products — the sample set in demo mode, `searchProducts` on the
 * live store otherwise.
 */
export default function Category() {
  const { slug } = useParams();
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const { add } = useBag();
  const configured = Boolean(APP_ID?.trim());
  const [mode, setMode] = useShopMode(configured);
  const [sort, setSort] = useState("featured");
  const [status, setStatus] = useState("");
  const live = mode === "live" && configured;

  const category = config.categories.find((row) => row.id === slug);
  const demoRows = useMemo(() => {
    const rows = config.products.filter((row) => row.categoryId === slug);
    return sortProducts(rows, sort);
  }, [slug, sort]);

  const liveSearch = useProductSearch(
    { category: slug, limit: 60 },
    { enabled: live && Boolean(slug) },
  );
  const liveRows = useMemo(
    () => sortProducts(Array.from(liveSearch.data || []), sort),
    [liveSearch.data, sort],
  );

  async function addLive(row) {
    setStatus("");
    try {
      const variant = row.variants?.[0];
      await addToCart(row._id || row.id, 1, variant?.id || variant?._id);
      setStatus("pluginAdded");
    } catch {
      setStatus("error");
    }
  }

  function addDemo(card) {
    add(card.id, 0, 1);
    setStatus("added");
  }

  const rows = live ? liveRows : demoRows;
  const title = category
    ? text(category.title, lang)
    : live
      ? slug
      : t.notFound;

  return (
    <Chrome>
      <SeoHead title={`${title} — ${text(config.brand, lang)}`} description={text(config.intro, lang)} />
      <main id="main">
        <section className="page-head breadcrumbs">
          <Link to="/">{t.home}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/catalog">{t.catalog}</Link>
          <span aria-hidden="true">/</span>
          <span>{title}</span>
        </section>

        {!category && !live && (
          <section className="collection">
            <h1>{t.notFound}</h1>
            <p className="notice">{t.empty}</p>
            <Link className="btn btn-primary" to="/catalog">
              {t.back}
            </Link>
          </section>
        )}

        {(category || live) && (
          <>
            {category && (
              <section className="category-banner">
                <figure>
                  <img
                    src={image(category.image, { width: 960, format: "webp" })}
                    alt={text(category.title, lang)}
                  />
                </figure>
                <div>
                  <span className="eyebrow">{t.categories}</span>
                  <h1>{text(category.title, lang)}</h1>
                  <p className="lead">{text(category.body, lang)}</p>
                </div>
              </section>
            )}
            {live && !category && (
              <section className="page-head">
                <h1>{t.categoryNote}</h1>
              </section>
            )}

            <section className="collection">
              <div className="toolbar">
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
              <p className="notice">{live ? t.liveHint : t.demoHint}</p>
              <p className="notice" role="status">
                {status ? t[status] || status : ""}
              </p>
              {live && liveSearch.isLoading && <p role="status">{t.loading}</p>}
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
              <div className="card-grid">
                {rows.map((card) => (
                  <ProductCard
                    key={live ? card._id || card.id : card.id}
                    card={card}
                    lang={lang}
                    live={live}
                    onAdd={live ? addLive : addDemo}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </Chrome>
  );
}
