import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Check, ShoppingBasket } from "lucide-react";
import { addToCart } from "@/api/plugins/ecommerce";
import { Button } from "@/components/ui/button";
import { image } from "@/lib/images";
import { formatMoney, formatPrice } from "@/lib/money";
import { CART_QUERY_KEY, faNum } from "@/lib/nursery-ui";

const FALLBACKS = ["monstera-corner", "pots-shelf", "sapling-rows", "balcony-garden"];

/**
 * One live ecommerce product. Title, price and stock always come from the
 * server row; the cart write is confirmed by the SDK before any success
 * message appears, and failures surface the server message.
 */
export default function ProductCard({ product, index = 0, demo = false }) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const queryClient = useQueryClient();

  const title = product?.title || product?.name || "گیاه بدون عنوان";
  const description = product?.description || "";
  const variants = Array.isArray(product?.variants) ? product.variants : [];
  const stock = product?.stock;
  const outOfStock = stock !== undefined && stock !== null && Number(stock) <= 0;
  const lowStock = !outOfStock && stock !== undefined && stock !== null && Number(stock) > 0 && Number(stock) <= 3;
  const cover =
    Array.isArray(product?.images) && product.images[0]
      ? product.images[0]
      : product?.image
        ? product.image
        : image(product?.imageKey || FALLBACKS[index % FALLBACKS.length], { width: 800, format: "webp" });
  const productId = product?._id || product?.id || "";
  const detailTo = `/shop/product-detail/${encodeURIComponent(productId)}`;

  async function handleAdd() {
    if (demo) {
      setStatus("demo");
      setMessage("این محصول نمایشی است و هنوز در فروشگاه ثبت نشده است؛ پس از ثبت واقعی در پنل فروشگاه، خرید از همین‌جا انجام می‌شود.");
      return;
    }
    setStatus("pending");
    setMessage("");
    try {
      const variant = variants[variantIndex];
      const variantId = variant ? variant.sku || variant._id || variant.id : undefined;
      await addToCart(product._id || product.id, 1, variantId);
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      setStatus("done");
      setMessage("به سبد خرید اضافه شد. مبلغ نهایی هنگام تسویه توسط سرور محاسبه می‌شود.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.message
          ? error.message
          : "افزودن به سبد انجام نشد. دوباره تلاش کنید.",
      );
    }
  }

  return (
    <article className="nur-lift group flex h-full flex-col overflow-hidden rounded-surface border border-border bg-card shadow-sm">
      <div className="relative overflow-hidden">
        <img
          src={cover}
          alt={title}
          width="800"
          height="600"
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {demo ? (
            <span className="rounded-pill bg-brand-900 px-3 py-1 text-xs font-bold text-brand-50">
              نمایشی
            </span>
          ) : (
            <span />
          )}
          <span>
            {outOfStock ? (
              <span className="rounded-pill bg-card px-3 py-1 text-xs font-bold text-state-error-ink shadow-sm">
                ناموجود
              </span>
            ) : lowStock ? (
              <span className="rounded-pill bg-card px-3 py-1 text-xs font-bold text-state-warning-ink shadow-sm">
                موجودی کم؛ فقط {faNum(stock)} عدد
              </span>
            ) : (
              <span />
            )}
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-heading text-lg font-bold leading-8">
          <Link to={detailTo} className="rounded-sm outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
            {title}
          </Link>
        </h3>
        {description ? (
          <p className="line-clamp-3 text-sm leading-7 text-muted-foreground">{description}</p>
        ) : (
          <p className="text-sm leading-7 text-muted-foreground">مشخصات کامل این گیاه در صفحه محصول فروشگاه آمده است.</p>
        )}
        {variants.length > 0 ? (
          <label className="grid gap-1.5 text-sm font-medium">
            انتخاب اندازه یا نوع
            <select
              value={variantIndex}
              onChange={(event) => setVariantIndex(Number(event.target.value))}
              aria-label={`انتخاب اندازه یا نوع ${title}`}
            >
              {variants.map((variant, i) => (
                <option key={variant.sku || variant._id || variant.id || i} value={i}>
                  {variant.name || variant.title || variant.label || variant.sku || `گزینه ${faNum(i + 1)}`}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <p className="font-heading text-base font-bold text-primary">
            {formatPrice(product)}
            {product?.compareAtPrice && Number(product.compareAtPrice) > Number(product.price) ? (
              <span className="block text-xs font-normal text-muted-foreground line-through">
                {formatMoney(product.compareAtPrice, product.currency)}
              </span>
            ) : null}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            onClick={handleAdd}
            disabled={status === "pending" || outOfStock || (demo && status === "demo")}
            className="flex-1"
          >
            {demo ? (
              "به‌زودی در فروشگاه"
            ) : status === "pending" ? (
              "در حال افزودن…"
            ) : status === "done" ? (
              <>
                <Check className="size-4" aria-hidden /> افزوده شد
              </>
            ) : (
              <>
                <ShoppingBasket className="size-4" aria-hidden /> افزودن به سبد
              </>
            )}
          </Button>
          <Link to={detailTo}
            className="inline-flex h-control items-center rounded-control border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            جزئیات
          </Link>
        </div>
        {message ? (
          <p
            role={status === "error" ? "alert" : "status"}
            className={`text-sm leading-7 ${status === "error" ? "text-state-error-ink" : status === "demo" ? "text-muted-foreground" : "text-state-success-ink"}`}
          >
            {message}
            {status === "done" ? (
              <>
                {" "}
                <Link to="/shop/cart" className="font-bold underline underline-offset-4">
                  مشاهده سبد خرید
                </Link>
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    </article>
  );
}
