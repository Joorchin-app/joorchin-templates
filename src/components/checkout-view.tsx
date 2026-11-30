"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import {
  EXPRESS_SHIPPING_CENTS,
  FREE_SHIPPING_THRESHOLD_CENTS,
  GROUND_SHIPPING_CENTS,
  SHIPPING_HINTS,
  SHIPPING_LABELS,
  TAX_LABEL,
  shippingCentsFor,
  taxCentsFor,
  type ShippingMethod,
} from "@/lib/pricing";
import { formatMoney } from "@/lib/format";

type FieldDef = {
  name: string;
  label: string;
  autoComplete: string;
  type?: string;
  required: boolean;
  hint?: string;
};

const FIELDS: FieldDef[] = [
  { name: "customerName", label: "نام و نام خانوادگی", autoComplete: "name", required: true },
  { name: "email", label: "نشانی ایمیل", autoComplete: "email", type: "email", required: true },
  { name: "phone", label: "شماره تماس (برای تحویل)", autoComplete: "tel", required: false },
  {
    name: "company",
    label: "نام تعمیرگاه یا شرکت (اختیاری)",
    autoComplete: "organization",
    required: false,
  },
  { name: "address1", label: "نشانی پستی", autoComplete: "address-line1", required: true },
  { name: "city", label: "شهر", autoComplete: "address-level2", required: true },
  { name: "region", label: "استان", autoComplete: "address-level1", required: false },
  { name: "postalCode", label: "کد پستی", autoComplete: "postal-code", required: true },
];

