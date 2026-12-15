"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBasket, Trash2, X } from "lucide-react";
import { useCart } from "./CartProvider";
import { faThousands, priceLabel } from "@/lib/format";

export default function CartDrawer({ currency = "تومان" }: { currency?: string }) {
  const { items, total, open, setOpen, setQty, remove, count } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-50 bg-pine/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-label="سبد خرید"
            className="paper-grain fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col border-l-4 border-pine bg-kraft"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b-4 border-pine bg-pine px-5 py-4 text-kraft">
              <h2 className="flex items-center gap-2 font-display text-xl">
                <ShoppingBasket size={19} />
                سبد خرید
                <span className="text-sm text-kraft/70">({faThousands(count)} قلم)</span>
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن"
                className="grid h-9 w-9 place-items-center border border-kraft/40 transition-colors hover:bg-kraft/15"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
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
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-kraft-deep">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-pine">{item.name}</p>
                        <p className="mt-0.5 text-xs text-ink-faint">
                          {priceLabel(item.price, currency)} / {item.unit}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex items-center border border-pine">
                            <button
                              type="button"
                              aria-label="کم کردن"
                              onClick={() => setQty(item.id, item.qty - 1)}
                              className="grid h-7 w-7 place-items-center text-pine hover:bg-pine hover:text-kraft"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-8 text-center text-xs font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="زیاد کردن"
                              onClick={() => setQty(item.id, item.qty + 1)}
                              className="grid h-7 w-7 place-items-center text-pine hover:bg-pine hover:text-kraft"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label="حذف"
                            onClick={() => remove(item.id)}
                            className="grid h-7 w-7 place-items-center text-danger hover:bg-danger hover:text-white"
                          >
                            <Trash2 size={14} />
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
              <div className="border-t-4 border-pine bg-paper px-5 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="eyebrow text-ink-faint">جمع کل</span>
                  <span className="font-display text-2xl text-pine tabular-nums">
                    {priceLabel(total, currency)}
                  </span>
                </div>
                <Link
                  href="/cart"
                  onClick={() => setOpen(false)}
                  className="btn-solid mt-4 w-full"
                >
                  بررسی و ثبت سفارش
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-2 w-full py-2 text-sm text-ink-soft hover:text-pine"
                >
                  ادامهٔ خرید
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
