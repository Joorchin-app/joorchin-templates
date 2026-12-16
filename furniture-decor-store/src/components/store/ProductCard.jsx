import { useState } from "react";
import { ArrowLeft, ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import { addToCart } from "@/api/plugins/ecommerce";
import { formatToman, productImage, toPersianDigits } from "@/lib/persian-format";
import { productDetailPath } from "@/lib/shop-routes";
import { persianErrorMessage } from "@/lib/persian-error";

function tellCartUpdated(cart) {
  const count = (cart?.items || []).reduce((sum, item) => sum + (Number(item?.qty) || 0), 0);
  window.dispatchEvent(new CustomEvent("fh:cart-updated", { detail: { count } }));
}

export default function ProductCard({ product, index = 0, compact = false }) {
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeKind, setNoticeKind] = useState("");
  const imageUrl = productImage(product);
  const id = product?._id || product?.id;
  const detailPath = productDetailPath(product);
  const hasVariants = Array.isArray(product?.variants) && product.variants.length > 0;
  const hasDiscount = Number(product?.compareAtPrice) > Number(product?.price);

  async function handleAdd() {
    if (!id || adding || hasVariants) return;
    setAdding(true);
    setNotice("");
    try {
      const cart = await addToCart(String(id), 1);
      tellCartUpdated(cart);
      setNotice("به سبد خرید افزوده شد.");
      setNoticeKind("success");
    } catch (error) {
      setNotice(persianErrorMessage(error, "افزودن کالا انجام نشد. دوباره تلاش کنید."));
      setNoticeKind("error");
    } finally {
      setAdding(false);
    }
  }

  return (
    <article className={`fh-product-card ${compact ? "fh-product-card--compact" : ""}`} style={{ "--fh-card-index": index }}>
      <Link className="fh-product-card__media" to={detailPath} aria-label={`دیدن ${product?.title || "جزئیات کالا"}`}>
        {hasDiscount ? <span className="fh-product-card__badge">پیشنهاد فروشگاه</span> : null}
        {imageUrl ? (
          <img src={imageUrl} alt={product?.title ? `تصویر ${product.title}` : "تصویر کالا"} width="800" height="1000" loading="lazy" />
        ) : (
          <span className="fh-product-card__no-image" aria-label="تصویر کالا در فروشگاه ثبت نشده است">
            <ImageOff aria-hidden="true" size={28} strokeWidth={1.4} />
            <span>تصویر کالا ثبت نشده</span>
          </span>
        )}
        <span className="fh-product-card__view" aria-hidden="true"><ArrowLeft size={18} strokeWidth={1.5} /></span>
      </Link>
      <div className="fh-product-card__body">
        <h3><Link to={detailPath}>{product?.title || "کالای بدون عنوان"}</Link></h3>
        {product?.sku ? <p className="fh-product-card__sku"><bdi dir="ltr">{toPersianDigits(product.sku)}</bdi></p> : null}
        <div className="fh-product-card__price-row">
          <strong>{formatToman(product?.price, product?.currency)}</strong>
          {hasDiscount ? <del>{formatToman(product?.compareAtPrice, product?.currency)}</del> : null}
        </div>
        {notice ? <p className={`fh-product-card__notice fh-product-card__notice--${noticeKind}`} role={noticeKind === "error" ? "alert" : "status"}>{notice}</p> : null}
        {hasVariants ? (
          <Link className="fh-product-card__action fh-product-card__action--link" to={detailPath}>گزینش گزینه‌ها <ArrowLeft aria-hidden="true" size={16} /></Link>
        ) : (
          <button className="fh-product-card__action" type="button" onClick={handleAdd} disabled={adding || !id}>
            {adding ? "در حال افزودن…" : "افزودن به سبد"}
          </button>
        )}
      </div>
    </article>
  );
}
