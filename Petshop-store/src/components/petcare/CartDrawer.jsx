import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { formatMoney } from "@/lib/money";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { PetImage } from "./PetImage";
import { freeShippingThreshold, toFa } from "./format";

/**
 * Slide-over shopping cart with a free-shipping progress bar, quantity controls and live total.
 */
export function CartDrawer({ open, onOpenChange, cart, onUpdate, onRemove }) {
  const threshold = freeShippingThreshold(cart.currency);
  const remaining = Math.max(0, threshold - cart.subtotal);
  const progress = threshold > 0 ? Math.min(100, (cart.subtotal / threshold) * 100) : 0;
  const isServer = cart.mode === "server";

  return (
    <Sheet open={open} onOpenChange={onOpenChange} direction="left">
      <SheetContent className="flex w-full max-w-md flex-col gap-0 border-light-outline-variant bg-light-surface-container-lowest p-0">
        <div className="flex items-center justify-between border-b border-light-outline-variant bg-light-surface-container-low px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-light-primary text-light-on-primary">
              <ShoppingBag aria-hidden className="size-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <SheetTitle className="font-title text-[16px] font-semibold text-light-on-surface">
                  سبد خرید شما
                </SheetTitle>
                <span className="rounded-full bg-light-primary-container px-2.5 py-0.5 font-label text-[11px] font-semibold text-light-on-primary-container tabular-nums">
                  {toFa(cart.count)} کالا
                </span>
                {!isServer && cart.mode === "local" ? (
                  <span className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-2 py-0.5 font-label text-[11px] font-semibold text-light-on-surface-variant">
                    پیش‌نمایش
                  </span>
                ) : null}
              </div>
              <p className="font-body text-[12px] text-light-on-surface-variant">بسته‌بندی بهداشتی و ارسال سریع</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="بستن سبد خرید"
            className="grid size-8 place-items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:bg-light-surface-container"
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>

        <SheetDescription className="sr-only">مدیریت کالاهای موجود در سبد خرید</SheetDescription>

        <div className="border-b border-light-outline-variant bg-light-primary-container px-5 py-3">
          <p className="mb-1.5 flex items-center gap-2 font-label text-[12px] font-semibold text-light-on-primary-container tabular-nums">
            <Truck aria-hidden className="size-4 shrink-0" />
            {remaining > 0 ? (
              <span>
                فقط {formatMoney(remaining, cart.currency)} تا ارسال رایگان فاصله دارید!
              </span>
            ) : (
              <span>تبریک! سفارش شما شامل ارسال رایگان شد.</span>
            )}
          </p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-light-surface-container-lowest">
            <div
              className="h-full rounded-full bg-light-primary transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cart.items.length ? (
            <ul className="space-y-3">
              {cart.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3"
                >
                  <PetImage src={item.image} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-1 font-title text-[14px] font-semibold text-light-on-surface">
                        {item.title}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`حذف ${item.title} از سبد`}
                        className="grid size-7 shrink-0 place-items-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container hover:text-light-error"
                      >
                        <Trash2 aria-hidden className="size-4" />
                      </button>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="font-label text-[12px] font-semibold text-light-primary tabular-nums">
                        {formatMoney(item.lineTotal, item.currency || cart.currency)}
                      </span>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-2 py-0.5 tabular-nums">
                        <button
                          type="button"
                          onClick={() => onUpdate(item.id, item.qty + 1)}
                          disabled={cart.busy}
                          aria-label={`افزایش تعداد ${item.title}`}
                          className="px-1 font-label text-[12px] font-semibold text-light-on-surface hover:text-light-primary disabled:opacity-40"
                        >
                          <Plus aria-hidden className="size-3.5" />
                        </button>
                        <span className="min-w-5 text-center font-label text-[12px] font-semibold text-light-on-surface">
                          {toFa(item.qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdate(item.id, item.qty - 1)}
                          disabled={cart.busy}
                          aria-label={`کاهش تعداد ${item.title}`}
                          className="px-1 font-label text-[12px] font-semibold text-light-on-surface hover:text-light-primary disabled:opacity-40"
                        >
                          <Minus aria-hidden className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-light-primary-container text-light-on-primary-container">
                <ShoppingBag aria-hidden className="size-6" />
              </span>
              <p className="font-title text-[16px] font-semibold text-light-on-surface">سبد خرید شما فعلاً خالی است</p>
              <p className="max-w-xs font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                محصولات مورد علاقه دوست پشمالوی خود را به سبد اضافه کنید.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3 border-t border-light-outline-variant bg-light-surface-container-low p-5">
          {cart.error ? (
            <p role="alert" className="rounded-lg border border-light-error/30 bg-light-error-container px-3 py-2 font-body text-[12px] text-light-on-error-container">
              {cart.error}
            </p>
          ) : null}

          <dl className="space-y-2">
            <div className="flex items-center justify-between font-body text-[12px] text-light-on-surface-variant">
              <dt>جمع کالاها:</dt>
              <dd className="font-label font-semibold text-light-on-surface tabular-nums">
                {formatMoney(cart.subtotal, cart.currency)}
              </dd>
            </div>
            <div className="flex items-center justify-between font-body text-[12px] text-light-on-surface-variant">
              <dt>هزینه ارسال:</dt>
              <dd className="font-label text-[12px] font-semibold text-success tabular-nums">
                {cart.subtotal >= threshold && cart.subtotal > 0 ? "رایگان" : "در تسویه‌حساب محاسبه می‌شود"}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-light-outline-variant pt-2 font-title text-[16px] font-semibold text-light-on-surface">
              <dt>مبلغ قابل پرداخت:</dt>
              <dd className="text-light-primary tabular-nums">{formatMoney(cart.total, cart.currency)}</dd>
            </div>
          </dl>

          {isServer ? (
            <Link
              to={SHOP_ROUTES.checkout}
              onClick={() => onOpenChange(false)}
              className="flex w-full items-center justify-center rounded-lg bg-light-primary py-3 font-label text-[14px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue"
            >
              ثبت سفارش و انتقال به درگاه پرداخت
            </Link>
          ) : (
            <div className="space-y-2">
              <button
                type="button"
                disabled
                className="flex w-full cursor-not-allowed items-center justify-center rounded-lg bg-light-surface-container-highest py-3 font-label text-[14px] font-semibold text-light-on-surface-variant"
              >
                ثبت سفارش و انتقال به درگاه پرداخت
              </button>
              <p className="text-center font-body text-[11px] leading-[16px] text-light-on-surface-variant">
                {cart.mode === "local"
                  ? "این سبد فقط برای پیش‌نمایش طراحی است. پس از نصب افزونه فروشگاهی در جورچین، سبد و تسویه‌حساب واقعی فعال می‌شود."
                  : "سبد خرید موقتاً در دسترس نیست. لطفاً صفحه را دوباره بارگذاری کنید."}
              </p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default CartDrawer;
