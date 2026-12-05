import { Link } from "react-router-dom";
import { ROUTES } from "@/content/petcare";
import { Eye, Heart, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { PetImage } from "./PetImage";
import { discountPercent, formatPrice, toFa } from "./format";

/**
 * Product card for the best-sellers grid (DESIGN.md §4.6).
 *
 * The image and the title link to the dedicated product page; wishlist, quick
 * view and add-to-cart stay independent buttons so the card works in the grid,
 * in the wishlist and in the related-products list.
 */
export function ProductCard({ product, wished, onToggleWishlist, onQuickView, onAdd, href }) {
  const productHref = href || (product.id ? ROUTES.product(product.id) : null);
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <article
      data-product-card
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-cream-300 bg-cream-50 shadow-card transition-transform duration-200 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        {productHref ? (
          <Link to={productHref} aria-label={product.title} className="block size-full">
            <PetImage
              src={product.images?.[0]}
              alt={product.title}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        ) : (
          <PetImage
            src={product.images?.[0]}
            alt={product.title}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {discount > 0 ? (
          <span className="absolute start-3 top-3 rounded-full bg-orange px-3 py-1 text-xs font-black text-ink">
            {toFa(discount)}٪ تخفیف
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-pressed={wished}
          aria-label={wished ? `حذف ${product.title} از علاقه‌مندی‌ها` : `افزودن ${product.title} به علاقه‌مندی‌ها`}
          className="absolute end-3 top-3 grid size-9 place-items-center rounded-full bg-white/95 text-ink shadow-soft transition-colors hover:bg-white"
        >
          <Heart aria-hidden className={cn("size-4", wished && "fill-orange text-orange")} />
        </button>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`مشاهده سریع ${product.title}`}
          className="absolute bottom-3 end-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-white/95 px-3 text-xs font-bold text-ink shadow-soft transition-colors hover:bg-white"
        >
          <Eye aria-hidden className="size-4" />
          <span className="hidden sm:inline">مشاهده سریع</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.categoryLabel ? <span className="text-xs text-muted">{product.categoryLabel}</span> : null}
        <h3 className="line-clamp-2 text-sm leading-6 font-black text-ink sm:text-base">
          {productHref ? (
            <Link to={productHref} className="transition-colors hover:text-orange-ink">
              {product.title}
            </Link>
          ) : (
            product.title
          )}
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="flex min-w-0 flex-col">
            <span className="text-base font-black text-sage">{formatPrice(product)}</span>
            {discount > 0 ? (
              <span className="text-xs text-muted line-through">
                {formatPrice({ price: product.compareAtPrice, currency: product.currency })}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => onAdd(product)}
            aria-label={`افزودن ${product.title} به سبد خرید`}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-orange-light px-3.5 text-xs font-black text-orange-ink transition-colors hover:bg-orange hover:text-ink sm:text-sm"
          >
            <Plus aria-hidden className="size-4" strokeWidth={2.5} />
            افزودن
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
