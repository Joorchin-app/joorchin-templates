import { Gem, Heart } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { formatMoney } from "@/lib/money";

export function productPath(id) {
  return `/products/${encodeURIComponent(id)}`;
}
export function photos(product) {
  return Array.isArray(product.images)
    ? product.images.filter((url) => typeof url === "string" && url.trim())
    : [];
}
const key = "ara:preferred-product-ids";
let rawCache;
let savedCache = [];
function snapshot() {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== rawCache) {
      rawCache = raw;
      const parsed = JSON.parse(raw || "[]");
      savedCache = Array.isArray(parsed)
        ? parsed.filter((id) => typeof id === "string").slice(0, 100)
        : [];
    }
  } catch {
    /* browser storage is optional */
  }
  return savedCache;
}
const none = [];
function subscribe(listener) {
  window.addEventListener("storage", listener);
  window.addEventListener(key, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(key, listener);
  };
}
export function useSaved() {
  return useSyncExternalStore(subscribe, snapshot, () => none);
}
function toggle(id) {
  const current = snapshot();
  savedCache = current.includes(id)
    ? current.filter((row) => row !== id)
    : [id, ...current].slice(0, 100);
  try {
    rawCache = JSON.stringify(savedCache);
    window.localStorage.setItem(key, rawCache);
  } catch {
    /* retain current tab preference */
  }
  window.dispatchEvent(new Event(key));
}
export function Save({ id }) {
  const saved = useSaved().includes(id);
  return (
    <button
      className="ara-icon ara-save"
      type="button"
      aria-label={saved ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      aria-pressed={saved}
      onClick={() => toggle(id)}
    >
      <Heart
        size={19}
        fill={saved ? "currentColor" : "none"}
        aria-hidden="true"
      />
    </button>
  );
}
export function Price({ product, variant = null }) {
  const price = variant?.price ?? product.price;
  const previous = variant ? variant.compareAtPrice : product.compareAtPrice;
  const currency = variant?.currency || product.currency;
  if (typeof price !== "number" || !Number.isFinite(price)) return null;
  return (
    <span className="ara-price">
      {typeof previous === "number" && previous > price && (
        <del>{formatMoney(previous, currency)}</del>
      )}
      <span>{formatMoney(price, currency)}</span>
    </span>
  );
}
export function ProductCard({ product }) {
  const photo = photos(product)[0];
  return (
    <article className="ara-product-card">
      <div className="ara-product-media">
        <Link to={productPath(product._id)} aria-label={product.title}>
          {photo ? (
            <img src={photo} loading="lazy" alt="" />
          ) : (
            <Gem size={40} aria-hidden="true" />
          )}
        </Link>
        <Save id={product._id} />
      </div>
      <h3>
        <Link to={productPath(product._id)}>{product.title}</Link>
      </h3>
      <Price product={product} />
    </article>
  );
}
export function ProductGrid({ rows }) {
  return (
    <div className="ara-products">
      {rows.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
