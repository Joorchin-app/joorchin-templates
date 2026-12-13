import { Link } from "react-router-dom";
import { ROUTES } from "@/content/petcare";
import { Eye, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { PetImage } from "./PetImage";
import { discountPercent, formatPrice, toFa } from "./format";

/**
 * Editorial product card: Pure White surface, 1px outline-variant border,
 * Soft Pink discount badge, Fira Code SKU, tabular-nums pricing, and Steel Blue CTA.
 */
export function ProductCard({ product, wished, onToggleWishlist, onQuickView, onAdd, href }) {
  const productHref = href || (product.id ? ROUTES.product(product.id) : null);
  const discount = discountPercent(product.price, product.compareAtPrice);
  const skuLabel = product.sku || (product.id ? String(product.id).slice(0, 12).toUpperCase() : "");
  const metaLabel = product.weightLabel || product.categoryLabel;

  return (
    <article
      data-product-card
      className="group flex h-full flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 transition-colors duration-150 hover:border-powder-blue"
    >
      <div>
        <div className="relative mb-3.5 h-48 overflow-hidden rounded-lg bg-light-surface-container-low">
          {productHref ? (
            <Link to={productHref} aria-label={product.title} className="block size-full">
              <PetImage src={product.images?.[0]} alt={product.title} className="size-full object-cover" />
            </Link>
          ) : (
            <PetImage src={product.images?.[0]} alt={product.title} className="size-full object-cover" />
          )}

          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-pressed={wished}
            aria-label={wished ? `حذف ${product.title} از علاقه‌مندی‌ها` : `افزودن ${product.title} به علاقه‌مندی‌ها`}
            className={cn(
              "absolute top-2.5 end-2.5 flex size-8 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest transition-colors duration-150 hover:border-powder-blue",
              wished ? "text-light-secondary" : "text-light-on-surface-variant",
            )}
          >
            <Heart aria-hidden className={cn("size-4", wished && "fill-light-secondary text-light-secondary")} />
          </button>

          {discount > 0 ? (
            <span className="absolute top-2.5 start-2.5 rounded-full bg-light-secondary-container px-2.5 py-0.5 font-label text-[12px] leading-[16px] font-semibold text-light-on-secondary-container tabular-nums">
              {toFa(discount)}٪ تخفیف
            </span>
          ) : null}

          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`مشاهده سریع ${product.title}`}
            className="absolute inset-x-2.5 bottom-2.5 flex translate-y-2 items-center justify-center gap-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest py-2 font-label text-[12px] font-semibold text-light-on-surface opacity-0 transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
          >
            <Eye aria-hidden className="size-4" />
            <span>مشاهده سریع</span>
          </button>
        </div>

        {skuLabel ? (
          <span
            dir="ltr"
            className="mb-1 block text-start font-mono text-[11px] leading-[16px] font-medium text-light-on-surface-variant"
          >
            {skuLabel}
          </span>
        ) : null}

        <h3 className="line-clamp-1 font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
          {productHref ? (
            <Link to={productHref} className="transition-colors duration-150 hover:text-light-primary">
              {product.title}
            </Link>
          ) : (
            product.title
          )}
        </h3>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          {metaLabel ? (
            <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums">
              {metaLabel}
            </span>
          ) : (
            <span />
          )}
          <span aria-label="امتیاز ۵ از ۵" className="text-[12px] tracking-wider text-light-primary tabular-nums">
            ★★★★★
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-light-outline-variant pt-3">
        <div className="min-w-0 tabular-nums">
          {discount > 0 ? (
            <span className="block font-body text-[12px] leading-[18px] text-light-on-surface-variant line-through">
              {formatPrice({ price: product.compareAtPrice, currency: product.currency })}
            </span>
          ) : null}
          <span className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
            {formatPrice(product)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAdd(product)}
          aria-label={`افزودن ${product.title} به سبد خرید`}
          className="shrink-0 rounded-lg bg-light-primary px-3.5 py-2 font-label text-[12px] leading-[16px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue whitespace-nowrap"
        >
          + افزودن به سبد
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
