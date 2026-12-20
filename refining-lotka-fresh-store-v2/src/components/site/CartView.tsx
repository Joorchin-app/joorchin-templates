import { configured } from "@/lib/joorchin";
import { sendMessage } from "@/lib/entities";
import { photo } from "@/lib/images";

import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, Loader2, Minus, Phone, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";
import { faThousands, priceLabel } from "@/lib/format";

export default function CartView({ currency, freeShippingFrom, phoneHref }: {
  currency: string;
  freeShippingFrom: number;
  phoneHref: string;
}) {
  const { items, total, setQty, remove, clear, count } = useCart();
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const remaining = Math.max(0, freeShippingFrom - total);
  const progress = freeShippingFrom > 0 ? Math.min(100, (total / freeShippingFrom) * 100) : 100;

  const submitDraft = async () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      setState("error");
      setError("شمارهٔ تماس معتبر وارد کنید");
      return;
    }
    setState("sending");
    setError("");
    const lines = items
      .map((i) => `${i.name} × ${i.qty} (${faThousands(i.price * i.qty)} ${currency})`)
      .join("\n");
    try {
      await sendMessage({
          name: `پیش‌نویس سفارش — ${phone}`,
          phone,
          message: `پیش‌نویس سفارش از سایت:\n${lines}\n\nجمع کل: ${faThousands(total)} ${currency}`,
        });
      setState("done");
      clear();
    } catch (err) {
      console.error("Cart draft submission failed", err);
      setState("error");
      setError("ارسال سفارش انجام نشد؛ کمی بعد دوباره تلاش کنید یا تلفنی سفارش دهید");
    }
  };

  if (state === "done") {
    return (
      <div className="border-2 border-pine bg-kraft p-10 text-center">
        <ShoppingBasket size={40} className="mx-auto text-pine" strokeWidth={1.3} />
        <p className="mt-4 font-display text-2xl text-pine">پیش‌نویس سفارش ثبت شد</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink-soft">
          پیشخوان‌دار با شما تماس می‌گیرد، موجودی را کنار می‌گذارد و زمان تحویل را
          هماهنگ می‌کند.
        </p>
        <Link to="/products" className="btn-outline mt-6">
          بازگشت به پیشخوان
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="border border-dashed border-kraft-line bg-kraft/50 px-6 py-16 text-center">
        <ShoppingBasket size={46} className="mx-auto text-sage" strokeWidth={1.2} />
        <p className="mt-4 font-display text-2xl text-pine">سبد خرید خالی است</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink-soft">
          چیزی از پیشخوان انتخاب نکرده‌اید. بار امروز را ببینید تا اتمام نشده.
        </p>
        <Link to="/products" className="btn-solid mt-6">
          مشاهدهٔ محصولات
          <ArrowLeft size={17} />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <section className="lg:col-span-7">
        <div className="flex items-center justify-between border-b-2 border-pine pb-3">
          <h2 className="font-display text-lg text-pine">اقلام سبد ({faThousands(count)})</h2>
          <button
            type="button"
            onClick={clear}
            className="inline-flex min-h-11 items-center px-2 text-sm text-ink-faint hover:text-danger"
          >
            خالی کردن سبد
          </button>
        </div>

        <ul className="mt-4 grid gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex gap-4 border border-kraft-line bg-paper p-4"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-kraft-deep">
                <img src={photo(item.image)} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <Link
                    to={`/products/${item.id}`}
                    className="font-display text-[1.02rem] text-pine hover:text-persimmon-deep"
                  >
                    {item.name}
                  </Link>
                  <span className="num font-black text-persimmon-deep">
                    {faThousands(item.price * item.qty)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-faint">
                  {priceLabel(item.price, currency)} / {item.unit}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center border border-pine">
                    <button
                      type="button"
                      aria-label="کم کردن"
                      onClick={() => setQty(item.id, item.qty - 1)}
                      className="grid h-11 w-11 place-items-center text-pine hover:bg-pine hover:text-kraft"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-9 text-center text-sm font-bold tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label="زیاد کردن"
                      onClick={() => setQty(item.id, item.qty + 1)}
                      className="grid h-11 w-11 place-items-center text-pine hover:bg-pine hover:text-kraft"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label={`حذف ${item.name}`}
                    onClick={() => remove(item.id)}
                    className="grid h-11 w-11 place-items-center text-ink-faint hover:bg-danger hover:text-white"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside className="lg:col-span-5">
        <div className="border-2 border-pine bg-kraft p-6 lg:sticky lg:top-32">
          <h2 className="font-display text-lg text-pine">جمع سفارش</h2>

          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden bg-kraft-deep">
              <div
                className="h-full bg-persimmon transition-[width] duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-[0.8rem] leading-6 text-ink-soft">
              {remaining > 0 ? (
                <>
                  تا ارسال رایگان{" "}
                  <span className="num font-bold text-persimmon-deep">
                    {faThousands(remaining)}
                  </span>{" "}
                  {currency} مانده
                </>
              ) : (
                "اجازهٔ ارسال رایگان دارید ✓"
              )}
            </p>
          </div>

          <dl className="mt-5 grid gap-2.5 border-t border-kraft-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">جمع کالاها</dt>
              <dd className="num font-bold text-pine">{faThousands(total)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">ارسال</dt>
              <dd className="font-bold text-pine">
                {remaining > 0 ? "محاسبه در تماس" : "رایگان"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-kraft-line pt-3">
              <dt className="font-display text-base text-pine">مبلغ قابل پرداخت</dt>
              <dd className="font-display text-xl text-persimmon-deep tabular-nums">
                {priceLabel(total, currency)}
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            <label className="eyebrow block text-ink-faint" htmlFor="order-phone">
              شمارهٔ تماس *
            </label>
            <input
              id="order-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              dir="ltr"
              inputMode="tel"
              aria-invalid={state === "error" || undefined}
              aria-describedby={state === "error" ? "order-phone-error" : undefined}
              placeholder="09…"
              className="field mt-2"
            />
          </div>

          {state === "error" && (
            <p id="order-phone-error" role="alert" className="mt-3 border-r-4 border-danger bg-danger/10 px-3 py-2 text-sm text-danger">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={submitDraft}
            disabled={!configured || state === "sending"}
            className="btn-solid mt-4 w-full"
          >
            {!configured ? "ثبت سفارش در پیش‌نمایش غیرفعال است" : state === "sending" ? (
              <>
                <Loader2 size={17} className="animate-spin" /> در حال ارسال…
              </>
            ) : (
              "ثبت پیش‌نویس سفارش"
            )}
          </button>

          <a
            href={`tel:${phoneHref}`}
            className="btn-outline mt-3 w-full"
          >
            <Phone size={16} /> سفارش تلفنی
          </a>

          <p className="mt-4 text-[0.76rem] leading-6 text-ink-faint">
            پرداخت آنلاین فعال نیست؛ سفارش پس از تأیید موجودی به‌صورت تلفنی یا
            درِ مغازه تسویه می‌شود.
          </p>
        </div>
      </aside>
    </div>
  );
}
