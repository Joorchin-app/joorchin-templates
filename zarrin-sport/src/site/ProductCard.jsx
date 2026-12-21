import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { formatPrice } from "@/lib/money";
import { money, text, words } from "./shared";

/**
 * Product tile used across the home page, catalogue, category and related
 * rows. Renders the illustrated sample card or a live plugin row — the caller
 * passes the mode; the two never mix inside one grid.
 */
export default function ProductCard({ card, lang, live = false, onAdd, disabled = false }) {
  const t = words[lang];
  const id = live ? card._id || card.id : card.id;
  const title = live ? card.title || card.name || "" : text(card.title, lang);
  const body = live ? card.description || card.summary || "" : text(card.body, lang);
  const categoryLabel = live
    ? card.categoryName || card.category?.name || ""
    : text(card.category, lang);
  const src = live
    ? (Array.isArray(card.images) ? card.images[0] : card.image) || ""
    : image(card.image);
  const onSale =
    !live && Number.isFinite(card.compareAt) && card.compareAt > card.price;

  return (
    <article className="card">
      <Link
        className="card-media"
        to={`/products/${id}`}
        aria-label={`${t.details}: ${title}`}
      >
        {src ? (
          <img src={src} alt={title} loading="lazy" decoding="async" />
        ) : (
          <span className="card-media-empty" aria-hidden="true" />
        )}
        {onSale && <span className="card-badge sale">{t.sale}</span>}
        {!onSale && !live && card.badge && (
          <span className="card-badge">{text(card.badge, lang)}</span>
        )}
      </Link>
      <div className="card-body">
        {categoryLabel && <span className="eyebrow">{categoryLabel}</span>}
        <h3 className="card-title">
          <Link to={`/products/${id}`}>{title}</Link>
        </h3>
        {body && <p className="card-text">{body}</p>}
        <p className="card-price">
          {onSale ? (
            <>
              <span className="sale-price">{money(card.price, lang)}</span>
              <del>{money(card.compareAt, lang)}</del>
            </>
          ) : (
            <span>{live ? formatPrice(card) : money(card.price, lang)}</span>
          )}
        </p>
        <div className="card-actions">
          {onAdd && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onAdd(card)}
              disabled={disabled}
              aria-label={`${live ? t.pluginCart : t.addBag}: ${title}`}
            >
              {live ? t.pluginCart : t.addBag}
            </button>
          )}
          <Link className="btn btn-ghost btn-sm" to={`/products/${id}`}>
            {t.details}
          </Link>
        </div>
      </div>
    </article>
  );
}
