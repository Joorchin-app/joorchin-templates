"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  CreditCard,
  Loader2,
  MapPin,
  ShoppingBasket,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";
import PageHero from "@/components/PageHero";
import { fa, faNum, img, toman } from "@/lib/format";

const SHIPPING_FEE = 89000;
const FREE_SHIPPING_FROM = 2000000;

export default function CheckoutPage() {
  const { lines, subtotal, setQty, remove, clear } = useCart();
  const router = useRouter();
  const [gateway, setGateway] = useState<"live" | "local">("local");
  const [delivery, setDelivery] = useState<"courier" | "pickup">("courier");
  const [payment, setPayment] = useState<"online" | "cod">("online");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "لاهیجان",
    note: "",
  });

  useEffect(() => {
    fetch("/api/joorchin/status")
      .then((r) => r.json())
      .then((d) => setGateway(d?.mode === "live" ? "live" : "local"))
      .catch(() => undefined);
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.user)
          setForm((f) => ({
            ...f,
            fullName: f.fullName || d.user.fullName || "",
            phone: f.phone || d.user.phone || "",
          }));
      })
      .catch(() => undefined);
  }, []);

  const discount = useMemo(() => {
    if (subtotal >= 5000000) return Math.round(subtotal * 0.12);
    if (subtotal >= 2500000) return Math.round(subtotal * 0.07);
    return 0;
  }, [subtotal]);

  const shipping = delivery === "pickup" || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount + shipping);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: lines.map((l) => ({
            slug: l.slug,
            variant: l.variant,
            qty: l.qty,
            unitPrice: l.unitPrice,
          })),
          customer: form,
          deliveryMethod: delivery,
          paymentMethod: payment,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "ثبت سفارش ناموفق بود");
      clear();
      router.push(String(data.paymentUrl || "/checkout/success"));
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-20 text-center">
        <ShoppingBasket size={44} className="mx-auto text-sage" />
        <h1 className="mt-4 text-4xl text-pine">سبد خرید خالی است</h1>
        <p className="mt-3 text-sm text-ink/65">
          اول چیزی از پیشخوان بردارید، بعد اینجا تسویه کنید.
        </p>
        <Link href="/products" className="btn btn-fire mt-6">
          رفتن به پیشخوان
          <ArrowLeft size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10">
      <PageHero
        tone="pine"
        eyebrow="گام آخر"
        title={
          <>
            تسویهٔ <span className="outline-fire">سفارش</span>
          </>
        }
        lead={`جمع کالاها ${new Intl.NumberFormat("fa-IR").format(subtotal)} تومان — ارسال در لاهیجان تا ۴ ساعت، پرداخت آنلاین یا در محل.`}
      />

      <div className="h-8" />

      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          {/* اطلاعات */}
          <section className="card-counter p-5">
            <h2 className="mb-4 flex items-center gap-2 text-2xl text-pine">
              <MapPin size={18} /> گیرنده و نشانی
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="نام و نام خانوادگی"
                value={form.fullName}
                onChange={(v) => setForm({ ...form, fullName: v })}
              />
              <Input
                label="شمارهٔ موبایل"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v.replace(/[^\d]/g, "") })}
                inputMode="numeric"
              />
            </div>

            <div className="mt-4">
              <Choice
                name="delivery"
                value={delivery}
                onChange={(v) => setDelivery(v as "courier" | "pickup")}
                options={[
                  {
                    v: "courier",
                    icon: Truck,
                    t: "پیک اختصاصی لوتکا",
                    d: "ارسال در لاهیجان تا ۴ ساعت",
                  },
                  {
                    v: "pickup",
                    icon: ShoppingBasket,
                    t: "تحویل حضوری در فروشگاه",
                    d: "طاهرخانی، پلاک ۱۴ — رایگان",
                  },
                ]}
              />
            </div>

            {delivery === "courier" && (
              <label className="mt-4 block">
                <span className="mb-1.5 block text-[0.78rem] font-bold text-ink/70">
                  نشانی کامل
                </span>
                <textarea
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="خیابان، کوچه، پلاک، واحد، نزدیک‌ترین نقطهٔ شاخص"
                  className="w-full border border-pine/40 bg-[#fbf7ee] px-3 py-2.5 text-sm leading-7 outline-none focus:border-pine"
                />
              </label>
            )}

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Input
                label="شهر / بخش"
                value={form.city}
                onChange={(v) => setForm({ ...form, city: v })}
              />
              <Input
                label="یادداشت سفارش (اختیاری)"
                value={form.note}
                onChange={(v) => setForm({ ...form, note: v })}
                placeholder="مثلاً بدون سر برای مرغ"
              />
            </div>
          </section>

          {/* پرداخت */}
          <section className="card-counter p-5">
            <h2 className="mb-4 flex items-center gap-2 text-2xl text-pine">
              <CreditCard size={18} /> روش پرداخت
            </h2>
            <Choice
              name="payment"
              value={payment}
              onChange={(v) => setPayment(v as "online" | "cod")}
              options={[
                {
                  v: "online",
                  icon: CreditCard,
                  t: gateway === "live" ? "پرداخت آنلاین — درگاه جورچین" : "پرداخت آنلاین — درگاه نمایشی",
                  d:
                    gateway === "live"
                      ? "بازگشت خودکار به صفحهٔ سفارش پس از پرداخت"
                      : "در حالت نمایش، پرداخت به‌صورت شبیه‌سازی‌شده انجام می‌شود",
                },
                {
                  v: "cod",
                  icon: Banknote,
                  t: "پرداخت در محل",
                  d: "نقد یا کارتخوان هنگام تحویل",
                },
              ]}
            />
            <p className="mt-4 border-r-2 border-sea bg-sea/10 px-3 py-2 text-[0.78rem] leading-6 text-sea">
              پرداخت امن با زیرساخت جورچین؛ اطلاعات کارت شما در اختیار لوتکا قرار
              نمی‌گیرد.
            </p>
          </section>
        </div>

        {/* خلاصه */}
        <aside className="lg:sticky lg:top-32 lg:h-fit">
          <div className="paper-grain border-2 border-pine bg-kraft-2 p-5">
            <h2 className="text-2xl text-pine">خلاصهٔ سفارش</h2>
            <ul className="mt-4 space-y-3">
              {lines.map((l) => (
                <li key={l.key} className="flex gap-3 border-b border-dashed border-pine/25 pb-3">
                  <img
                    src={img(l.image)}
                    alt={l.nameFa}
                    className="h-14 w-14 shrink-0 border border-pine/30 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.86rem] font-bold text-pine">{l.nameFa}</p>
                    <p className="text-[0.74rem] text-ink/60">
                      {l.variant} × {faNum(l.qty)}
                    </p>
                    <div className="mt-1 flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setQty(l.key, l.qty - 1)}
                        className="border border-pine/40 px-2 text-xs hover:bg-pine hover:text-kraft"
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() => setQty(l.key, l.qty + 1)}
                        className="border border-pine/40 px-2 text-xs hover:bg-pine hover:text-kraft"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(l.key)}
                        className="border border-pine/40 px-2 text-xs text-persimmon-600 hover:bg-persimmon hover:text-white"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                  <span className="text-[0.84rem] font-bold tabular-nums">
                    {faNum(l.unitPrice * l.qty)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 text-sm">
              <Row k="جمع کالاها" v={toman(subtotal)} />
              {discount > 0 && (
                <Row k="تخفیف پلکانی" v={`− ${toman(discount)}`} accent />
              )}
              <Row k="ارسال" v={shipping === 0 ? "رایگان" : toman(shipping)} />
              <div className="hairline my-2" />
              <div className="flex items-baseline justify-between">
                <dt className="font-black">مبلغ قابل پرداخت</dt>
                <dd className="font-display text-2xl text-persimmon-600 tabular-nums">
                  {faNum(total)}
                  <span className="text-[0.7rem]"> تومان</span>
                </dd>
              </div>
            </dl>

            {error && (
              <p className="mt-3 border-r-2 border-persimmon bg-persimmon/10 px-3 py-2 text-[0.8rem] text-persimmon-600">
                {error}
              </p>
            )}

            <button type="submit" disabled={busy} className="btn btn-fire mt-4 w-full">
              {busy ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> در حال ثبت…
                </>
              ) : payment === "online" ? (
                <>
                  پرداخت {faNum(total)} تومان
                  <ArrowLeft size={16} />
                </>
              ) : (
                <>
                  ثبت سفارش
                  <ArrowLeft size={16} />
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[0.72rem] leading-6 text-ink/55">
              با ثبت سفارش، قوانین بازگشت کالا و زنجیرهٔ سرد را می‌پذیرید.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-ink/70">{k}</dt>
      <dd className={`font-bold tabular-nums ${accent ? "text-pine" : ""}`}>{v}</dd>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  inputMode?: "numeric" | "text";
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.78rem] font-bold text-ink/70">{label}</span>
      <input
        required
        value={value}
        inputMode={inputMode}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-pine/40 bg-[#fbf7ee] px-3 py-2.5 text-sm outline-none focus:border-pine"
      />
    </label>
  );
}

function Choice({
  name,
  value,
  onChange,
  options,
}: {
  name: string;
  value: string;
  onChange: (v: string) => void;
  options: { v: string; icon: any; t: string; d: string }[];
}) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {options.map((o) => (
        <label
          key={o.v}
          className={`flex cursor-pointer gap-3 border p-3 transition-colors ${
            value === o.v
              ? "border-pine bg-pine/5 shadow-[3px_3px_0_rgba(15,59,51,.15)]"
              : "border-pine/30 bg-[#fbf7ee] hover:border-pine/60"
          }`}
        >
          <input
            type="radio"
            name={name}
            checked={value === o.v}
            onChange={() => onChange(o.v)}
            className="mt-1 accent-[#0f3b33]"
          />
          <span>
            <span className="flex items-center gap-1.5 text-[0.86rem] font-bold text-pine">
              <o.icon size={15} />
              {o.t}
            </span>
            <span className="mt-0.5 block text-[0.74rem] text-ink/60">{o.d}</span>
          </span>
        </label>
      ))}
    </div>
  );
}
