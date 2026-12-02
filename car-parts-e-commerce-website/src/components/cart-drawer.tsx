"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/pricing";
import { formatAmount, formatMoney } from "@/lib/format";

export default function CartDrawer() {
  const { drawerOpen, closeDrawer, items, subtotalCents, setQuantity, removeItem, pending } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - subtotalCents);
  const progress = Math.min(100, Math.round((subtotalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100));

  return (
    <>
      <div
        onClick={closeDrawer}
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      {/* در حالت راست‌به‌چپ، سبد از سمت چپ صفحه باز می‌شود (همان سمت که آیکن سبد قرار دارد). */}
      <aside
        role="dialog"
        aria-label="سبد خرید"
        className={`fixed left-0 top-0 z-[61] flex h-full w-full max-w-[420px] flex-col bg-ink ring-1 ring-white/10 transition-transform duration-300 ease-out ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="eyebrow">سبد خرید شما</p>
            <p className="display text-lg text-white">
              {items.length} ردیف
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="بستن سبد"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 text-zinc-300 ring-1 ring-white/10 transition hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="border-b border-white/10 px-5 py-4">
          {subtotalCents === 0 ? (
            <p className="kicker">
              ارسال رایگان برای سفارش‌های بالای {formatMoney(FREE_SHIPPING_THRESHOLD_CENTS)}
            </p>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  {remaining === 0
                    ? "ارسال رایگان فعال شد"
                    : `${formatMoney(remaining)} تا ارسال رایگان`}
                </span>
                <span className="mono font-bold text-mint">{progress}٪</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-amber-glow transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2 text-2xl">🧰</div>
              <div>
                <p className="display text-base text-white">هنوز چیزی اینجا نیست</p>
                <p className="mt-1 text-sm text-zinc-500">
                  از کاتالوگ قطعه اضافه کنید تا اینجا نمایش داده شود.
                </p>
              </div>
              <Link href="/catalog" onClick={closeDrawer} className="btn-primary">
                مرور کاتالوگ
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.partId}
                  className={`card flex gap-3 p-3 transition ${pending ? "opacity-70" : "opacity-100"}`}
                >
                  <Link
                    href={`/parts/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-2"
                  >
                    <Image src={item.imageUrl} alt={item.name} fill sizes="80px" className="object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/parts/${item.slug}`}
                      onClick={closeDrawer}
                      className="line-clamp-2 text-sm font-semibold text-white hover:text-accent-soft"
                    >
                      {item.name}
                    </Link>
                    <p className="kicker mt-1">
                      <span dir="ltr">{item.brandName}</span> · کد <span dir="ltr">{item.sku}</span>
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-full bg-surface-2 ring-1 ring-white/10">
                        <button
                          type="button"
                          aria-label="کاهش تعداد"
                          onClick={() => setQuantity(item.partId, item.quantity - 1)}
                          className="h-7 w-7 text-zinc-300 transition hover:text-white"
                        >
                          −
                        </button>
                        <span className="mono w-7 text-center text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="افزایش تعداد"
                          onClick={() => setQuantity(item.partId, item.quantity + 1)}
                          className="h-7 w-7 text-zinc-300 transition hover:text-white"
                        >
                          +
                        </button>
                      </div>
                      <span className="mono text-sm font-bold text-white">
                        {formatMoney(item.lineTotalCents)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.partId)}
                    aria-label={`حذف ${item.name}`}
                    className="self-start text-zinc-500 transition hover:text-accent"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                      <path
                        d="M5 7h14M9 7V5h6v2m-8 0 1 12h8l1-12"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <footer className="space-y-3 border-t border-white/10 bg-surface/60 px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">جمع کل</span>
              <span className="mono text-lg font-bold text-white">{formatMoney(subtotalCents)}</span>
            </div>
            <p className="text-[11px] leading-loose text-zinc-500">
              مالیات و هزینه‌ی ارسال در مرحله‌ی پرداخت محاسبه می‌شود. سفارش‌های ثبت‌شده تا ساعت ۱۶
              همان روز ارسال می‌شوند.
            </p>
            <div className="grid gap-2">
              <Link href="/checkout" onClick={closeDrawer} className="btn-primary btn-wide">
                پرداخت · {formatMoney(subtotalCents)}
              </Link>
              <Link href="/cart" onClick={closeDrawer} className="btn-dark btn-wide">
                دیدن سبد کامل
              </Link>
            </div>
          </footer>
        ) : null}
      </aside>
    </>
  );
}
