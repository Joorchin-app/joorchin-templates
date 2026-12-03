import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Minus,
  Plus,
  Truck,
} from "lucide-react";
import { Link } from "@/lib/router";
import { products, getProduct, type Product } from "@/lib/catalog";
import { ProductCard, useCart } from "@/components/storefront";
import { useLanguage, usePageTitle } from "@/components/language-provider";

export function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) return null;
  return <ProductDetail product={product} />;
}

export function ProductDetail({ product }: { product: Product }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [option, setOption] = useState(product.options[0]);
  const [quantity, setQuantity] = useState(1);
  const [openInfo, setOpenInfo] = useState<string | null>("details");
  const { addItem } = useCart();
  const { t, price, number, categoryName, optionName, localizeProduct } =
    useLanguage();
  const localized = localizeProduct(product);
  usePageTitle(localized.name);
  const related = products.filter(
    (item) => item.id !== product.id && item.category === product.category,
  ).slice(0, 3);
  if (related.length < 3)
    related.push(
      ...products
        .filter((item) => item.id !== product.id && !related.includes(item))
        .slice(0, 3 - related.length),
    );
  return (
    <main className="product-page">
      <div className="container-wide">
        <div className="breadcrumbs">
          <Link href="/">{t("home")}</Link>
          <ChevronRight size={13} />
          <Link href="/shop">{t("shop")}</Link>
          <ChevronRight size={13} />
          <Link href={`/shop?category=${product.category}`}>
            {categoryName(product.category)}
          </Link>
          <ChevronRight size={13} />
          <span>{localized.name}</span>
        </div>
        <div className="product-detail-layout">
          <div className="product-gallery">
            <div className="main-product-image">
              <img
                src={product.images[imageIndex]}
                alt={t("productView", {
                  name: localized.name,
                  number: number(imageIndex + 1),
                })}
              />
              {product.badge && (
                <span className="product-badge">
                  {t(product.badge === "New" ? "new" : "bestseller")}
                </span>
              )}
            </div>
            <div className="gallery-thumbs">
              {product.images.map((image, index) => (
                <button
                  className={imageIndex === index ? "active" : ""}
                  onClick={() => setImageIndex(index)}
                  key={image}
                  aria-label={t("viewImage", { number: number(index + 1) })}
                  aria-pressed={imageIndex === index}
                >
                  <img
                    src={image}
                    alt={t("productThumb", {
                      name: localized.name,
                      number: number(index + 1),
                    })}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="product-detail-info">
            <p className="eyebrow">
              {categoryName(product.category)} / {t("brand")}
            </p>
            <h1>{localized.name}</h1>
            <div className="rating-line">
              <span className="stars">★★★★★</span>
              <span>
                {number(product.rating, { minimumFractionDigits: 1 })} ·{" "}
                {t("reviewsCount", { count: number(product.reviews) })}
              </span>
            </div>
            <p className="detail-price">
              <bdi>{price(product.price)}</bdi>
            </p>
            <div className="detail-divider" />
            <p className="detail-description">{localized.description}</p>
            <div className="option-section">
              <div className="field-label">
                {t("finish")} <strong>{optionName(option)}</strong>
              </div>
              <div className="option-buttons">
                {product.options.map((value) => (
                  <button
                    className={option === value ? "active" : ""}
                    aria-pressed={option === value}
                    key={value}
                    onClick={() => setOption(value)}
                  >
                    {optionName(value)}
                  </button>
                ))}
              </div>
            </div>
            <div className="field-label">{t("quantity")}</div>
            <div className="quantity-control detail-quantity">
              <button
                aria-label={t("decreaseQuantity")}
                disabled={quantity <= 1}
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              >
                <Minus size={16} />
              </button>
              <span>{number(quantity)}</span>
              <button
                aria-label={t("increaseQuantity")}
                disabled={quantity >= 99}
                onClick={() => setQuantity((value) => Math.min(99, value + 1))}
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              className="button button-dark detail-add"
              onClick={() => addItem(product.id, option, quantity)}
            >
              {t("addToCart")}{" "}
              <span>
                — <bdi>{price(product.price * quantity)}</bdi>
              </span>
              <ArrowRight size={18} />
            </button>
            <div className="detail-perks">
              <Truck size={19} strokeWidth={1.5} />
              <span>{t("freeShipping", { amount: price(150) })}</span>
            </div>
            <div className="detail-accordions">
              <div className="detail-accordion">
                <button
                  aria-expanded={openInfo === "details"}
                  onClick={() =>
                    setOpenInfo(openInfo === "details" ? null : "details")
                  }
                >
                  {t("details")}{" "}
                  <ChevronDown
                    className={openInfo === "details" ? "rotated" : ""}
                    size={19}
                  />
                </button>
                {openInfo === "details" && <p>{localized.details}</p>}
              </div>
              <div className="detail-accordion">
                <button
                  aria-expanded={openInfo === "shipping"}
                  onClick={() =>
                    setOpenInfo(openInfo === "shipping" ? null : "shipping")
                  }
                >
                  {t("shippingReturns")}{" "}
                  <ChevronDown
                    className={openInfo === "shipping" ? "rotated" : ""}
                    size={19}
                  />
                </button>
                {openInfo === "shipping" && <p>{t("shippingBody")}</p>}
              </div>
              <div className="detail-accordion">
                <button
                  aria-expanded={openInfo === "care"}
                  onClick={() =>
                    setOpenInfo(openInfo === "care" ? null : "care")
                  }
                >
                  {t("care")}{" "}
                  <ChevronDown
                    className={openInfo === "care" ? "rotated" : ""}
                    size={19}
                  />
                </button>
                {openInfo === "care" && <p>{t("careBody")}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="reviews-section">
        <div className="container-wide reviews-inner">
          <div>
            <p className="eyebrow">{t("community")}</p>
            <h2>
              {t("lovedInHomes")}
              <span className="period">.</span>
            </h2>
            <div className="reviews-rating">
              <span>{number(product.rating, { minimumFractionDigits: 1 })}</span>
              <div>
                <div className="stars">★★★★★</div>
                <p>{t("basedOnReviews", { count: number(product.reviews) })}</p>
              </div>
            </div>
            <p className="sample-reviews-note">{t("sampleReviews")}</p>
          </div>
          <div className="review-cards">
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>{t("reviewOne")}</p>
              <span>{t("reviewAuthor")}</span>
            </div>
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>{t("reviewTwo")}</p>
              <span>{t("reviewAuthor")}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="related-section section-space container-wide">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("moreToLove")}</p>
            <h2>
              {t("mayAlsoLike")}
              <span className="period">.</span>
            </h2>
          </div>
          <Link href="/shop" className="text-link">
            {t("shopAll")} <ArrowRight size={18} />
          </Link>
        </div>
        <div className="product-grid related-grid">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
