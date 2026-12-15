"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { api } from "@/lib/client";
import { faInt, faNum, toman } from "@/lib/format";
import { useSettings } from "@/lib/useSettings";

type Stage = "cart" | "checkout" | "sending" | "done" | "error";

export function CartDrawer() {
  const { lines, open, setOpen, total, setQty, remove, clear, count } = useCart();
  const { general } = useSettings();
  const [stage, setStage] = useState<Stage>("cart");
  const [form, setForm] = useState({ customer: "", phone: "", address: "", note: "" });
  const [error, setError] = useState("");
  const [orderCode, setOrderCode] = useState("");

  useEffect(() => {
    if (open) setStage("cart");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const submit = async () => {
    setError("");
    setStage("sending");
    try {
      const res = await api<{ order: { code: string; total: number } }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          items: lines.map((l) => ({
            slug: l.slug,
            name: l.name,
            qty: l.qty,
            price: l.price,
            variant: l.variant,
          })),
        }),
      });
      setOrderCode(res.order.code);
      clear();
      setStage("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "سفارش ثبت نشد.");
      setStage("error");
    }
  };

  const deliveryFee =
    general.freeDeliveryOver && total >= general.freeDeliveryOver
      ? 0
      : (general.deliveryFee ?? 0);

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-ink/45 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label="سبد خرید"
        aria-hidden={!open}
        className={`fixed inset-y-0 left-0 z-50 flex w-full max-w-[26rem] flex-col bg-paper shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-heading text-lg font-bold">
            سبد خرید {count > 0 ? <span className="num text-crest">({faNum(count)})</span> : null}
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition hover:border-deep"
            aria-label="بستن سبد"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {stage === "done" ? (
            <div className="mt-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-deep text-ice">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 13l4.5 4.5L19 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold">سفارش ثبت شد</h3>
              <p className="mt-2 text-sm text-ink-soft">
                کد پیگیری شما <span className="num font-bold text-deep">{orderCode}</span> است.
                تا چند دقیقهٔ دیگر برای هماهنگی تماس می‌گیریم.
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full bg-deep px-6 py-2.5 text-sm font-bold text-ice transition hover:bg-ink"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : lines.length === 0 ? (
            <div className="mt-14 text-center">
              <p className="font-heading text-lg font-bold">سبد خالی است</p>
              <p className="mt-2 text-sm text-ink-soft">
                از روی یخِ امروز چیزی انتخاب کنید تا همین امشب برسد.
              </p>
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                className="mt-6 inline-block rounded-full bg-deep px-6 py-2.5 text-sm font-bold text-ice transition hover:bg-ink"
              >
                دیدن محصولات
              </Link>
            </div>
          ) : stage === "cart" ? (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={`${line.slug}-${line.variant}`}
                  className="flex gap-3 border-b border-line/70 pb-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={line.image}
                    alt=""
                    className="h-20 w-16 shrink-0 rounded-lg object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-bold">{line.name}</p>
                    {line.variant ? (
                      <p className="text-xs text-ink-soft">{line.variant}</p>
                    ) : null}
                    <p className="num mt-1 text-sm text-deep">{toman(line.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex items-center rounded-full border border-line">
                        <button
                          type="button"
                          onClick={() => setQty(line.slug, line.variant, line.qty - 1)}
                          className="px-2.5 py-1 text-ink-soft transition hover:text-deep"
                          aria-label="کاهش"
                        >
                          −
                        </button>
                        <span className="num w-7 text-center text-sm">{faNum(line.qty)}</span>
                        <button
                          type="button"
                          onClick={() => setQty(line.slug, line.variant, line.qty + 1)}
                          className="px-2.5 py-1 text-ink-soft transition hover:text-deep"
                          aria-label="افزایش"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.slug, line.variant)}
                        className="text-xs text-clay transition hover:underline"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-3">
              {stage === "error" && error ? (
                <p role="alert" className="rounded-lg bg-clay/10 px-3 py-2 text-sm text-clay">
                  {error}
                </p>
              ) : null}
              {[
                { key: "customer", label: "نام و نام خانوادگی", ph: "مثلاً مریم رستمی" },
                { key: "phone", label: "شمارهٔ تماس", ph: "۰۹۱۲…" },
                { key: "address", label: "نشانی تحویل", ph: "شهر، خیابان، پلاک" },
              ].map((f) => (
                <label key={f.key} className="block">
                  <span className="mb-1 block text-xs font-bold text-ink-soft">{f.label}</span>
                  <input
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.ph}
                    required={f.key !== "address"}
                    className="w-full rounded-lg border border-line bg-ice/60 px-3 py-2.5 text-sm outline-none transition focus:border-deep"
                  />
                </label>
              ))}
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-ink-soft">
                  یادداشت (اختیاری)
                </span>
                <textarea
                  rows={3}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="نوع برش، ماریناد، ساعت تحویل…"
                  className="w-full rounded-lg border border-line bg-ice/60 px-3 py-2.5 text-sm outline-none transition focus:border-deep"
                />
              </label>
            </div>
          )}
        </div>

        {lines.length > 0 && stage !== "done" ? (
          <div className="border-t border-line px-5 py-4">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-soft">جمع کالاها</dt>
                <dd className="num">{toman(total)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">ارسال</dt>
                <dd className="num">{deliveryFee === 0 ? "رایگان" : toman(deliveryFee)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 font-heading text-base font-bold">
                <dt>مبلغ قابل پرداخت</dt>
                <dd className="num text-deep">{toman(total + deliveryFee)}</dd>
              </div>
            </dl>
            {stage === "cart" ? (
              <button
                type="button"
                onClick={() => setStage("checkout")}
                className="mt-4 w-full rounded-full bg-deep py-3 text-sm font-bold text-ice transition hover:bg-ink"
              >
                ادامهٔ ثبت سفارش
              </button>
            ) : (
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setStage("cart")}
                  className="rounded-full border border-line px-4 py-3 text-sm transition hover:border-deep"
                >
                  بازگشت
                </button>
                <button
                  type="button"
                  onClick={submit}
                  disabled={stage === "sending"}
                  className="flex-1 rounded-full bg-deep py-3 text-sm font-bold text-ice transition hover:bg-ink disabled:opacity-60"
                >
                  {stage === "sending" ? "در حال ثبت…" : `ثبت سفارش · ${faInt(total + deliveryFee)}`}
                </button>
              </div>
            )}
            <p className="mt-2 text-center text-[0.7rem] text-ink-soft">
              پرداخت در محل یا آنلاین — تأیید نهایی پس از تماس پشتیبانی
            </p>
          </div>
        ) : null}
      </aside>
    </>
  );
}
