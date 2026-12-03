import { useEffect, useState } from "react";
import { Link } from "@/lib/router";
import { orderGet } from "@/lib/api";
import { money, etaRange } from "@/lib/format";
import { Eyebrow } from "@/components/ui";
import type { OrderRow } from "@/lib/data";

export function OrderPage({ id }: { id: string }) {
  const [order, setOrder] = useState<OrderRow | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    orderGet(id).then((data) => {
      setOrder(data);
      setLoaded(true);
    });
  }, [id]);

  if (!loaded) {
    return <main className="mx-auto max-w-[1100px] px-4 md:px-8 py-20 text-center text-muted">Loading your order…</main>;
  }

  if (!order) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 md:px-8 py-20 text-center">
        <p className="display text-3xl">Order not found.</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          We could not find an order with that number. Check the link or view your bag.
        </p>
        <Link href="/shop" className="btn-ink mt-7">
          Back to the index
        </Link>
      </main>
    );
  }

  const steps = [
    ["01", "Packed by hand", "Cut from the rack and wrapped in tissue the same day, before 4pm."],
    ["02", "Tracking emailed", `A tracking link lands at ${order.email} within 12 hours.`],
    ["03", "At your door", `${etaRange(order.shippingMethod === "express" ? 1 : 4)} — signature on delivery.`],
  ];

  return (
    <main className="mx-auto max-w-[1100px] px-4 md:px-8">
      <header className="border-b border-ink py-12 text-center">
        <Eyebrow tone="vermilion">Order confirmed — thank you</Eyebrow>
        <h1 className="display mt-4 text-[clamp(2.5rem,8vw,5rem)] leading-none">
          It is on the way.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">
          We have reserved your sizes and taken {money(order.total)} from the card ending{" "}
          <span className="num">•••• 4242</span>. A receipt is on its way to {order.email}.
        </p>
      </header>

      {/* receipt stub */}
      <section className="relative mt-10 border border-ink bg-band">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-ink/50 px-5 py-4 md:px-8">
          <span className="num label">J-T Atelier · 210 Wythe Ave, Brooklyn</span>
          <span className="num label text-vermilion">{order.id}</span>
        </div>

        <div className="grid gap-6 border-b border-rule px-5 py-5 md:grid-cols-4 md:px-8">
          {[
            ["Placed", new Date(order.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })],
            ["Status", order.status.charAt(0).toUpperCase() + order.status.slice(1)],
            ["Delivery", order.shippingMethod === "express" ? "Express — next day" : "Standard — 3 to 5 days"],
            ["Estimate", etaRange(order.shippingMethod === "express" ? 1 : 4)],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="label text-muted">{k}</p>
              <p className="num mt-1 text-sm">{v}</p>
            </div>
          ))}
        </div>

        <div className="px-5 py-6 md:px-8">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-ink">
                <th className="label pb-2 text-muted">Item</th>
                <th className="label pb-2 text-muted">Size</th>
                <th className="label pb-2 text-right text-muted">Qty</th>
                <th className="label pb-2 text-right text-muted">Price</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((it) => (
                <tr key={it.id} className="border-b border-rule">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-11 shrink-0 overflow-hidden bg-paper">
                        <img src={it.image ?? ""} alt={it.name} className="h-full w-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{it.name}</p>
                        <p className="label text-muted">Made to order · ships in 24h</p>
                      </div>
                    </div>
                  </td>
                  <td className="num py-4 text-sm">{it.size}</td>
                  <td className="num py-4 text-right text-sm">{it.qty}</td>
                  <td className="num py-4 text-right text-sm">{money(it.price * it.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="num ml-auto mt-5 max-w-xs space-y-2 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{money(order.subtotal)}</dd>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-vermilion">
                <dt>{order.discountCode}</dt>
                <dd>−{money(order.discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd className={order.shippingCost === 0 ? "text-forest" : ""}>
                {order.shippingCost === 0 ? "Free" : money(order.shippingCost)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-ink pt-3 text-base font-semibold">
              <dt>Paid</dt>
              <dd>{money(order.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-6 border-t border-dashed border-ink/50 px-5 py-5 md:grid-cols-2 md:px-8">
          <div>
            <p className="label text-muted">Deliver to</p>
            <p className="mt-1 text-sm leading-relaxed">
              {order.name}
              <br />
              {order.address1}
              {order.address2 ? <>, {order.address2}</> : null}
              <br />
              {order.city} {order.postcode}, {order.country}
            </p>
          </div>
          <div>
            <p className="label text-muted">Contact</p>
            <p className="mt-1 text-sm leading-relaxed">
              {order.email}
              {order.phone ? (
                <>
                  <br />
                  <span className="num">{order.phone}</span>
                </>
              ) : null}
            </p>
          </div>
        </div>
      </section>

      {/* next steps */}
      <section className="mt-14">
        <div className="border-b border-ink pb-3">
          <h2 className="display text-3xl">What happens next</h2>
        </div>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {steps.map(([n, title, body]) => (
            <li key={n} className="border-t border-rule pt-4">
              <span className="num label text-vermilion">{n}</span>
              <p className="display mt-2 text-xl">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* reciprocity + upsell */}
      <section className="mt-14 grid gap-6 border border-ink p-6 md:grid-cols-[1.4fr_1fr] md:p-8">
        <div>
          <Eyebrow tone="vermilion">Because you ordered today</Eyebrow>
          <p className="display mt-3 text-2xl leading-snug md:text-3xl">
            Keep 10% on the next one — code <span className="num text-vermilion">FIRST10</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Valid for 7 days on anything in the index. Free shipping is already yours on this
            order; the next one over {money(25000)} ships free too.
          </p>
        </div>
        <div className="flex flex-col justify-center gap-3">
          <Link href="/shop" className="btn-ink">
            Keep shopping
          </Link>
          <Link href="/cart" className="btn-outline">
            View bag
          </Link>
        </div>
      </section>
    </main>
  );
}