export default function CheckoutView() {
  const { items, subtotalCents, clearCart, ready } = useCart();
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({
    country: "ایران",
    vehicle: "",
  });
  const [method, setMethod] = useState<ShippingMethod>("ground");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [topError, setTopError] = useState("");

  const shipping = shippingCentsFor(method, subtotalCents);
  const tax = taxCentsFor(subtotalCents);
  const total = subtotalCents + shipping + tax;

  function update(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setTopError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, shippingMethod: method }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        orderNumber?: string;
        error?: string;
        errors?: Record<string, string>;
      };
      if (data.ok && data.orderNumber) {
        await clearCart();
        router.push(`/orders/${data.orderNumber}`);
        return;
      }
      setErrors(data.errors ?? {});
      setTopError(data.error ?? "لطفاً فیلدهای مشخص‌شده را بررسی کنید.");
    } catch {
      setTopError("خطای شبکه — لطفاً دوباره تلاش کنید.");
    } finally {
      setSubmitting(false);
    }
  }

  if (ready && items.length === 0) {
    return (
      <div className="card flex flex-col items-center gap-5 p-14 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2 text-2xl">📦</span>
        <div>
          <p className="display text-xl text-white">چیزی برای پرداخت نیست</p>
          <p className="mt-2 text-sm text-zinc-500">اول چند قطعه به سبد اضافه کنید.</p>
        </div>
        <Link href="/catalog" className="btn-primary">
          مرور کاتالوگ
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div className="space-y-6">
        <section className="card p-6">
          <div className="flex items-center gap-3">
            <span className="mono flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
              ۱
            </span>
            <h2 className="display text-lg text-white">اطلاعات تحویل</h2>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {FIELDS.map((field) => (
              <div key={field.name} className={field.name === "address1" ? "sm:col-span-2" : ""}>
                <label className="label" htmlFor={`field-${field.name}`}>
                  {field.label}
                  {field.required ? <span className="text-accent"> *</span> : null}
                </label>
                <input
                  id={`field-${field.name}`}
                  type={field.type ?? "text"}
                  autoComplete={field.autoComplete}
                  required={field.required}
                  value={values[field.name] ?? ""}
                  onChange={(event) => update(field.name, event.target.value)}
                  className="field"
                />
                {errors[field.name] ? (
                  <p className="mt-1 text-[11px] text-accent">{errors[field.name]}</p>
                ) : null}
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className="label" htmlFor="field-country">
                کشور
              </label>
              <select
                id="field-country"
                value={values.country}
                onChange={(event) => update("country", event.target.value)}
                className="field"
              >
                {["ایران", "امارات متحده عربی", "عراق", "ترکیه", "آلمان", "سوئد", "استرالیا"].map(
                  (country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ),
                )}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="field-vehicle">
                خودروی مورد نظر (به برداشت انبار کمک می‌کند)
              </label>
              <input
                id="field-vehicle"
                placeholder="مثلاً بی‌ام‌و ۳۳۰i مدل ۲۰۱۹"
                value={values.vehicle ?? ""}
                onChange={(event) => update("vehicle", event.target.value)}
                className="field"
              />
            </div>
          </div>
        </section>

        <section className="card p-6">
          <div className="flex items-center gap-3">
            <span className="mono flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
              ۲
            </span>
            <h2 className="display text-lg text-white">روش ارسال</h2>
          </div>
          <div className="mt-5 space-y-3">
            {(Object.keys(SHIPPING_LABELS) as ShippingMethod[]).map((option) => {
              const cost = shippingCentsFor(option, subtotalCents);
              return (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-3 ring-1 transition ${
                    method === option
                      ? "bg-surface-2 ring-accent/60"
                      : "bg-surface-2/40 ring-white/10 hover:ring-white/20"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      value={option}
                      checked={method === option}
                      onChange={() => setMethod(option)}
                      className="h-4 w-4 accent-[#ff3d2e]"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {SHIPPING_LABELS[option]}
                      </span>
                      <span className="block text-xs text-zinc-500">{SHIPPING_HINTS[option]}</span>
                    </span>
                  </span>
                  <span className="mono shrink-0 text-sm font-bold text-white">
                    {cost === 0 ? <span className="text-mint">رایگان</span> : formatMoney(cost)}
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        <section className="card p-6">
          <div className="flex items-center gap-3">
            <span className="mono flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-xs font-bold text-white">
              ۳
            </span>
            <h2 className="display text-lg text-white">پرداخت</h2>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label" htmlFor="card-number">
                شماره کارت
              </label>
              <input
                id="card-number"
                inputMode="numeric"
                placeholder="6104 3378 1234 5678"
                defaultValue="6104 3378 1234 5678"
                className="field code"
              />
            </div>
            <div>
              <label className="label" htmlFor="card-exp">
                تاریخ انقضا
              </label>
              <input id="card-exp" placeholder="۰۸ / ۲۸" defaultValue="۰۸ / ۲۸" className="field" />
            </div>
            <div>
              <label className="label" htmlFor="card-cvc">
                رمز دوم (CVV2)
              </label>
              <input id="card-cvc" placeholder="۱۲۳" defaultValue="۱۲۳" className="field" />
            </div>
          </div>
          <p className="mt-4 text-[11px] leading-loose text-zinc-500">
            این فروشگاه نمونه است و اطلاعات کارت را ارسال یا ذخیره نمی‌کند. سفارش در پایگاه‌داده
            نوشته می‌شود تا بتوانید پیگیری کنید.
          </p>
        </section>
      </div>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="card p-6">
          <h2 className="display text-lg text-white">{items.length} ردیف</h2>
          <ul className="mt-5 space-y-3">
            {items.map((item) => (
              <li key={item.partId} className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                  <Image src={item.imageUrl} alt={item.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                  <p className="kicker">
                    {item.quantity} × {formatMoney(item.priceCents)}
                  </p>
                </div>
                <span className="mono shrink-0 text-sm font-bold text-white">
                  {formatMoney(item.lineTotalCents)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-zinc-400">جمع ردیف‌ها</dt>
              <dd className="mono font-bold text-white">{formatMoney(subtotalCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">هزینه‌ی ارسال</dt>
              <dd className="mono font-bold text-white">
                {shipping === 0 ? <span className="text-mint">رایگان</span> : formatMoney(shipping)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">{TAX_LABEL}</dt>
              <dd className="mono font-bold text-white">{formatMoney(tax)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
              <dt className="display text-sm text-white">مبلغ نهایی</dt>
              <dd className="mono text-2xl font-bold text-white">{formatMoney(total)}</dd>
            </div>
          </dl>

          {topError ? (
            <p className="mt-4 rounded-xl bg-accent/10 px-4 py-3 text-xs leading-loose text-accent">
              {topError}
            </p>
          ) : null}

          <button type="submit" disabled={submitting} className="btn-primary btn-wide mt-6 py-4">
            {submitting ? "در حال ثبت سفارش…" : `ثبت سفارش · ${formatMoney(total)}`}
          </button>
          <p className="mt-3 text-center text-[11px] leading-loose text-zinc-500">
            با ثبت سفارش، شرایط فروش و سیاست مرجوعی ۳۶۵ روزه را می‌پذیرید.
          </p>
          {method === "express" ? (
            <p className="mono mt-4 rounded-xl bg-amber-glow/10 px-4 py-3 text-[11px] leading-loose text-amber-glow">
              هزینه‌ی اکسپرس {formatMoney(EXPRESS_SHIPPING_CENTS)} اضافه شد · ارسال پیشتاز{" "}
              {subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS
                ? "رایگان"
                : formatMoney(GROUND_SHIPPING_CENTS)}
            </p>
          ) : null}
        </div>
      </aside>
    </form>
  );
}
