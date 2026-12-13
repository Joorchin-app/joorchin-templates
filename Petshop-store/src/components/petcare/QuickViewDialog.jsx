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

/** Quick-view modal for a product (Soft Editorial). */
export function QuickViewDialog({ product, open, onOpenChange, onAdd, wished, onToggleWishlist }) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const discount = discountPercent(product.price, product.compareAtPrice);
  const skuLabel = product.sku || (product.id ? String(product.id).slice(0, 12).toUpperCase() : "");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl overflow-hidden rounded-lg border-light-outline-variant bg-light-surface-container-lowest p-0">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="flex items-center justify-center bg-light-surface-container-low p-5">
            <PetImage
              src={product.images?.[0]}
              alt={product.title}
              className="h-56 w-full rounded-lg border border-light-outline-variant object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 pe-8">
                {product.categoryLabel ? (
                  <span className="rounded-full bg-light-primary-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-primary-container">
                    {product.categoryLabel}
                  </span>
                ) : null}
                {discount > 0 ? (
                  <span className="rounded-full bg-light-secondary-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-secondary-container tabular-nums">
                    {toFa(discount)}٪ تخفیف
                  </span>
                ) : null}
              </div>

              <DialogTitle className="mt-2 font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
                {product.title}
              </DialogTitle>

              {skuLabel ? (
                <p dir="ltr" className="mt-1 text-start font-mono text-[11px] text-light-primary">
                  {skuLabel} • ضمانت اصالت و سلامت کالا
                </p>
              ) : null}

              <DialogDescription className="mt-2.5 font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                {product.description || "بدون توضیحات"}
              </DialogDescription>
            </div>

            <div className="space-y-3 border-t border-light-outline-variant pt-3">
              <div className="flex items-baseline justify-between gap-2 tabular-nums">
                <div className="flex items-baseline gap-2">
                  <span className="font-title text-[16px] font-semibold text-light-on-surface">
                    {formatPrice(product)}
                  </span>
                  {discount > 0 ? (
                    <span className="font-body text-[12px] text-light-on-surface-variant line-through">
                      {formatPrice({ price: product.compareAtPrice, currency: product.currency })}
                    </span>
                  ) : null}
                </div>

                <div className="inline-flex h-9 items-center rounded-full border border-light-outline-variant bg-light-surface-container-low px-1 tabular-nums">
                  <button
                    type="button"
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    aria-label="کاهش تعداد"
                    className="grid size-7 place-items-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container"
                  >
                    <Minus aria-hidden className="size-3.5" />
                  </button>
                  <span className="min-w-6 text-center font-label text-[12px] font-semibold text-light-on-surface">
                    {toFa(qty)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((value) => value + 1)}
                    aria-label="افزایش تعداد"
                    className="grid size-7 place-items-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container"
                  >
                    <Plus aria-hidden className="size-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onAdd(product, qty);
                    onOpenChange(false);
                  }}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-light-primary px-4 font-label text-[12px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue"
                >
                  <ShoppingBag aria-hidden className="size-4" />
                  + افزودن به سبد
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-pressed={wished}
                  aria-label={wished ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
                  className="grid size-10 place-items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-secondary transition-colors hover:border-powder-blue"
                >
                  <Heart aria-hidden className={cn("size-4", wished && "fill-light-secondary text-light-secondary")} />
                </button>
              </div>

              <Link
                to={ROUTES.product(product.id)}
                onClick={() => onOpenChange(false)}
                className="inline-flex w-full items-center justify-center gap-1.5 font-label text-[12px] font-semibold text-light-primary underline-offset-4 hover:underline"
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
