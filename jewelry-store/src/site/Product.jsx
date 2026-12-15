import { useContext, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Gem, Maximize2, ShoppingBag, X } from "lucide-react";
import {
  attributeLabel,
  useProduct,
  useProductSearch,
} from "@/api/plugins/ecommerce";
import { CartContext } from "@/lib/cart-context";
import { ProductSeo } from "@/seo/EntitySeo";
import Chrome, { Breadcrumb, online, Status } from "./Chrome";
import { photos, Price, ProductGrid, Save } from "./Store";

function Detail({ product }) {
  const [index, setIndex] = useState(0);
  const [sku, setSku] = useState("");
  const [message, setMessage] = useState("");
  const dialog = useRef(null);
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const cart = useContext(CartContext);
  const gallery = photos(product);
  const title = product.title;
  const options = (product.variants || []).filter(
    (row) => typeof row?.sku === "string" && row.sku,
  );
  const variant = options.find((row) => row.sku === sku);
  const stock = variant ? variant.stock : product.stock;
  const sold =
    (typeof stock === "number" && stock <= 0) || variant?.active === false;
  const hasVariants = Boolean(product.variants?.length);
  const categoryId = product.categoryId || product.categoryIds?.[0];
  const related = useProductSearch(
    { categoryId, limit: 5 },
    { enabled: online && Boolean(categoryId) },
  );
  const other = related.data
    ?.filter((row) => row._id !== product._id)
    .slice(0, 4);
  const attributes =
    product.attributeList?.filter(
      (row) =>
        row.value != null &&
        row.value !== "" &&
        (typeof row.value !== "object" || Array.isArray(row.value)),
    ) || [];
  async function add() {
    if (
      lock.current ||
      !cart ||
      cart.unavailable ||
      sold ||
      (hasVariants && !variant)
    )
      return;
    lock.current = true;
    setPending(true);
    setMessage("");
    try {
      await cart.add(product._id, 1, variant ? sku : undefined);
      setMessage("به سبد خرید اضافه شد.");
    } catch {
      setMessage("افزودن ممکن نشد. موجودی و اتصال را بررسی کنید.");
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  return (
    <Chrome seo={false}>
      <ProductSeo product={product} />
      <div className="ara-shell ara-section">
        <Breadcrumb title={title} />
        <div className="ara-detail">
          <div>
            <div className="ara-detail-media">
              {gallery.length ? (
                <button
                  className="ara-zoom"
                  type="button"
                  aria-label="بزرگ‌نمایی تصویر"
                  onClick={() => dialog.current?.showModal()}
                >
                  <img
                    src={gallery[index]}
                    alt={`${title}، تصویر ${index + 1}`}
                  />
                  <Maximize2 size={20} aria-hidden="true" />
                </button>
              ) : (
                <Gem size={52} aria-hidden="true" />
              )}
            </div>
            {gallery.length > 1 && (
              <div className="ara-thumbs">
                {gallery.map((src, i) => (
                  <button
                    aria-label={`تصویر ${i + 1}`}
                    aria-pressed={i === index}
                    key={`${src}-${i}`}
                    onClick={() => setIndex(i)}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
            <dialog
              className="ara-dialog"
              ref={dialog}
              aria-label="نمای بزرگ تصویر"
              onClick={(event) => {
                if (event.target === event.currentTarget)
                  dialog.current?.close();
              }}
            >
              <button
                autoFocus
                className="ara-icon"
                aria-label="بستن"
                onClick={() => dialog.current?.close()}
              >
                <X size={22} />
              </button>
              {gallery[index] && <img src={gallery[index]} alt={title} />}
            </dialog>
          </div>
          <div className="ara-detail-copy">
            <p className="ara-kicker" lang="en">
              THE JEWELRY EDIT
            </p>
            <h1>{title}</h1>
            <Price product={product} variant={variant} />
            {product.description && (
              <p className="ara-description">{product.description}</p>
            )}
            {hasVariants && (
              <label>
                انتخاب مدل
                <select
                  value={sku}
                  onChange={(e) => {
                    setSku(e.target.value);
                    setMessage("");
                  }}
                >
                  <option value="">یک گزینه انتخاب کنید</option>
                  {options.map((row) => {
                    const tags = Object.entries(row.attributes || {})
                      .map(([k, v]) => `${attributeLabel(k)}: ${String(v)}`)
                      .join(" · ");
                    return (
                      <option
                        key={String(row.sku)}
                        value={String(row.sku)}
                        disabled={
                          row.active === false ||
                          (typeof row.stock === "number" && row.stock <= 0)
                        }
                      >
                        {tags || String(row.sku)}
                      </option>
                    );
                  })}
                </select>
              </label>
            )}
            {hasVariants && !options.length && (
              <p>گزینه‌ای برای خرید آنلاین در دسترس نیست.</p>
            )}
            {sold && <p>ناموجود</p>}
            <div className="ara-inline">
              <button
                type="button"
                className="ara-button"
                onClick={add}
                disabled={
                  !cart ||
                  cart.unavailable ||
                  cart.mutating ||
                  pending ||
                  sold ||
                  (hasVariants && !variant)
                }
              >
                <ShoppingBag size={18} aria-hidden="true" />
                {pending ? "در حال افزودن…" : "افزودن به سبد"}
              </button>
              <Save id={product._id} />
            </div>
            <p role="status">
              {message}{" "}
              {message.startsWith("به سبد") && (
                <Link to="/bag">مشاهدهٔ سبد</Link>
              )}
            </p>
            {(attributes.length > 0 || product.sku || variant) && (
              <details open>
                <summary>جزئیات قطعه</summary>
                <dl>
                  {(variant?.sku || product.sku) && (
                    <div>
                      <dt>کد کالا</dt>
                      <dd dir="ltr">{String(variant?.sku || product.sku)}</dd>
                    </div>
                  )}
                  {attributes.map((row) => (
                    <div key={row.key}>
                      <dt>{row.label}</dt>
                      <dd>
                        {Array.isArray(row.value)
                          ? row.value.join("، ")
                          : String(row.value)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
            <details>
              <summary>نگهداری و ارسال</summary>
              <p>
                <Link to="/guide/care">راهنمای نگهداری</Link> ·{" "}
                <Link to="/guide/shipping">راهنمای ارسال</Link>
              </p>
            </details>
          </div>
        </div>
        {other?.length > 0 && (
          <section className="ara-section">
            <h2>از همین دسته</h2>
            <ProductGrid rows={other} />
          </section>
        )}
      </div>
    </Chrome>
  );
}
export default function Product() {
  const { slug } = useParams();
  const query = useProduct(slug, { enabled: online });
  return query.data && query.data.active !== false ? (
    <Detail key={query.data._id} product={query.data} />
  ) : (
    <Chrome title="زیورآلات | آرا">
      <div className="ara-shell ara-section">
        <Breadcrumb title="زیورآلات" />
        <Status query={query} empty="این قطعه در دسترس نیست." />
        <Link className="ara-text-link" to="/products">
          بازگشت به فروشگاه
        </Link>
      </div>
    </Chrome>
  );
}
