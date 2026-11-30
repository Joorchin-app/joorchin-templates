"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

type TrackedOrder = {
  orderNumber: string;
  status: string;
  createdAt: string;
  totalCents: number;
  customerName: string;
  city: string;
  region: string;
  shippingMethod: string;
  itemCount: number;
  items: { name: string; sku: string; quantity: number; unitPriceCents: number }[];
};

export default function TrackOrderView() {
  const [number, setNumber] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setOrder(null);
    try {
      const response = await fetch(`/api/orders?number=${encodeURIComponent(number.trim())}`);
      const data = (await response.json()) as { ok: boolean; order?: TrackedOrder; error?: string };
      if (data.ok && data.order) setOrder(data.order);
      else setError(data.error ?? "این سفارش پیدا نشد.");
    } catch {
      setError("خطای شبکه — دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          required
          placeholder="APX-XXXXXX"
          className="field code flex-1 uppercase"
          aria-label="شماره سفارش"
        />
        <button type="submit" disabled={busy} className="btn-primary px-8">
          {busy ? "در حال جست‌وجو…" : "پیگیری سفارش"}
        </button>
      </form>

      {error ? (
        <div className="mt-5 rounded-2xl bg-accent/10 px-5 py-4 text-sm leading-loose text-accent-soft ring-1 ring-accent/30">
          {error}
          <p className="mt-1 text-xs text-zinc-400">
            شماره سفارش به شکل <span className="code">APX-4F2K91</span> است و در ایمیل تأییدیه
            آمده.
          </p>
        </div>
      ) : null}

      {order ? (
        <div className="card mt-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 px-6 py-5">
            <div>
              <p className="kicker">سفارش</p>
              <p className="display text-lg text-white">
                <span dir="ltr">{order.orderNumber}</span>
              </p>
            </div>
            <span className="chip bg-mint/15 text-mint ring-1 ring-mint/30">
              {order.status === "processing" ? "در صف برداشت" : order.status}
            </span>
          </div>
          <dl className="grid gap-4 px-6 py-5 sm:grid-cols-4">
            {[
              { label: "تاریخ ثبت", value: formatDate(order.createdAt) },
              { label: "تعداد قطعات", value: formatNumber(order.itemCount) },
              {
                label: "مقصد",
                value: `${order.city}${order.region ? `، ${order.region}` : ""}`,
              },
              { label: "مبلغ کل", value: formatMoney(order.totalCents) },
            ].map((row) => (
              <div key={row.label}>
                <dt className="kicker">{row.label}</dt>
                <dd className="mono mt-1 text-sm font-bold text-white">{row.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="divide-y divide-white/5 border-t border-white/5">
            {order.items.map((item) => (
              <li key={item.sku} className="flex items-center justify-between gap-4 px-6 py-3 text-sm">
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-white">{item.name}</span>
                  <span className="kicker block">
                    کد <span dir="ltr">{item.sku}</span> · {formatNumber(item.quantity)} عدد
                  </span>
                </span>
                <span className="mono shrink-0 font-bold text-white">
                  {formatMoney(item.unitPriceCents * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t border-white/5 px-6 py-4">
            <Link href={`/orders/${order.orderNumber}`} className="btn-dark h-10 text-xs">
              دیدن پرونده‌ی کامل سفارش ←
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
