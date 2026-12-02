"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { FREE_SHIPPING_THRESHOLD_CENTS, GROUND_SHIPPING_CENTS, TAX_LABEL, taxCentsFor } from "@/lib/pricing";
import { formatMoney, formatNumber, stockLabel } from "@/lib/format";

export default function CartView() {
  const { items, subtotalCents, setQuantity, removeItem, clearCart, pending, ready } = useCart();
  const shippingCents =
    subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS || subtotalCents === 0 ? 0 : GROUND_SHIPPING_CENTS;
  const tax = taxCentsFor(subtotalCents);

  if (!ready) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-3">
          {[0, 1, 2].map((index) => (
            <div key={index} className="card h-28 animate-pulse bg-surface-2/50" />
          ))}
        </div>
        <div className="card h-64 animate-pulse bg-surface-2/50" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-5 p-14 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2 text-2xl">🧰</span>
        <div>
          <p className="display text-xl text-white">سبد خرید خالی است</p>
          <p className="mt-2 text-sm text-zinc-500">
            از خودروی خود، یک گروه محصول یا با جست‌وجوی کد قطعه شروع کنید.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/garage" className="btn-primary">
            🚗 قطعه‌ی خودروی خود را پیدا کنید
          </Link>
          <Link href="/catalog" className="btn-dark">
            مرور کاتالوگ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
      <div>
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.partId}
              className={`card flex flex-col gap-4 p-4 sm:flex-row ${pending ? "opacity-70" : ""}`}
            >
              <Link
                href={`/parts/${item.slug}`}
                className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-surface-2 sm:h-28 sm:w-28"
              >
                <Image src={item.imageUrl} alt={item.name} fill sizes="160px" className="object-cover" />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="kicker">
                      <span dir="ltr">{item.brandName}</span> · کد <span dir="ltr">{item.sku}</span>
                    </p>
                    <Link
                      href={`/parts/${item.slug}`}
                      className="text-base font-semibold text-white hover:text-accent-soft"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-zinc-500">{item.categoryName}</p>
                  </div>
                  <div className="text-end">
                    <p className="mono text-lg font-bold text-white">{formatMoney(item.lineTotalCents)}</p>
                    <p className="kicker">{formatMoney(item.priceCents)} برای هر عدد</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center rounded-xl bg-surface-2 ring-1 ring-white/10">
                    <button
                      type="button"
                      aria-label="کاهش تعداد"
                      onClick={() => setQuantity(item.partId, item.quantity - 1)}
                      className="h-10 w-10 text-zinc-300 transition hover:text-white"
                    >
                      −
                    </button>
                    <span className="mono w-8 text-center text-sm font-bold text-white">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="افزایش تعداد"
                      onClick={() => setQuantity(item.partId, item.quantity + 1)}
                      className="h-10 w-10 text-zinc-300 transition hover:text-white"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`mono text-[10px] font-semibold ${
                        item.stock <= 12 ? "text-amber-glow" : "text-mint"
                      }`}
                    >
                      {stockLabel(item.stock)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.partId)}
                      className="text-xs text-zinc-500 underline-offset-4 transition hover:text-accent hover:underline"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <Link href="/catalog" className="btn-dark">
            ← ادامه‌ی خرید
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-zinc-500 underline-offset-4 transition hover:text-accent hover:underline"
          >
            خالی کردن سبد
          </button>
        </div>
      </div>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="card p-6">
          <h2 className="display text-lg text-white">خلاصه‌ی سفارش</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-zinc-400">
                جمع ردیف‌ها ({formatNumber(items.reduce((total, item) => total + item.quantity, 0))} عدد)
              </dt>
              <dd className="mono font-bold text-white">{formatMoney(subtotalCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">ارسال پیشتاز</dt>
              <dd className="mono font-bold text-white">
                {shippingCents === 0 ? <span className="text-mint">رایگان</span> : formatMoney(shippingCents)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">{TAX_LABEL}</dt>
              <dd className="mono font-bold text-white">{formatMoney(tax)}</dd>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="flex items-baseline justify-between">
                <dt className="display text-sm text-white">مبلغ نهایی</dt>
                <dd className="mono text-2xl font-bold text-white">
                  {formatMoney(subtotalCents + shippingCents + tax)}
                </dd>
              </div>
            </div>
          </dl>

          <Link href="/checkout" className="btn-primary btn-wide mt-6 py-4">
            ادامه به پرداخت
          </Link>

          <p className="mt-4 text-[11px] leading-loose text-zinc-500">
            مشتریان تعاونی برای دیدن قیمت‌ها نیازی به ورود ندارند. شرایط نتی-۳۰ پس از تأیید حساب
            اعمال می‌شود و قیمت پله‌ای در ایمیل تأیید نمایش داده می‌شود.
          </p>
        </div>

        <div className="card mt-4 space-y-3 p-6 text-xs leading-loose text-zinc-400">
          {[
            "همه‌ی قطعات از نزدیک‌ترین شعبه در میان ۳۸ شعبه ارسال می‌شود",
            "مرجوعی ۳۶۵ روزه برای قطعات نصب‌نشده",
            "پرداخت امن · دارای گواهی PCI-DSS سطح ۱",
          ].map((line) => (
            <p key={line} className="flex items-start gap-2">
              <span className="text-mint">✓</span>
              {line}
            </p>
          ))}
        </div>
      </aside>
    </div>
  );
}
