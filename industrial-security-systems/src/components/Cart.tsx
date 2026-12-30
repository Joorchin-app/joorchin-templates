import { useEffect } from "react";
import { AlertCircle, CheckCircle2, Info, ShoppingCart, Trash2, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, toFa, toman } from "@/lib/format";
import { useShop } from "@/store/shop";

/* ------------------------------ Cart drawer ------------------------------ */

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, removeItem, totalQty, totalPrice, clearCart, pushToast } = useShop();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  return (
    <>
      <div
        onClick={() => setCartOpen(false)}
        className={cn(
          "fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300",
          cartOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        aria-hidden={!cartOpen}
        className={cn(
          "fixed top-0 left-0 z-50 flex h-dvh w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-250 ease-out",
          cartOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between bg-brand-graphite p-5 text-white">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4 text-brand-yellow" />
            <span className="text-base font-bold">سبد خرید شما</span>
            <span className="rounded-full bg-brand-yellow px-2 py-0.5 text-xs font-black text-brand-graphite">{toFa(totalQty)}</span>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            aria-label="بستن سبد خرید"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-5">
          {cart.length === 0 ? (
            <div className="py-16 text-center text-sm text-brand-steel">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light">
                <ShoppingCart className="h-7 w-7 text-brand-steel" />
              </div>
              سبد خرید شما در حال حاضر خالی است.
              <p className="mt-2 text-xs">پکیج‌های آماده ارزان‌تر از خرید تفکیکی تمام می‌شوند.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex flex-col gap-2 rounded-xl border border-gray-200 bg-brand-light p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs leading-5 font-bold text-brand-graphite sm:text-sm">
                    <span className="mb-1 block font-mono text-[10px] tracking-wider text-brand-steel uppercase">
                      {item.kind === "package" ? "PACKAGE" : "PRODUCT"} · {item.id}
                    </span>
                    {item.title}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="حذف"
                    className="shrink-0 rounded-md p-1 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                {item.meta && <p className="text-[11px] text-brand-steel">{item.meta}</p>}
                <div className="mt-1 flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-1.5 py-1">
                    <button
                      onClick={() => setQty(item.id, 1)}
                      className="h-6 w-6 rounded bg-brand-light text-xs font-bold text-brand-graphite transition hover:bg-brand-yellow"
                    >
                      +
                    </button>
                    <span className="px-1 text-xs font-bold">{toFa(item.qty)}</span>
                    <button
                      onClick={() => setQty(item.id, -1)}
                      className="h-6 w-6 rounded bg-brand-light text-xs font-bold text-brand-graphite transition hover:bg-gray-200"
                    >
                      −
                    </button>
                  </div>
                  <span className="tnum text-xs font-black text-brand-graphite sm:text-sm">
                    {faNumber(item.price * item.qty)}
                    <span className="mr-1 text-[11px] font-medium text-brand-steel">تومان</span>
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-gray-200 bg-brand-light p-5">
          <div className="mb-2 flex items-center justify-between text-xs text-brand-steel">
            <span>هزینه ارسال سراسری</span>
            <span className="font-bold text-emerald-700">{totalPrice >= 10000000 ? "رایگان" : "به عهده مشتری"}</span>
          </div>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-brand-steel">جمع کل قابل پرداخت:</span>
            <span className="tnum text-lg font-black text-brand-graphite">{toman(totalPrice)}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                if (cart.length === 0) {
                  pushToast("سبد خرید شما خالی است. ابتدا محصول یا پکیج مورد نظر را اضافه کنید.", "info");
                  return;
                }
                setCartOpen(false);
                pushToast("سفارش شما ثبت اولیه شد! کارشناسان ایمن صنعت جهت هماهنگی ارسال تماس می‌گیرند.", "success");
                clearCart();
              }}
              className="flex-1 rounded-xl bg-brand-yellow py-3.5 text-sm font-extrabold text-brand-graphite shadow-sm transition hover:bg-brand-yellow-hover"
            >
              تکمیل سفارش و مشاوره پیش از ارسال
            </button>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="rounded-xl border border-gray-300 px-3 text-xs font-bold text-brand-steel transition hover:border-red-400 hover:text-red-500"
              >
                خالی کردن
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

/* -------------------------------- Toaster -------------------------------- */

const ICONS = { success: CheckCircle2, info: Info, warn: AlertCircle };

export function Toaster() {
  const { toasts, dismissToast } = useShop();
  return (
    <div
      data-toaster
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-[60] w-[min(92vw,26rem)] space-y-2 transition-[bottom] duration-200 ease-out sm:right-5 sm:bottom-5"
    >
      {toasts.map((t) => {
        const Icon = ICONS[t.tone];
        return (
          <div
            key={t.id}
            role="status"
            className={cn(
              "flex items-start justify-between gap-3 rounded-xl bg-brand-graphite px-4 py-3 text-xs text-white shadow-xl transition-all duration-300 sm:text-sm",
              t.tone === "success" ? "border-r-4 border-brand-yellow" : t.tone === "warn" ? "border-r-4 border-red-400" : "border-r-4 border-brand-steel",
            )}
          >
            <span className="flex items-start gap-2">
              <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", t.tone === "warn" ? "text-red-300" : "text-brand-yellow")} />
              {t.message}
            </span>
            <button onClick={() => dismissToast(t.id)} aria-label="بستن" className="text-gray-400 transition hover:text-white">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
