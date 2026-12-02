import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { image } from "@/lib/images";
import { formatMoney } from "@/lib/money";
import { useT } from "@/lib/store-i18n";
import { useStoreCart } from "@/lib/store-cart";
import { CATEGORY_FA, COLORS, REVIEWS, SHOP, pick, pickList, productById, relatedTo } from "@/data/catalog";
import { ProductCard, Stars, badgeLabel, productName, sizeLabel } from "@/components/tt/bits.jsx";

export default function Product() {
  const { id } = useParams();
  const { t, locale, num } = useT();
  const cart = useStoreCart();

  const product = productById(id);
  const [size, setSize] = useState(() => (product?.sizes.includes("M") ? "M" : product?.sizes[0]));
  const [color, setColor] = useState(() => product?.colors[0]);
  const [qty, setQty] = useState(1);
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Reset selections when the route param changes to another product.
  useEffect(() => {
    const p = productById(id);
    setQty(1);
    setGalleryIndex(0);
    setSize(p ? (p.sizes.includes("M") ? "M" : p.sizes[0]) : undefined);
    setColor(p ? p.colors[0] : undefined);
  }, [id]);

  useEffect(() => {
    document.title = product ? `${productName(product, locale)} — Terra & Thread` : t("doc.product");
  }, [product, locale, t]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!product) {
    return (
      <div className="wrap section">
        <div className="empty-state" style={{ maxWidth: 520, margin: "0 auto" }}>
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 18.5C5 10.5 11 4.9 19.5 4.9c0 8.6-5.8 14.3-14 13.6Z" /><path d="M5.5 18.5C8.8 12.4 12.6 9 17 7.3" /></svg>
          <h2>{t("product.notFoundTitle")}</h2>
          <p>{t("product.notFoundText")}</p>
          <Link className="btn btn--primary" to="/shop">
            {t("product.backToShop")}
          </Link>
        </div>
      </div>
    );
  }

  const name = productName(product, locale);
  const colorName = (key) => pick(locale, COLORS[key].name, COLORS[key].nameFa);
  const details = pickList(locale, product.details, product.detailsFa);
  const care = pickList(locale, product.care, product.careFa);
  const free = formatMoney(SHOP.freeShip, "IRT");

  const reviewPicks = [0, 1, 2].map((k) => REVIEWS[(Math.abs(hash(product.id)) + k) % REVIEWS.length]);
  const dist =
    product.rating >= 4.8 ? [82, 13, 3, 1, 1] : product.rating >= 4.7 ? [76, 17, 4, 2, 1] : [70, 20, 6, 2, 2];
  const related = relatedTo(product);

  function addToBag() {
    cart.add(product.id, size, colorName(color), qty);
    cart.notify(t("toast.added", { name, size: sizeLabel(size, locale) }));
    cart.openCart();
  }

  return (
    <>
      <nav className="breadcrumbs wrap" aria-label="Breadcrumb">
        <Link to="/">{t("common.home")}</Link>
        <span>/</span>
        <Link to="/shop">{t("common.shop")}</Link>
        <span>/</span>
        <Link to={`/shop?cat=${encodeURIComponent(product.category)}`}>
          {locale === "fa" ? CATEGORY_FA[product.category] || product.category : product.category}
        </Link>
        <span>/</span>
        <span aria-current="page">{name}</span>
      </nav>

      <div className="wrap pdp">
        <div className="pdp__gallery">
          <div className="pdp__main">
            <img
              src={image(product.gallery[galleryIndex] || product.imageKey, { width: 1200, format: "webp" })}
              alt={name}
            />
          </div>
          {product.gallery.length > 1 ? (
            <div className="pdp__thumbs">
              {product.gallery.map((key, i) => (
                <button
                  key={key}
                  type="button"
                  className={`pdp__thumb ${i === galleryIndex ? "on" : ""}`}
                  onClick={() => setGalleryIndex(i)}
                  aria-label={`${name} — ${i + 1}`}
                >
                  <img src={image(key, { width: 240, format: "webp" })} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="pdp__info">
          {product.badge ? (
            <div className="pdp__badge-row">
              <span className={`badge ${product.badge === "New" ? "badge--new" : "badge--best"}`}>
                {badgeLabel(product.badge, locale)}
              </span>
            </div>
          ) : null}
          <h1>{name}</h1>
          <p className="pdp__rating">
            <Stars rating={product.rating} /> <b>{num(product.rating)}</b> ·{" "}
            <a href="#reviews">
              {num(product.reviewCount)} {t("reviews.title")}
            </a>
          </p>
          <p className="pdp__price">
            {formatMoney(product.price, "IRT")}
            <span className="pdp__taxes">{t("product.taxes")}</span>
          </p>

          <div>
            <p className="pdp__label">
              {t("product.colour")} <span>{colorName(color)}</span>
            </p>
            <div className="swatch-row">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`swatch ${c === color ? "on" : ""}`}
                  onClick={() => setColor(c)}
                  aria-pressed={c === color}
                >
                  <i style={{ background: COLORS[c].hex }} />
                  <span>{colorName(c)}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="pdp__label">
              {t("product.size")} <span>{sizeLabel(size, locale)}</span>
            </p>
            <div className="chip-row">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`chip ${s === size ? "on" : ""}`}
                  onClick={() => setSize(s)}
                  aria-pressed={s === size}
                >
                  {sizeLabel(s, locale)}
                </button>
              ))}
            </div>
            <p className="size-guide">{t("product.sizeGuide")}</p>
          </div>

          <div className="pdp__actions">
            <div className="qty qty--lg">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="−">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
              </button>
              <span>{num(qty)}</span>
              <button type="button" onClick={() => setQty(Math.min(9, qty + 1))} aria-label="+">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              </button>
            </div>
            <button type="button" className="btn btn--primary" onClick={addToBag}>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.4 8.5h11.2l-.9 11a1.7 1.7 0 0 1-1.7 1.5H9a1.7 1.7 0 0 1-1.7-1.5l-.9-11Z" /><path d="M9 10.5V6.8A3 3 0 0 1 12 4a3 3 0 0 1 3 2.8v3.7" /></svg>
              {t("product.add")} · <span>{formatMoney(product.price * qty, "IRT")}</span>
            </button>
          </div>
          <button type="button" className="btn btn--ghost" onClick={() => cart.notify(t("toast.wishlist"))}>
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5C7 16.9 3.8 13.6 3.8 9.9 3.8 7 6 5 8.5 5c1.6 0 2.9.8 3.5 2 .6-1.2 1.9-2 3.5-2 2.5 0 4.7 2 4.7 4.9 0 3.7-3.2 7-8.2 10.6Z" /></svg>
            {t("product.save")}
          </button>

          <ul className="perks">
            <li>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6.5h11.5V16H3z" /><path d="M14.5 9.5H18l3 3.5V16h-6.5z" /><circle cx="7" cy="18.2" r="1.7" /><circle cx="17" cy="18.2" r="1.7" /></svg>
              {t("product.perkShip", { free })}
            </li>
            <li>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              {t("product.perkReturn")}
            </li>
            <li>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5" /><path d="m8.8 13.4-1.9 5.9 5.1-2.5 5.1 2.5-1.9-5.9" /></svg>
              {t("product.perkFair")}
            </li>
          </ul>

          <details className="acc" open>
            <summary>{t("product.descTab")}</summary>
            <div className="acc__body">
              <p>{pick(locale, product.blurb, product.blurbFa)}</p>
            </div>
          </details>
          <details className="acc">
            <summary>{t("product.matTab")}</summary>
            <div className="acc__body">
              <ul>
                {details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p>
                <strong>{t("product.care")}</strong>
              </p>
              <ul>
                {care.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </details>
          <details className="acc">
            <summary>{t("product.shipTab")}</summary>
            <div className="acc__body">
              <p>{t("product.shipText", { free })}</p>
            </div>
          </details>
        </div>
      </div>

      <section className="wrap section" id="reviews">
        <div className="reviews">
          <div className="reviews__top">
            <div>
              <p className="eyebrow">{t("reviews.eyebrow")}</p>
              <h2>{t("reviews.title")}</h2>
            </div>
            <button type="button" className="btn btn--ghost" onClick={() => cart.notify(t("toast.review"))}>
              {t("reviews.write")}
            </button>
          </div>
          <div className="reviews__grid">
            <div className="reviews__summary">
              <div className="reviews__score">
                <b>{num(product.rating)}</b>
                <Stars rating={product.rating} />
                <span>{t("reviews.score", { n: num(product.reviewCount) })}</span>
              </div>
              <div className="rbars">
                {dist.map((v, i) => (
                  <div className="rbar-row" key={i}>
                    <span>{num(5 - i)}★</span>
                    <span className="rbar">
                      <i style={{ width: `${v}%` }} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reviews__list">
              {reviewPicks.map((r, i) => (
                <article className="review" key={`${r.name}-${i}`}>
                  <div className={`review__avatar review__avatar--${["a", "b", "c"][i % 3]}`}>
                    {r.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <div className="review__head">
                      <span className="review__name">{r.name}</span>
                      <span className="review__verified">{t("reviews.verifiedBuyer")}</span>
                      <span className="review__date">{pick(locale, r.date, r.dateFa)}</span>
                    </div>
                    <div className="review__title">{pick(locale, r.title, r.titleFa)}</div>
                    <Stars rating={r.stars} />
                    <p className="review__text">{pick(locale, r.text, r.textFa)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">{t("also.eyebrow")}</p>
            <h2>{t("also.title")}</h2>
          </div>
          <Link className="link-arrow" to="/shop">
            {t("common.viewAll")}
          </Link>
        </div>
        <div className="grid-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}

// deterministic review rotation per product id
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) % 997;
  return h;
}
