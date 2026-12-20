import { photo } from "@/lib/images";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBasket, Trash2, X } from "lucide-react";
import { useCart } from "./CartProvider";
import { faThousands, priceLabel } from "@/lib/format";
import { useDialog } from "@/lib/useDialog";

/**
 * Cart drawer as a real modal dialog: Escape closes, focus is trapped and
 * restored, body scroll locks, and the panel respects safe-area insets.
 * Enter/exit are CSS animations driven by a closed/open/closing phase:
 * animations start on first paint, unlike a mount+class-flip transition
 * which React can batch into a single paint (drawer would just appear).
 */
export default function CartDrawer({ currency = "تومان" }: { currency?: string }) {
  const { items, total, open, setOpen, setQty, remove, count } = useCart();
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const panelRef = useDialog<HTMLElement>(open, () => setOpen(false));

  useEffect(() => {
    if (open) setPhase("open");
    else setPhase((p) => (p === "closed" ? p : "closing"));
  }, [open]);

  useEffect(() => {
    if (phase !== "closing") return;
    const timer = window.setTimeout(() => setPhase("closed"), 290);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "closed") return null;

  return (
    <>
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 cursor-pointer bg-pine/45 backdrop-blur-[2px] ${
          phase === "open" ? "scrim-in" : "scrim-out"
        }`}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="سبد خرید"
        className={`paper-grain fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col border-l-4 border-pine bg-kraft shadow-[-18px_0_40px_-24px_rgba(15,59,51,0.55)] ${
          phase === "open" ? "drawer-in" : "drawer-out"
        }`}
      >
        <div className="flex items-center justify-between border-b-4 border-pine bg-pine px-5 pb-4 pt-[calc(1rem+env(safe-area-inset-top))] text-kraft">
          <h2 className="flex items-center gap-2 font-display text-xl">
            <ShoppingBasket size={19} />
            سبد خرید
            <span className="text-sm text-kraft/70">({faThousands(count)} قلم)</span>
          </h2>
          <button
            type="button"
            data-autofocus
            onClick={() => setOpen(false)}
            aria-label="بستن سبد خرید"
            className="grid h-11 w-11 shrink-0 place-items-center border border-kraft/40 transition-colors hover:bg-kraft/15"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <ShoppingBasket
                  size={44}
                  className="mx-auto text-sage"
                  strokeWidth={1.2}
                />
                <p className="mt-4 font-display text-lg text-pine">سبد خالی است</p>
                <p className="mt-1 text-sm leading-7 text-ink-soft">
                  از پیشخوان امروز چیزی انتخاب کنید؛ تا اتمام بار.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-outline mt-5"
                >
                  بازگشت به پیشخوان
                </button>
              </div>
            </div>
          ) : (
            <ul className="grid gap-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 border border-kraft-line bg-paper p-3"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-kraft-deep">
                    <img
                      src={photo(item.image)}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-pine">{item.name}</p>
                    <p className="mt-0.5 text-xs text-ink-faint">
                      {priceLabel(item.price, currency)} / {item.unit}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <div className="flex items-center border border-pine">
                        <button
                          type="button"
                          aria-label="کم کردن"
                          onClick={() => setQty(item.id, item.qty - 1)}
                          className="grid h-11 w-11 place-items-center text-pine transition-[background-color,color,scale] duration-100 active:scale-95 hover:bg-pine hover:text-kraft"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-bold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label="زیاد کردن"
                          onClick={() => setQty(item.id, item.qty + 1)}
                          className="grid h-11 w-11 place-items-center text-pine transition-[background-color,color,scale] duration-100 active:scale-95 hover:bg-pine hover:text-kraft"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label={`حذف ${item.name}`}
                        onClick={() => remove(item.id)}
                        className="grid h-11 w-11 place-items-center text-danger transition-[background-color,color,scale] duration-100 active:scale-95 hover:bg-danger hover:text-white"
                      >
                        <Trash2 size={15} />
                      </button>
                      <span className="mr-auto text-sm font-black text-persimmon-deep tabular-nums">
                        {faThousands(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t-4 border-pine bg-paper px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4">
            <div className="flex items-baseline justify-between">
              <span className="eyebrow text-ink-faint">جمع کل</span>
              <span className="font-display text-2xl text-pine tabular-nums">
                {priceLabel(total, currency)}
              </span>
            </div>
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="btn-solid mt-4 w-full"
            >
              بررسی و ثبت سفارش
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-2 min-h-11 w-full py-2 text-sm text-ink-soft hover:text-pine"
            >
              ادامهٔ خرید
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
