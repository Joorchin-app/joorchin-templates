import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBasket } from "lucide-react";
import { useProduct } from "@/api/plugins/ecommerce";
import { useEntityList } from "@/api/hooks";
import { useCart } from "@/lib/cart-context";
import { ProductSeo } from "@/seo/EntitySeo";
import PageHeader from "@/site/components/PageHeader";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows, displayMoney, productAvailable, productImage, productPrice, productVariants, translatedProduct, variantAvailable, variantLabel, variantSku } from "@/site/lib/commerce";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { locale, t, dir } = useSiteLanguage();
  const cart = useCart();
  const productQuery = useProduct(id);
  const copyQuery = useEntityList("product_copy", { filter: { productId: id }, limit: 1 }, { enabled: Boolean(id) });
  const product = productQuery.data;
  const translations = asRows(copyQuery.data);
  const copy = translatedProduct(product, translations, locale);
  const variants = productVariants(product);
  const [variantIndex, setVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const variant = variants[variantIndex];
  const hasVariants = variants.length > 0;
  const variantId = hasVariants ? variantSku(variant) : "";
  const validVariant = !hasVariants || Boolean(variantId);
  const available = productAvailable(product, variant) && validVariant && (!hasVariants || variantAvailable(variant));
  const price = productPrice(product, variant);
  const source = productImage(product);
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;


  async function addToCart() {
    if (!product?._id || !available || !variantId && hasVariants || busy || cart.unavailable) return;
    setBusy(true);
    setError("");
    try {
      await cart.add(product._id, quantity, hasVariants ? variantId : undefined);
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1500);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("cart.error"));
    } finally {
      setBusy(false);
    }
  }

  const localizedProduct = product ? {
    ...product,
    title: copy.title || product.title || product.name,
    description: copy.description || product.description,
    ...(source ? { images: [source] } : { images: [] }),
  } : null;

  return (
    <main dir={dir}>
      {localizedProduct ? <ProductSeo product={localizedProduct} brand="Lotka" canonical={typeof window !== "undefined" ? window.location.href : undefined} /> : null}
      <PageHeader
        eyebrow={t("products.details")}
        title={product ? copy.title || product.title || product.name : t("products.details")}
        body={product ? copy.description || product.description || t("products.availabilityAtCheckout") : t("products.lead")}
        aside={<Link className="button button-outline" to="/products"><Arrow size={16} />{t("products.title")}</Link>}
      />
      <section className="site-shell page-content product-detail-page">
        {productQuery.isLoading ? <div className="catalog-state"><span className="loader-dot" /><p>{t("products.loading")}</p></div> : null}
        {productQuery.error ? <div className="catalog-state catalog-state-error" role="alert"><h2>{t("products.errorTitle")}</h2><p>{productQuery.error.message}</p><button className="button button-outline" type="button" onClick={() => productQuery.refetch()}>{t("common.retry")}</button><Link className="text-link" to="/products">{t("products.title")}<Arrow size={15} /></Link></div> : null}
        {!productQuery.isLoading && !productQuery.error && !product ? <div className="catalog-state"><h2>{t("products.emptyTitle")}</h2><p>{t("products.emptyBody")}</p><Link className="button button-pine" to="/products">{t("products.title")}<Arrow size={16} /></Link></div> : null}
        {product ? <div className="product-detail-layout">
          <div className="product-detail-media">
            {source ? <img src={source} alt={copy.title} width="1000" height="1000" /> : <div className="product-detail-placeholder"><ShoppingBasket size={42} /><span>{t("products.noImage")}</span></div>}
            {product.sku ? <span className="product-detail-sku" dir="ltr">SKU · {product.sku}</span> : null}
          </div>
          <div className="product-detail-copy">
            <p className="section-kicker"><span className="kicker-line" />{locale === "fa" ? "از پیشخوان لوتکا" : "FROM THE LOTKA COUNTER"}</p>
            <h2>{copy.title || product.title || product.name}</h2>
            <p className="product-detail-description">{copy.description || product.description || t("products.availabilityAtCheckout")}</p>
            <div className="product-detail-price">{price === null ? t("products.price") : displayMoney(price, variant?.currency || product.currency, locale)}<small>{t("products.availabilityAtCheckout")}</small></div>
            {hasVariants ? <label className="variant-select-label product-detail-variant"><span>{t("products.selectVariant")}</span><select value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))}>{variants.map((item, index) => <option key={variantSku(item) || index} value={index} disabled={!variantAvailable(item)}>{variantLabel(item, locale)}{variantSku(item) ? ` · ${variantSku(item)}` : ""}</option>)}</select></label> : null}
            {!validVariant ? <p className="product-inline-error" role="note">{t("products.variantUnavailable")}</p> : null}
            {!available && validVariant ? <p className="product-detail-stock product-detail-stock-out">{t("products.outOfStock")}</p> : <p className="product-detail-stock">{t("products.availabilityAtCheckout")}</p>}
            <div className="product-detail-actions">
              <div className="quantity-control" aria-label={t("cart.items")}><button type="button" aria-label={t("cart.decrease")} disabled={quantity <= 1 || busy} onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={14} /></button><span aria-live="polite">{quantity}</span><button type="button" aria-label={t("cart.increase")} disabled={busy} onClick={() => setQuantity((value) => Math.min(99, value + 1))}><Plus size={14} /></button></div>
              <button className={added ? "button button-pine product-detail-add is-added" : "button button-fire product-detail-add"} type="button" onClick={addToCart} disabled={!available || price === null || busy || cart.unavailable}>{busy ? t("products.adding") : added ? t("products.added") : t("products.add")}<ShoppingBasket size={17} /></button>
            </div>
            {cart.unavailable ? <p className="muted-note">{t("cart.unavailable")}</p> : null}
            {error ? <p className="form-message form-message-error" role="alert">{error}</p> : null}
            {copyQuery.error ? <p className="muted-note">{t("products.translationFallback")}</p> : null}
            {Array.isArray(product.attributeList) && product.attributeList.length ? <dl className="product-attribute-list">{product.attributeList.map((attribute) => <div key={attribute.key}><dt>{attribute.label}</dt><dd>{Array.isArray(attribute.value) ? attribute.value.join("، ") : String(attribute.value ?? "")}</dd></div>)}</dl> : null}
            <p className="product-detail-truth">{locale === "fa" ? "قیمت نهایی، موجودی و جمع سفارش پیش از ثبت، توسط سرویس فروشگاه جورچین دوباره بررسی می‌شود." : "The Joorchin shop service rechecks availability, prices and the final order total before checkout."}</p>
            <Link className="text-link" to="/products"><Arrow size={15} />{t("products.title")}</Link>
          </div>
        </div> : null}
      </section>
    </main>
  );
}
