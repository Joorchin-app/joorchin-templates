import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { PetImage } from "./PetImage";
import { formatPrice } from "./format";

/** Saved products (browser-local wishlist) with add-to-cart and remove. */
export function WishlistDialog({ open, onOpenChange, products, wishlist, onAdd }) {
  const items = products.filter((product) => wishlist.ids.includes(product.id));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-lg border-light-outline-variant bg-light-surface-container-lowest p-6">
        <DialogTitle className="flex items-center gap-2 font-title text-[18px] font-semibold text-light-on-surface">
          <Heart aria-hidden className="size-5 fill-light-secondary text-light-secondary" />
          علاقه‌مندی‌ها
        </DialogTitle>
        <DialogDescription className="font-body text-[14px] text-light-on-surface-variant">
          محصولاتی که برای بعد نگه داشته‌اید.
        </DialogDescription>

        {items.length ? (
          <ul className="mt-2 space-y-3">
            {items.map((product) => (
              <li
                key={product.id}
                className="flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3"
              >
                <PetImage src={product.images?.[0]} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-title text-[14px] font-semibold text-light-on-surface">
                    {product.title}
                  </p>
                  <p className="mt-0.5 font-label text-[12px] font-semibold text-light-primary tabular-nums">
                    {formatPrice(product)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={`افزودن ${product.title} به سبد خرید`}
                  className="grid size-9 shrink-0 place-items-center rounded-lg bg-light-primary text-light-on-primary transition-colors duration-150 hover:bg-deep-blue"
                >
                  <ShoppingBag aria-hidden className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => wishlist.toggle(product.id)}
                  aria-label={`حذف ${product.title} از علاقه‌مندی‌ها`}
                  className="grid size-9 shrink-0 place-items-center rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant transition-colors hover:text-light-error"
                >
                  <Trash2 aria-hidden className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-low px-4 py-10 text-center font-body text-[14px] text-light-on-surface-variant">
            هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default WishlistDialog;
