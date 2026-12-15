import { useState } from "react";
import { ArrowUpLeft, Check, Plus, ShoppingBasket } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/lib/cart-context";
import { useSiteLanguage } from "@/site/lib/i18n";
import { displayMoney, productAvailable, productImage, productPrice, productVariants, translatedProduct, variantAvailable, variantLabel, variantSku } from "@/site/lib/commerce";

export default function ProductCard({ product, translations = [], index = 0 }) {
  const { locale, t } = useSiteLanguage();
  const cart = useCart();
  const variants = productVariants(product);
  const [variantIndex, setVariantIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const copy = translatedProduct(product, translations, locale);
  const variant = variants[variantIndex];
  const hasVariants = variants.length > 0;
  const validSku = !hasVariants || Boolean(variantSku(variant));
  const available = productAvailable(product, variant) && validSku && (!hasVariants || variantAvailable(variant));
  const price = productPrice(product, variant);
  const source = productImage(product);

  async function addToCart() {
    if (!available || busy) return;
    setBusy(true);
    setError("");
    try {
      await cart.add(product._id, 1, hasVariants ? variantSku(variant) : undefined);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("cart.error"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="product-card" style={{ "--card-order": index }}>
      <Link className="product-card-image" to={`/products/${encodeURIComponent(product._id)}`} aria-label={`${t("products.details")}: ${copy.title}`}>
        {source ? <img src={source} alt={copy.title} width="640" height="480" loading={index < 4 ? "eager" : "lazy"} /> : <span className="product-no-image"><ShoppingBasket size={24} /><span>{t("products.noImage")}</span></span>}
        {product.categoryName ? <span className="product-category-tag">{product.categoryName}</span> : null}
        <span className="product-image-link" aria-hidden="true"><ArrowUpLeft size={16} /></span>
      </Link>
      <div className="product-card-content">
        <div className="product-card-heading">
          <h3><Link to={`/products/${encodeURIComponent(product._id)}`}>{copy.title || product.title || product.name}</Link></h3>
          <span className="stock-dot" title={product.stock === 0 ? t("products.outOfStock") : t("products.availabilityAtCheckout")} />
        </div>
        <p className="product-card-description">{copy.description || t("products.availabilityAtCheckout")}</p>
        {hasVariants ? (
          <label className="variant-select-label">
            <span>{t("products.selectVariant")}</span>
            <select value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))}>
              {variants.map((item, itemIndex) => <option key={variantSku(item) || itemIndex} value={itemIndex} disabled={!variantAvailable(item)}>{variantLabel(item, locale)}{variantSku(item) ? ` · ${variantSku(item)}` : ""}</option>)}
            </select>
          </label>
        ) : null}
        {!validSku ? <p className="product-inline-error" role="note">{t("products.variantUnavailable")}</p> : null}
        {error ? <p className="product-inline-error" role="alert">{error}</p> : null}
        <div className="product-card-bottom">
          <div className="product-price-block">
            <span>{price === null ? t("products.price") : displayMoney(price, variant?.currency || product.currency, locale)}</span>
            <small>{available ? t("products.availabilityAtCheckout") : t("products.outOfStock")}</small>
          </div>
          <button className={added ? "add-to-cart is-added" : "add-to-cart"} type="button" onClick={addToCart} disabled={!available || busy || cart.unavailable}>
            {added ? <Check size={17} /> : <Plus size={17} />}
            <span>{busy ? t("products.adding") : added ? t("products.added") : t("products.add")}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
