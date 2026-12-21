import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { APP_ID } from "@/api/joorchin";
import { addToCart, useProduct } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import { formatPrice } from "@/lib/money";
import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { breadcrumbJsonLd, productJsonLd } from "@/seo/jsonld";
import Chrome, { useLanguage } from "./Chrome";
import ProductCard from "./ProductCard";
import { ModeSwitch } from "./Shop";
import { useBag, useShopMode } from "./state";
import { money, relatedProducts, text, words } from "./shared";
import config from "./config.json";

/**
 * Product detail (`/products/:slug`): the illustrated sample record in demo
 * mode, the real plugin record in live mode. A live failure shows the error —
 * it never falls back to sample content.
 */
export default function Product() {
  const { slug } = useParams();
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const { add } = useBag();
  const configured = Boolean(APP_ID?.trim());
  const [mode, setMode] = useShopMode(configured);
  const live = mode === "live" && configured;
  const [option, setOption] = useState(0);
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  const card = useMemo(() => config.products.find((p) => p.id === slug), [slug]);
  const liveProduct = useProduct(live ? slug : undefined);
  const related = useMemo(
    () => (card ? relatedProducts(config.products, card.id, 4) : []),
    [card],
  );

  function addDemo() {
    add(card.id, option, 1);
    setStatus("added");
  }

  async function addLive() {
    if (pending) return;
    const row = liveProduct.data;
    if (!row) return;
    setPending(true);
    setStatus("");
    try {
      const variant = row.variants?.[option];
      await addToCart(row._id || row.id, 1, variant?.id || variant?._id);
      setStatus("pluginAdded");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  const trail = [
    { name: words[lang].home, url: "/" },
    { name: words[lang].catalog, url: "/catalog" },
    {
      name: live
        ? liveProduct.data?.title || slug
        : card
          ? text(card.category, lang)
          : "",
      url: live ? undefined : card ? `/categories/${card.categoryId}` : undefined,
    },
    { name: live ? liveProduct.data?.title || slug : card ? text(card.title, lang) : slug },
  ];

  return (
    <Chrome>
      {!live && card && (
        <SeoHead
          title={`${text(card.title, lang)} — ${text(config.brand, lang)}`}
          description={text(card.detail, lang).slice(0, 155)}
        />
      )}
      {live && liveProduct.data && (
        <SeoHead
          title={`${liveProduct.data.title || liveProduct.data.name || slug} — ${text(config.brand, lang)}`}
          description={String(liveProduct.data.description || "").slice(0, 155)}
        />
      )}
      <JsonLd
        data={
          live && liveProduct.data
            ? productJsonLd(
                {
                  ...liveProduct.data,
                  title: liveProduct.data.title || liveProduct.data.name,
                },
                { brand: text(config.brand, lang) },
              )
            : card
              ? productJsonLd(
                  {
                    title: text(card.title, lang),
                    description: text(card.detail, lang),
                    price: card.price,
                    currency: "IRT",
                    images: [image(card.image)],
                  },
                  { brand: text(config.brand, lang) },
                )
              : null
        }
      />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <main id="main">
        <nav className="page-head breadcrumbs" aria-label={t.catalog}>
          <Link to="/">{t.home}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/catalog">{t.catalog}</Link>
          <span aria-hidden="true">/</span>
          <span>
            {live
              ? liveProduct.data?.title || slug
              : card
                ? text(card.title, lang)
                : slug}
          </span>
        </nav>

        {live && liveProduct.isLoading && (
          <section className="collection">
            <p role="status">{t.loading}</p>
          </section>
        )}
        {live && liveProduct.isError && (
          <section className="collection">
            <p className="notice error">{liveProduct.error?.message || t.error}</p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => liveProduct.refetch()}
            >
              {t.retry}
            </button>
          </section>
        )}

        {!live && !card && (
          <section className="collection">
            <h1>{t.notFound}</h1>
            <p className="notice">{t.empty}</p>
            <Link className="btn btn-primary" to="/catalog">
              {t.back}
            </Link>
          </section>
        )}

        {((!live && card) || (live && liveProduct.data)) && (
          <>
            <section className="detail">
              <figure className="detail-media">
                <img
                  src={
                    live
                      ? (Array.isArray(liveProduct.data.images)
                          ? liveProduct.data.images[0]
                          : liveProduct.data.image) || ""
                      : image(card.image, { width: 960, format: "webp" })
                  }
                  alt={
                    live
                      ? liveProduct.data.title || liveProduct.data.name || ""
                      : text(card.title, lang)
                  }
                  fetchPriority="high"
                />
              </figure>
              <div className="detail-copy">
                <span className="eyebrow">
                  {live
                    ? liveProduct.data.categoryName || ""
                    : `${text(card.category, lang)} · ${t.demoMode}`}
                </span>
                <h1>
                  {live
                    ? liveProduct.data.title || liveProduct.data.name
                    : text(card.title, lang)}
                </h1>
                <p className="detail-price">
                  {live ? (
                    <span>{formatPrice(liveProduct.data)}</span>
                  ) : Number.isFinite(card.compareAt) && card.compareAt > card.price ? (
                    <>
                      <span className="sale-price">{money(card.price, lang)}</span>
                      <del>{money(card.compareAt, lang)}</del>
                    </>
                  ) : (
                    <span>{money(card.price, lang)}</span>
                  )}
                </p>
                <p className="lead">
                  {live
                    ? liveProduct.data.description || ""
                    : text(card.body, lang)}
                </p>
                {!live && (
                  <p className="detail-text">{text(card.detail, lang)}</p>
                )}

                {((!live && card.variants?.length) ||
                  (live && liveProduct.data.variants?.length > 0)) && (
                  <div className="field">
                    <span>{t.variant}</span>
                    <div className="size-chips" role="group" aria-label={t.variant}>
                      {(live
                        ? liveProduct.data.variants.map((variant, index) => (
                            <button
                              key={variant.id || variant._id || index}
                              type="button"
                              className="size-chip"
                              aria-pressed={option === index}
                              onClick={() => setOption(index)}
                            >
                              {variant.title ||
                                variant.name ||
                                variant.sku ||
                                String(index + 1)}
                            </button>
                          ))
                        : card.variants.map((variant, index) => (
                            <button
                              key={index}
                              type="button"
                              className="size-chip"
                              aria-pressed={option === index}
                              onClick={() => setOption(index)}
                            >
                              {text(variant, lang)}
                            </button>
                          )))}
                    </div>
                  </div>
                )}

                <div className="buy-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={live ? addLive : addDemo}
                    disabled={live && pending}
                  >
                    {live ? t.pluginCart : t.addBag}
                  </button>
                  <Link className="btn btn-ghost" to="/shop/cart">
                    {t.viewCart}
                  </Link>
                </div>
                <p className="notice" role="status">
                  {status ? t[status] || status : ""}
                </p>
                <p className="notice">{live ? t.liveHint : t.demoHint}</p>
                <ModeSwitch
                  mode={mode}
                  setMode={setMode}
                  configured={configured}
                  lang={lang}
                />
              </div>
            </section>

            {!live && card.specs?.length > 0 && (
              <section className="collection">
                <div className="section-heading">
                  <h2>{t.specs}</h2>
                </div>
                <dl className="spec-list">
                  {card.specs.map((spec) => (
                    <div key={text(spec.key, "en")}>
                      <dt>{text(spec.key, lang)}</dt>
                      <dd>{text(spec.value, lang)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {live && liveProduct.data.attributeList?.length > 0 && (
              <section className="collection">
                <div className="section-heading">
                  <h2>{t.specs}</h2>
                </div>
                <dl className="spec-list">
                  {liveProduct.data.attributeList.map((spec) => (
                    <div key={spec.key}>
                      <dt>{spec.label}</dt>
                      <dd>{String(spec.value)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </>
        )}

        {!live && related.length > 0 && (
          <section className="collection">
            <div className="section-heading">
              <h2>{t.related}</h2>
              <Link className="text-link" to="/catalog">
                {t.viewAll}
              </Link>
            </div>
            <div className="card-grid">
              {related.map((item) => (
                <ProductCard key={item.id} card={item} lang={lang} />
              ))}
            </div>
          </section>
        )}
      </main>
    </Chrome>
  );
}
