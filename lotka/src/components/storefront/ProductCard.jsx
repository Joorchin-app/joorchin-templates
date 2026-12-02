/**
 * tazeh market — product card.
 *
 * Merges the Joorchin ecommerce product row (server-owned price, stock, images)
 * with the ported bilingual display metadata from `catalog.js`. The card reads
 * only server values for money and availability; display fields come from the
 * product's own title/description when no tazeh metadata is matched.
 */

import { useLanguage } from "./LanguageContext";
import { useCart } from "@/lib/cart-context";
import { image } from "@/lib/images";
import { formatPrice } from "@/lib/money";
import { Plus } from "@/lib/icons";
import { productMeta, categoryLabel } from "@/lib/catalog";

const BADGE_LABEL = {
  bestseller: { en: "Bestseller", fa: "پرفروش" },
  fresh: { en: "Fresh", fa: "تازه" },
  popular: { en: "Popular", fa: "محبوب" },
  value: { en: "Value pack", fa: "بسته اقتصادی" },
};

export default function ProductCard({ product, onOpen }) {
  const { L } = useLanguage();
  const { add, mutating } = useCart();

  const meta = productMeta[product.slug] || productMeta[product._id];
  const title = L(meta?.nameEn || product.title || "", meta?.nameFa || product.title || "");
  const description = L(
    meta?.descriptionEn || product.description || "",
    meta?.descriptionFa || product.description || "",
  );
  const origin = L(meta?.originEn || "", meta?.originFa || "");
  const weight = L(meta?.weight || "", meta?.weightFa || "");
  const badge = meta?.badge;
  const category = meta?.category || "all";
  const inStock = typeof product.stock === "number" ? product.stock > 0 : true;

  // Image: prefer a server-provided image URL, fall back to the named asset.
  const productImage =
    product.images && product.images.length ? product.images[0] : image(meta?.imageKey || "sample");

  const disabled = !inStock || mutating;

  function handleAdd(event) {
    event.stopPropagation();
    if (!inStock) return;
    void add(product._id, 1).catch(() => {
      /* cart-provider surfaces the error; nothing to add here */
    });
  }

  return (
    <article
      className="tazeh-card"
      role="button"
      tabIndex={0}
      onClick={() => onOpen?.(product)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen?.(product);
        }
      }}
      aria-label={title}
    >
      <div className="tazeh-card-media">
        <img src={productImage} alt={title} loading="lazy" />
        {badge ? (
          <span className={`tazeh-badge ${badge !== "bestseller" ? `tazeh-badge-${badge}` : ""}`}>
            {L(BADGE_LABEL[badge].en, BADGE_LABEL[badge].fa)}
          </span>
        ) : null}
      </div>
      <div className="tazeh-card-body">
        <span className="tazeh-card-cat">{L(categoryLabel(category, "en"), categoryLabel(category, "fa"))}</span>
        <h3 className="tazeh-card-title">{title}</h3>
        <p className="tazeh-card-desc">{description}</p>
        <div className="tazeh-card-meta">
          {origin ? <span>{origin}</span> : null}
          {weight ? <span> · {weight}</span> : null}
        </div>
        <div className="tazeh-card-foot">
          <span className="tazeh-price">{formatPrice(product)}</span>
          <button
            type="button"
            className="tazeh-add"
            onClick={handleAdd}
            disabled={disabled}
            aria-label={L(`Add ${title} to cart`, `افزودن «${title}» به سبد`)}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}
