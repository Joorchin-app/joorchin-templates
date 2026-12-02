import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { formatMoney } from "@/lib/money";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { PetImage } from "./PetImage";
import { freeShippingThreshold, toFa } from "./format";

/**
 * Slide-over shopping cart with a free-shipping progress bar (threshold:
 * ۱٬۵۰۰٬۰۰۰ Toman), quantity controls and a live total.
 *
 * Totals come from the Joorchin server cart when the ecommerce plugin is
 * installed. Without the plugin the drawer shows a clearly labelled browser-local
 * preview cart and never offers a checkout that the backend cannot fulfil.
 */
export function CartDrawer({ open, onOpenChange, cart, onUpdate, onRemove }) {
  const threshold = freeShippingThreshold(cart.currency);
  const remaining = Math.max(0, threshold - cart.subtotal);
  const progress = threshold > 0 ? Math.min(100, (cart.subtotal / threshold) * 100) : 0;
  const isServer = cart.mode === "server";

  return (
    <Sheet open={open} onOpenChange={onOpenChange} direction="left">
      <SheetContent className="flex w-full max-w-md flex-col gap-0 border-cream-300 bg-cream-50 p-0">
        <div className="flex items-center justify-between border-b border-cream-300 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag aria-hidden className="size-5 text-orange-ink" />
            <SheetTitle className="text-lg font-black text-ink">سبد خرید</SheetTitle>
            <span className="rounded-full bg-orange-light px-2.5 py-0.5 text-xs font-black text-orange-ink">
              {toFa(cart.count)} کالا
            </span>
            {!isServer && cart.mode === "local" ? (
              <span className="rounded-full border border-cream-300 bg-white px-2.5 py-0.5 text-[11px] font-bold text-muted">
                پیش‌نمایش
              </span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="بستن سبد خرید"
            className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-cream-200 hover:text-ink"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <SheetDescription className="sr-only">مدیریت کالاهای موجود در سبد خرید</SheetDescription>

        <div className="border-b border-cream-300 px-5 py-4">
          <div className="rounded-2xl border border-cream-300 bg-white p-3.5">
            <p className="flex items-center gap-2 text-xs leading-6 font-bold text-ink">
              <Truck aria-hidden className="size-4 shrink-0 text-orange-ink" />
              {remaining > 0 ? (
                <span>
                  تنها <span className="text-orange-ink">{formatMoney(remaining, cart.currency)}</span> تا ارسال رایگان
                  باقی مانده است.
                </span>
              ) : (
                <span>تبریک! ارسال سفارش شما رایگان شد.</span>
              )}
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-cream-200">
              <div
                className="h-full rounded-full bg-orange transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.items.length ? (
            <ul className="space-y-3">
              {cart.items.map((item) => (
                <li key={item.id} className="flex gap-3 rounded-2xl border border-cream-300 bg-white p-3">
                  <PetImage src={item.image} alt="" className="size-16 shrink-0 rounded-2xl object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-2 text-sm leading-6 font-bold text-ink">{item.title}</p>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`حذف ${item.title} از سبد`}
                        className="grid size-7 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-cream-200 hover:text-ink"
                      >
                        <Trash2 aria-hidden className="size-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-9 items-center rounded-full border border-cream-300 bg-cream-50 px-1">
                        <button
                          type="button"
                          onClick={() => onUpdate(item.id, item.qty - 1)}
                          disabled={cart.busy}
                          aria-label={`کاهش تعداد ${item.title}`}
                          className="grid size-7 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light disabled:opacity-40"
                        >
                          <Minus aria-hidden className="size-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-sm font-black text-ink">{toFa(item.qty)}</span>
                        <button
                          type="button"
                          onClick={() => onUpdate(item.id, item.qty + 1)}
                          disabled={cart.busy}
                          aria-label={`افزایش تعداد ${item.title}`}
                          className="grid size-7 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light disabled:opacity-40"
                        >
                          <Plus aria-hidden className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-black text-sage">
                        {formatMoney(item.lineTotal, item.currency || cart.currency)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-orange-light text-orange-ink">
                <ShoppingBag aria-hidden className="size-7" />
              </span>
              <p className="text-sm font-bold text-ink">سبد خرید شما خالی است.</p>
              <p className="max-w-xs text-xs leading-6 text-muted">
                محصولات مورد علاقه دوست پشمالوی خود را به سبد اضافه کنید.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-cream-300 bg-white px-5 py-4">
          {cart.error ? (
            <p role="alert" className="mb-3 rounded-2xl bg-cream-100 px-3 py-2 text-xs leading-6 text-muted">
              {cart.error}
            </p>
          ) : null}

          <dl className="space-y-2 text-sm">
            <div className="flex items-center justify-between text-muted">
              <dt>جمع کالاها</dt>
              <dd className="font-bold text-ink">{formatMoney(cart.subtotal, cart.currency)}</dd>
            </div>
            <div className="flex items-center justify-between text-muted">
              <dt>هزینه ارسال</dt>
              <dd className="font-bold text-ink">
                {cart.subtotal >= threshold && cart.subtotal > 0 ? "رایگان" : "در تسویه‌حساب محاسبه می‌شود"}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-cream-200 pt-2">
              <dt className="font-black text-ink">مبلغ قابل پرداخت</dt>
              <dd className="text-lg font-black text-sage">{formatMoney(cart.total, cart.currency)}</dd>
            </div>
          </dl>

          {isServer ? (
            <Link
              to={SHOP_ROUTES.checkout}
              onClick={() => onOpenChange(false)}
              className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-orange text-sm font-black text-ink shadow-glow transition-colors hover:bg-orange-dark"
            >
              ادامه فرایند خرید
            </Link>
          ) : (
            <div className="mt-4 space-y-2">
              <button
                type="button"
                disabled
                className="flex h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-cream-200 text-sm font-black text-muted"
              >
                ادامه فرایند خرید
              </button>
              <p className="text-center text-[11px] leading-5 text-muted">
                {cart.mode === "local"
                  ? "این سبد فقط برای پیش‌نمایش طراحی است. پس از نصب افزونه فروشگاهی در جورچین، سبد و تسویه‌حساب واقعی فعال می‌شود."
                  : "سبد خرید موقتاً در دسترس نیست. لطفاً صفحه را دوباره بارگذاری کنید."}
              </p>
            </div>
          )}

          {isServer && cart.items.length ? (
            <p className="mt-3 text-center text-[11px] leading-5 text-muted">
              مبلغ نهایی در تسویه‌حساب توسط سرور محاسبه می‌شود.
            </p>
          ) : null}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default CartDrawer;
