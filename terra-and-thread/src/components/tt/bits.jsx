import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { formatMoney } from "@/lib/money";
import { useT } from "@/lib/store-i18n";
import { useStoreCart } from "@/lib/store-cart";
import { COLORS, ONE_SIZE, ONE_SIZE_FA, pick } from "@/data/catalog";

export function Stars({ rating }) {
  const { t } = useT();
  const rounded = Math.round(rating);
  return (
    <span className="stars" aria-label={t("reviews.rated", { r: rating })}>
      {"★".repeat(rounded)}
      {"☆".repeat(5 - rounded)}
    </span>
  );
}

export function ColorDots({ colors }) {
  return (
    <span className="color-dots">
      {colors.map((c) => (
        <i key={c} style={{ background: COLORS[c].hex }} title={COLORS[c].name} />
      ))}
    </span>
  );
}

export function sizeLabel(size, locale) {
  return size === ONE_SIZE ? pick(locale, ONE_SIZE, ONE_SIZE_FA) : size;
}

export function productName(product, locale) {
  return pick(locale, product.name, product.nameFa);
}

export function badgeLabel(badge, locale) {
  return pick(locale, badge, badge === "Bestseller" ? "پرفروش" : badge === "New" ? "جدید" : badge);
}

/**
 * Product tile used by Home (carousel), Shop (grid) and Product (related).
 */
export function ProductCard({ product }) {
  const { t, locale, num } = useT();
  const cart = useStoreCart();
  const price = formatMoney(product.price, "IRT");

  function quickAdd() {
    const size = product.sizes.includes("M") ? "M" : product.sizes[0];
    const color = COLORS[product.colors[0]];
    cart.add(product.id, size, pick(locale, color.name, color.nameFa), 1);
    cart.notify(t("toast.added", { name: productName(product, locale), size: sizeLabel(size, locale) }));
    cart.openCart();
  }

  return (
    <article className="product-card">
      <Link className="product-card__media" to={`/product/${product.id}`}>
        <img
          src={image(product.imageKey, { width: 800, format: "webp" })}
          alt={productName(product, locale)}
          loading="lazy"
        />
        {product.badge ? (
          <span className={`badge ${product.badge === "New" ? "badge--new" : "badge--best"}`}>
            {badgeLabel(product.badge, locale)}
          </span>
        ) : null}
        <button type="button" className="quick-add" onClick={quickAdd} aria-label={t("product.quickAdd", { name: productName(product, locale) })}>
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          <span>{t("product.add").split(" ")[0]}</span>
        </button>
      </Link>
      <div className="product-card__body">
        <div className="product-card__row">
          <h3 className="product-card__name">
            <Link to={`/product/${product.id}`}>{productName(product, locale)}</Link>
          </h3>
          <p className="product-card__price">{price}</p>
        </div>
        <div className="product-card__meta">
          <ColorDots colors={product.colors} />
          <span className="rating">
            <Stars rating={product.rating} /> <em>({num(product.reviewCount)})</em>
          </span>
        </div>
      </div>
    </article>
  );
}
