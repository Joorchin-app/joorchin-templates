import { Link } from "@/site/lib/router";
import { useState } from "react";
import { formatDate, formatMoney, formatNumber } from "@/site/lib/format";
import { ordersGet } from "@/site/lib/api";
function TrackOrderView() {
  const [number, setNumber] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setOrder(null);
    try {
      const data = await ordersGet(number.trim());
      if (data.ok && data.order) setOrder(data.order);
      else setError(data.error ?? "\u0627\u06CC\u0646 \u0633\u0641\u0627\u0631\u0634 \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.");
    } catch {
      setError("\u062E\u0637\u0627\u06CC \u0634\u0628\u06A9\u0647 \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
    } finally {
      setBusy(false);
    }
  }
  return <div>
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
          {busy ? "\u062F\u0631 \u062D\u0627\u0644 \u062C\u0633\u062A\u200C\u0648\u062C\u0648\u2026" : "\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0633\u0641\u0627\u0631\u0634"}
        </button>
      </form>

      {error ? <div className="mt-5 rounded-2xl bg-accent/10 px-5 py-4 text-sm leading-loose text-accent-soft ring-1 ring-accent/30">
          {error}
          <p className="mt-1 text-xs text-zinc-400">
            شماره سفارش به شکل <span className="code">APX-4F2K91</span> است و در ایمیل تأییدیه
            آمده.
          </p>
        </div> : null}

      {order ? <div className="card mt-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 px-6 py-5">
            <div>
              <p className="kicker">سفارش</p>
              <p className="display text-lg text-white">
                <span dir="ltr">{order.orderNumber}</span>
              </p>
            </div>
            <span className="chip bg-mint/15 text-mint ring-1 ring-mint/30">
              {order.status === "processing" ? "\u062F\u0631 \u0635\u0641 \u0628\u0631\u062F\u0627\u0634\u062A" : order.status}
            </span>
          </div>
          <dl className="grid gap-4 px-6 py-5 sm:grid-cols-4">
            {[
    { label: "\u062A\u0627\u0631\u06CC\u062E \u062B\u0628\u062A", value: formatDate(order.createdAt) },
    { label: "\u062A\u0639\u062F\u0627\u062F \u0642\u0637\u0639\u0627\u062A", value: formatNumber(order.itemCount) },
    {
      label: "\u0645\u0642\u0635\u062F",
      value: `${order.city}${order.region ? `\u060C ${order.region}` : ""}`
    },
    { label: "\u0645\u0628\u0644\u063A \u06A9\u0644", value: formatMoney(order.totalCents) }
  ].map((row) => <div key={row.label}>
                <dt className="kicker">{row.label}</dt>
                <dd className="mono mt-1 text-sm font-bold text-white">{row.value}</dd>
              </div>)}
          </dl>
          <ul className="divide-y divide-white/5 border-t border-white/5">
            {order.items.map((item) => <li key={item.sku} className="flex items-center justify-between gap-4 px-6 py-3 text-sm">
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-white">{item.name}</span>
                  <span className="kicker block">
                    کد <span dir="ltr">{item.sku}</span> · {formatNumber(item.quantity)} عدد
                  </span>
                </span>
                <span className="mono shrink-0 font-bold text-white">
                  {formatMoney(item.unitPriceCents * item.quantity)}
                </span>
              </li>)}
          </ul>
          <div className="border-t border-white/5 px-6 py-4">
            <Link href={`/orders/${order.orderNumber}`} className="btn-dark h-10 text-xs">
              دیدن پرونده‌ی کامل سفارش ←
            </Link>
          </div>
        </div> : null}
    </div>;
}
export {
  TrackOrderView as default
};
