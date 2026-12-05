import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { image } from "@/lib/images";
import config from "./config.json";
import Chrome from "./Chrome";
import { useBag, useLanguage } from "./state";
import ProductCard from "./ProductCard";
import { Newsletter } from "./Newsletter";
import { money, relatedProducts, text, validateBag, words } from "./shared";

function ProductBody({ lang, slug }) {
  const t = words[lang];
  const { add, openBag } = useBag();
  const card = config.products.find((p) => p.id === slug);
  const [option, setOption] = useState(0);
  const [status, setStatus] = useState("");

  const related = useMemo(
    () => (card ? relatedProducts(config.products, card.id, 4) : []),
    [card],
  );

  if (!card) {
    return (
      <div className="wrap page-head">
        <h1>{lang === "fa" ? "این قطعه پیدا نشد" : "This piece was not found"}</h1>
        <p className="lead">{t.empty}</p>
        <Link className="btn" to="/shop" style={{ marginTop: "1.6rem" }}>
          {t.back}
        </Link>
      </div>
    );
  }

  const onSale = Number.isFinite(card.compareAt) && card.compareAt > card.price;

  function addDemo() {
    add(card.id, option, 1);
    setStatus("added");
  }

  return (
    <>
      <div className="wrap breadcrumbs">
        <Link to="/">{t.home}</Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop">{t.shop}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/shop?collection=${card.collection}`}>
          {text(card.category, lang)}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{text(card.title, lang)}</span>
      </div>

      <section className="wrap detail">
        <figure className="detail-media">
          <img
            src={image(card.image)}
            alt={`${text(card.title, lang)} — ${text(card.color, lang)}`}
            fetchPriority="high"
          />
        </figure>

        <div className="detail-copy">
          <span className="eyebrow eyebrow-accent">
            {text(card.category, lang)} · {t.demoMode}
          </span>
          <h1>{text(card.title, lang)}</h1>
          <p className="detail-price">
            {onSale ? (
              <>
                <span className="sale-price">{money(card.price, lang)}</span>
                <del>{money(card.compareAt, lang)}</del>
              </>
            ) : (
              <span>{money(card.price, lang)}</span>
            )}
          </p>
          <p className="lead">{text(card.body, lang)}</p>

          <div className="swatches" aria-label={t.color}>
            <span className="eyebrow">{t.color}</span>
            <span className="swatch">
              <i
                style={{
                  background:
                    card.id === "long-coat"
                      ? "#c2a07a"
                      : card.id === "silk-slip" || card.id === "column-dress"
                        ? "#efe9dc"
                        : card.id === "poplin-shirt"
                          ? "#fbfbf8"
                          : card.id === "cropped-jacket"
                            ? "#d8ccb6"
                            : "#3c3a38",
                }}
              />
              {text(card.color, lang)}
            </span>
          </div>

          <div className="buy-row">
            <div className="field" style={{ flex: "1 1 100%" }}>
              <span>{t.variant}</span>
              <div className="size-chips" role="group" aria-label={t.variant}>
                {card.variants.map((variant, index) => (
                  <button
                    key={index}
                    className="size-chip"
                    aria-pressed={option === index}
                    onClick={() => setOption(index)}
                  >
                    {text(variant, lang)}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn" onClick={addDemo}>
              {t.addBag}
            </button>
          </div>
          <p
            className="status"
            role="status"
            aria-live="polite"
            data-tone={status === "error" ? "error" : status ? "ok" : undefined}
          >
            {status === "error" ? t.error : t[status] || ""}
          </p>

          <p className="notice">{t.unavailable}</p>

          <div className="spec-table" role="group" aria-label={t.composition}>
            {card.specs.map((spec) => (
              <div key={text(spec.key, "en")}>
                <span>{text(spec.key, lang)}</span>
                <span>{text(spec.value, lang)}</span>
              </div>
            ))}
          </div>

          <details className="disclosure" open>
            <summary>{t.composition}</summary>
            <div>{text(card.detail, lang)}</div>
          </details>
          <details className="disclosure">
            <summary>{t.sizeGuide}</summary>
            <div>{t.sizeGuideBody}</div>
          </details>
          <details className="disclosure">
            <summary>{t.careNote}</summary>
            <div>
              {lang === "fa"
                ? "برای نگهداری صحیح، برچسب واقعی هر لباس را پیش از انتشار جایگزین کنید."
                : "Replace this note with the real care label for each garment before publishing."}
            </div>
          </details>

          {/*
            Server cart actions need real plugin product IDs, which this demo
            slug is not. Point to the live catalog instead of inventing one.
          */}
          <Link className="arrow-link" to="/shop">
            {t.liveHint.split(".")[0]}. {t.gotoCart} ↗
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{t.related}</h2>
            <Link className="arrow-link" to="/shop">
              {t.shop} ↗
            </Link>
          </div>
          <div className="grid">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                card={item}
                lang={lang}
                onAdd={(id) => {
                  add(id, 0, 1);
                  openBag();
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <Newsletter lang={lang} />
    </>
  );
}

export default function Product({ slug: slugProp }) {
  const [lang, setLang] = useLanguage();
  const params = useParams();
  const slug = slugProp ?? params.slug;
  return (
    <Chrome lang={lang} setLang={setLang} validateBag={validateBag}>
      <ProductBody lang={lang} slug={slug} />
    </Chrome>
  );
}
