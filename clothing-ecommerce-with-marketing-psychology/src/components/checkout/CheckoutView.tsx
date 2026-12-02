"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Lock, Check, ShieldCheck } from "lucide-react";
import { money, cn } from "@/lib/format";
import {
  discountFor,
  freeShippingProgress,
  installments,
  shippingFor,
  EXPRESS_SHIPPING,
} from "@/lib/commerce";

type Line = {
  slug: string;
  name: string;
  size: string;
  price: number;
  qty: number;
  image: string;
};

const SHIPPING = [
  {
    id: "express",
    title: "Express — next business day",
    detail: "Ordered before 2pm, tracked door-to-door",
    price: EXPRESS_SHIPPING,
  },
  {
    id: "standard",
    title: "Standard — 3 to 5 business days",
    detail: "Carbon neutral, signature on delivery",
    price: 800,
  },
  {
    id: "pickup",
    title: "Collect in Brooklyn — free",
    detail: "Ready in 2 hours, 210 Wythe Avenue",
    price: 0,
  },
];

export default function CheckoutView({ lines, subtotal }: { lines: Line[]; subtotal: number }) {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    name: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    postcode: "",
    country: "United States",
    card: "",
    exp: "",
    cvc: "",
  });
  const [method, setMethod] = useState("standard");
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<{ code: string; amount: number; note: string } | null>(null);
  const [codeMsg, setCodeMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const discounted = Math.max(0, subtotal - (applied?.amount ?? 0));
  const shipping =
    method === "pickup" ? 0 : shippingFor(discounted, method as "standard" | "express");
  const total = discounted + shipping;
  const plan = installments(total);
  const progress = freeShippingProgress(discounted);

  const applyCode = () => {
    const res = discountFor(code, discounted);
    if (!res.ok) {
      setApplied(null);
      setCodeMsg({ ok: false, text: res.reason });
      return;
    }
    setApplied({ code: res.code, amount: res.amount, note: res.note });
    setCodeMsg({ ok: true, text: `${res.note} — you save ${money(res.amount)}` });
  };

  const cardDigits = form.card.replace(/\D/g, "");
  const cardValid = cardDigits.length >= 15 && form.exp.length >= 4 && form.cvc.length >= 3;

  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!cardValid) {
      setError("Check the card details — number, expiry and CVC.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, shipping: method, discountCode: applied?.code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      router.push(`/order/${data.orderId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  };

  const steps = useMemo(
    () => [
      ["01", "Contact"],
      ["02", "Delivery"],
      ["03", "Payment"],
    ],
    [],
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
      <form onSubmit={pay} className="space-y-10">
        <ol className="flex gap-6 border-b border-ink pb-3">
          {steps.map(([n, label]) => (
            <li key={n} className="flex items-baseline gap-2">
              <span className="num label text-vermilion">{n}</span>
              <span className="label-lg">{label}</span>
            </li>
          ))}
        </ol>

        {/* contact */}
        <section>
          <h2 className="label-lg mb-4">Contact</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="label text-muted">Email — for the receipt</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={set("email")}
                placeholder="you@example.com"
                className="field mt-1"
              />
            </label>
            <label>
              <span className="label text-muted">Full name</span>
              <input required value={form.name} onChange={set("name")} placeholder="Alex Mercer" className="field mt-1" />
            </label>
            <label>
              <span className="label text-muted">Phone (courier)</span>
              <input value={form.phone} onChange={set("phone")} placeholder="+1 555 0100" className="field mt-1" />
            </label>
          </div>
        </section>

        {/* delivery */}
        <section>
          <h2 className="label-lg mb-4">Delivery address</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="label text-muted">Street address</span>
              <input required value={form.address1} onChange={set("address1")} placeholder="100 Mercer Street" className="field mt-1" />
            </label>
            <label className="sm:col-span-2">
              <span className="label text-muted">Apartment, floor (optional)</span>
              <input value={form.address2} onChange={set("address2")} placeholder="Floor 4" className="field mt-1" />
            </label>
            <label>
              <span className="label text-muted">City</span>
              <input required value={form.city} onChange={set("city")} placeholder="Brooklyn" className="field mt-1" />
            </label>
            <label>
              <span className="label text-muted">Postal code</span>
              <input required value={form.postcode} onChange={set("postcode")} placeholder="11249" className="field mt-1" />
            </label>
            <label className="sm:col-span-2">
              <span className="label text-muted">Country</span>
              <input required value={form.country} onChange={set("country")} className="field mt-1" />
            </label>
          </div>

          <div className="mt-6 space-y-3">
            {SHIPPING.map((s) => {
              const on = method === s.id;
              const price = s.id === "standard" ? shippingFor(discounted, "standard") : s.price;
              return (
                <label
                  key={s.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-4 border p-4 transition",
                    on ? "border-ink bg-band" : "border-rule hover:border-ink",
                  )}
                >
                  <input
                    type="radio"
                    name="shipping"
                    checked={on}
                    onChange={() => setMethod(s.id)}
                    className="mt-1 h-4 w-4 accent-[#C8442A]"
                  />
                  <span className="flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium">{s.title}</span>
                      <span className="num text-sm">
                        {price === 0 ? "Free" : money(price)}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-muted">{s.detail}</span>
                    {s.id === "standard" && price === 0 && (
                      <span className="label mt-1.5 block text-forest">
                        Unlocked by your subtotal
                      </span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        {/* payment */}
        <section>
          <h2 className="label-lg mb-4">Payment</h2>
          <div className="border border-rule p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="label text-muted">Card number</span>
                <input
                  required
                  inputMode="numeric"
                  value={form.card}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      card: e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 16)
                        .replace(/(.{4})/g, "$1 ")
                        .trim(),
                    }))
                  }
                  placeholder="4242 4242 4242 4242"
                  className="field num mt-1"
                />
              </label>
              <label>
                <span className="label text-muted">Expiry</span>
                <input
                  required
                  value={form.exp}
                  onChange={(e) => {
                    const d = e.target.value.replace(/\D/g, "").slice(0, 4);
                    setForm((f) => ({
                      ...f,
                      exp: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d,
                    }));
                  }}
                  placeholder="09/28"
                  className="field num mt-1"
                />
              </label>
              <label>
                <span className="label text-muted">CVC</span>
                <input
                  required
                  value={form.cvc}
                  onChange={(e) => setForm((f) => ({ ...f, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                  placeholder="123"
                  className="field num mt-1"
                />
              </label>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted">
              <ShieldCheck size={14} className="text-forest" />
              Demo checkout — no card is charged and nothing is stored. Try 4242 4242 4242 4242.
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border border-rule px-4 py-3">
            <span className="text-sm">
              Or pay {plan.label} with Klarna — {plan.detail}
            </span>
            <span className="label text-muted">0% APR</span>
          </div>
        </section>

        {error && (
          <p className="border border-vermilion bg-vermilion/10 p-3 text-sm text-vermilion">{error}</p>
        )}

        <button className="btn-ink w-full" disabled={busy}>
          <Lock size={14} />
          {busy ? "Processing…" : `Pay ${money(total)} — place order`}
        </button>
      </form>

      {/* summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="border border-ink bg-band p-5">
          <p className="label-lg border-b border-dashed border-ink/40 pb-3">
            Your order — {lines.length} {lines.length === 1 ? "line" : "lines"}
          </p>

          <ul className="mt-4 space-y-4">
            {lines.map((l) => (
              <li key={`${l.slug}-${l.size}`} className="flex gap-3">
                <div className="h-16 w-12 shrink-0 overflow-hidden bg-paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image} alt={l.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{l.name}</p>
                  <p className="label text-muted">
                    Size {l.size} · qty {l.qty}
                  </p>
                </div>
                <p className="num text-sm">{money(l.price * l.qty)}</p>
              </li>
            ))}
          </ul>

          {/* discount */}
          <div className="mt-5 border-t border-rule pt-4">
            <label className="label text-muted">Discount code</label>
            <div className="mt-1 flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="FIRST10"
                className="field num flex-1"
              />
              <button
                type="button"
                onClick={applyCode}
                className="border border-ink px-4 py-1 text-xs uppercase tracking-[0.16em] hover:bg-ink hover:text-paper"
              >
                Apply
              </button>
            </div>
            {codeMsg && (
              <p className={cn("mt-2 text-xs", codeMsg.ok ? "text-forest" : "text-vermilion")}>
                {codeMsg.ok && <Check size={11} className="mr-1 inline" />}
                {codeMsg.text}
              </p>
            )}
          </div>

          <dl className="num mt-5 space-y-2 border-t border-rule pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            {applied && (
              <div className="flex justify-between text-vermilion">
                <dt>{applied.code}</dt>
                <dd>−{money(applied.amount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd className={shipping === 0 ? "text-forest" : ""}>
                {shipping === 0 ? "Free" : money(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-rule pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>

          <div className="mt-4 border-t border-rule pt-3">
            <div className="flex items-baseline justify-between text-xs">
              <span>{progress.label}</span>
              <span className="num text-muted">{progress.percent}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full bg-deep">
              <div
                className={cn("h-full transition-all duration-700", progress.unlocked ? "bg-forest" : "bg-ink")}
                style={{ width: `${progress.percent}%` }}
              />
            </div>
          </div>

          <Link href="/cart" className="label mt-5 block text-center text-muted underline underline-offset-4">
            Edit bag
          </Link>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          By placing the order you agree to our terms and the 30-day free return policy. Duties for
          international orders are included in the price shown.
        </p>
      </aside>
    </div>
  );
}
