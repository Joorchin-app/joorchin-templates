import { Link, useRoute } from "@/lib/router";
import { useAsync } from "@/lib/use-async";
import { getOrderByNumber } from "@/lib/data";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";
import { SHIPPING_LABELS, type ShippingMethod } from "@/lib/pricing";

const TIMELINE = [
  { label: "سفارش دریافت شد", detail: "پرداخت تأیید و سفارش در دفتر ثبت شد" },
  { label: "برداشت از انبار", detail: "به نزدیک‌ترین شعبه از ۳۸ شعبه اختصاص یافت" },
  { label: "بسته‌بندی و برچسب", detail: "کارتن بسته و وزن آن بازبینی شد" },
  { label: "تحویل به پست", detail: "اسکن در سکوی خروج انجام شد" },
  { label: "تحویل داده شد", detail: "امضای گیرنده در نشانی ثبت شد" },
];

export default function OrderPage() {
  const route = useRoute();
  const segments = route.path.split("/").filter(Boolean);
  const orderNumber = segments[1] ?? "";

  const { data: record } = useAsync(
    async () => getOrderByNumber(decodeURIComponent(orderNumber).toUpperCase()),
    [orderNumber],
  );

  if (!record) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">خطای ۴۰۴</p>
        <h1 className="display mt-4 text-4xl text-white sm:text-6xl">این سفارش پیدا نشد</h1>
        <Link href="/track" className="btn-primary mt-8 px-7 py-4">
          جست‌وجو در صفحه‌ی پیگیری
        </Link>
      </div>
    );
  }

  const { order, items } = record;
  const method = (order.shippingMethod as ShippingMethod) ?? "ground";
  const activeStep = order.status === "processing" ? 1 : 0;
  const firstName = order.customerName.trim().split(" ")[0];

  return (
    <div className="shell py-10 lg:py-16">
      <div className="panel relative overflow-hidden p-8 lg:p-12">
        <div className="absolute inset-0 radial-glow opacity-60" />
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div>
            <span className="chip bg-mint/15 text-mint ring-1 ring-mint/30">سفارش تأیید شد</span>
            <h1 className="display mt-4 text-3xl text-white sm:text-4xl">
              ممنون، {firstName}.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-loose text-zinc-400">
              سفارش شما در صف برداشت قرار گرفت. ایمیل تأیید همراه با لینک پیگیری به{" "}
              <span className="text-zinc-200" dir="ltr">
                {order.email}
              </span>{" "}
              ارسال می‌شود.
            </p>
          </div>
          <dl className="mono space-y-2 text-xs">
            {[
              { label: "شماره سفارش", value: order.orderNumber },
              { label: "تاریخ ثبت", value: formatDate(order.createdAt) },
              { label: "تعداد قطعات", value: String(items.reduce((total, item) => total + item.quantity, 0)) },
              { label: "روش ارسال", value: SHIPPING_LABELS[method] },
            ].map((row) => (
              <div key={row.label} className="flex gap-4">
                <dt className="w-24 text-zinc-500">{row.label}</dt>
                <dd className="code font-bold text-white">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section className="card overflow-hidden">
          <h2 className="display border-b border-white/5 px-6 py-4 text-sm text-white">
            قطعات این سفارش
          </h2>
          <ul className="divide-y divide-white/5">
            {items.map((item) => (
              <li key={item.partId} className="flex items-center gap-4 px-6 py-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{item.name}</p>
                  <p className="kicker">
                    کد <span dir="ltr">{item.sku}</span> · {formatNumber(item.quantity)} عدد
                  </p>
                </div>
                <span className="mono shrink-0 text-sm font-bold text-white">
                  {formatMoney(item.unitPriceCents * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="space-y-3 border-t border-white/5 px-6 py-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-zinc-400">جمع ردیف‌ها</dt>
              <dd className="mono font-bold text-white">{formatMoney(order.subtotalCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">هزینه‌ی ارسال</dt>
              <dd className="mono font-bold text-white">
                {order.shippingCents === 0 ? (
                  <span className="text-mint">رایگان</span>
                ) : (
                  formatMoney(order.shippingCents)
                )}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-400">مالیات</dt>
              <dd className="mono font-bold text-white">{formatMoney(order.taxCents)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
              <dt className="display text-sm text-white">مبلغ پرداخت‌شده</dt>
              <dd className="mono text-2xl font-bold text-white">{formatMoney(order.totalCents)}</dd>
            </div>
          </dl>
        </section>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="display text-sm text-white">وضعیت انجام کار</h2>
            <ol className="mt-5 space-y-5">
              {TIMELINE.map((step, index) => {
                const done = index <= activeStep;
                return (
                  <li key={step.label} className="flex gap-4">
                    <span className="relative flex flex-col items-center">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold ${
                          done ? "bg-accent text-white" : "bg-surface-2 text-zinc-600"
                        }`}
                      >
                        {done ? "✓" : formatNumber(index + 1)}
                      </span>
                      {index < TIMELINE.length - 1 ? (
                        <span className={`mt-1 w-px flex-1 ${done ? "bg-accent/40" : "bg-white/10"}`} />
                      ) : null}
                    </span>
                    <span>
                      <span className={`block text-sm font-semibold ${done ? "text-white" : "text-zinc-500"}`}>
                        {step.label}
                      </span>
                      <span className="block text-xs leading-loose text-zinc-500">{step.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="card p-6">
            <h2 className="display text-sm text-white">نشانی تحویل</h2>
            <address className="mt-3 text-sm leading-loose text-zinc-400 not-italic">
              <span className="block text-zinc-200">{order.customerName}</span>
              {order.company ? <span className="block">{order.company}</span> : null}
              <span className="block">{order.address1}</span>
              <span className="block">
                {order.city}
                {order.region ? `، ${order.region}` : ""} — کد پستی {order.postalCode}
              </span>
              <span className="block">{order.country}</span>
              {order.vehicle ? (
                <span className="mono mt-2 block text-[11px] text-accent-soft">
                  برای خودرو: {order.vehicle}
                </span>
              ) : null}
            </address>
          </section>

          <div className="flex flex-col gap-3">
            <Link href="/catalog" className="btn-primary btn-wide py-4">
              ادامه‌ی خرید
            </Link>
            <Link href="/track" className="btn-dark btn-wide">
              پیگیری این سفارش
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
