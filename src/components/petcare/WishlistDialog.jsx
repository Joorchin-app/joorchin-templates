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
      <DialogContent className="max-w-lg rounded-3xl border-cream-300 bg-cream-50 p-6">
        <DialogTitle className="flex items-center gap-2 text-lg font-black text-ink">
          <Heart aria-hidden className="size-5 fill-orange text-orange" />
          علاقه‌مندی‌ها
        </DialogTitle>
        <DialogDescription className="text-sm text-muted">
          محصولاتی که برای بعد نگه داشته‌اید.
        </DialogDescription>

        {items.length ? (
          <ul className="mt-2 space-y-3">
            {items.map((product) => (
              <li key={product.id} className="flex items-center gap-3 rounded-2xl border border-cream-300 bg-white p-3">
                <PetImage src={product.images?.[0]} alt="" className="size-16 shrink-0 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-bold text-ink">{product.title}</p>
                  <p className="mt-1 text-sm font-black text-sage">{formatPrice(product)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onAdd(product)}
                  aria-label={`افزودن ${product.title} به سبد خرید`}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-orange-light text-orange-ink transition-colors hover:bg-orange hover:text-ink"
                >
                  <ShoppingBag aria-hidden className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => wishlist.toggle(product.id)}
                  aria-label={`حذف ${product.title} از علاقه‌مندی‌ها`}
                  className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-cream-200 hover:text-ink"
                >
                  <Trash2 aria-hidden className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-cream-300 bg-white px-4 py-10 text-center text-sm text-muted">
            هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default WishlistDialog;
