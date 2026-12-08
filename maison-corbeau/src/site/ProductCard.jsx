import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { money, text, words } from "./shared";

/** Product tile used across the home page, shop grid and related rows. */
export default function ProductCard({ card, lang, onAdd }) {
  const t = words[lang];
  const onSale = Number.isFinite(card.compareAt) && card.compareAt > card.price;
  return (
    <article className="card">
      <Link
        className="card-media"
        to={`/products/${card.id}`}
        aria-label={`${t.details}: ${text(card.title, lang)}`}
      >
        <img
          src={image(card.image)}
          alt={`${text(card.title, lang)} — ${text(card.color, lang)}`}
          loading="lazy"
          decoding="async"
        />
        {onSale && <span className="card-badge sale">{t.sale ?? "Sale"}</span>}
        {!onSale && card.badge && (
          <span className="card-badge">{text(card.badge, lang)}</span>
        )}
      </Link>
      <div className="card-body">
        <span className="eyebrow">{text(card.category, lang)}</span>
        <h3 className="card-title">
          <Link to={`/products/${card.id}`}>{text(card.title, lang)}</Link>
        </h3>
        <p className="card-price">
          {onSale ? (
            <>
              <span className="sale-price">{money(card.price, lang)}</span>
              <del>{money(card.compareAt, lang)}</del>
            </>
          ) : (
            <span>{money(card.price, lang)}</span>
          )}
        </p>
        <div className="card-actions">
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => onAdd(card.id)}
            aria-label={`${t.addBag}: ${text(card.title, lang)}`}
          >
            {t.addBag}
          </button>
        </div>
      </div>
    </article>
  );
}
