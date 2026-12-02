import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { PRODUCT_PAGE, ROUTES } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { PetImage } from "./PetImage";
import { discountPercent, formatPrice, toFa } from "./format";

/** Quick-view modal for a product (DESIGN.md §4.6). */
export function QuickViewDialog({ product, open, onOpenChange, onAdd, wished, onToggleWishlist }) {
  // The page keys this dialog by product id, so the quantity starts at 1
  // again whenever another product is opened.
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-hidden rounded-3xl border-cream-300 bg-cream-50 p-0">
        <div className="grid md:grid-cols-12">
          <div className="md:col-span-6">
            <PetImage
              src={product.images?.[0]}
              alt={product.title}
              className="aspect-[4/3] w-full object-cover md:aspect-square"
            />
          </div>

          <div className="flex flex-col gap-3 p-5 sm:p-6 md:col-span-6">
            <div className="flex items-center gap-2 pe-8">
              {product.categoryLabel ? (
                <span className="rounded-full bg-cream-200 px-3 py-1 text-xs font-bold text-muted">
                  {product.categoryLabel}
                </span>
              ) : null}
              {discount > 0 ? (
                <span className="rounded-full bg-orange px-3 py-1 text-xs font-black text-ink">
                  {toFa(discount)}٪ تخفیف
                </span>
              ) : null}
            </div>

            <DialogTitle className="text-lg leading-snug font-black text-ink sm:text-xl">
              {product.title}
            </DialogTitle>
            <DialogDescription className="text-sm leading-7 text-muted">
              {product.description || "بدون توضیحات"}
            </DialogDescription>

            <div className="mt-auto flex flex-col gap-4 pt-2">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-sage">{formatPrice(product)}</span>
                {discount > 0 ? (
                  <span className="text-sm text-muted line-through">
                    {formatPrice({ price: product.compareAtPrice, currency: product.currency })}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex h-11 items-center rounded-full border border-cream-300 bg-white px-1">
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    aria-label="کاهش تعداد"
                    className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light"
                  >
                    <Minus aria-hidden className="size-4" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-black text-ink">{toFa(qty)}</span>
                  <button
                    type="button"
                    onClick={() => setQty((value) => value + 1)}
                    aria-label="افزایش تعداد"
                    className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light"
                  >
                    <Plus aria-hidden className="size-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAdd(product, qty);
                    onOpenChange(false);
                  }}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-orange px-5 text-sm font-black text-ink shadow-glow transition-colors hover:bg-orange-dark"
                >
                  <ShoppingBag aria-hidden className="size-4" />
                  افزودن به سبد
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-pressed={wished}
                  aria-label={wished ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
                  className="grid size-11 place-items-center rounded-full border border-cream-300 bg-white text-ink transition-colors hover:border-orange"
                >
                  <Heart aria-hidden className={cn("size-5", wished && "fill-orange text-orange")} />
                </button>
              </div>

              {/* Full page: gallery, specs, reviews, FAQ — the modal stays the quick path. */}
              <Link
                to={ROUTES.product(product.id)}
                onClick={() => onOpenChange(false)}
                className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-orange-ink underline-offset-4 hover:underline"
              >
                {PRODUCT_PAGE.viewFullPage}
                <ArrowLeft aria-hidden className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default QuickViewDialog;
