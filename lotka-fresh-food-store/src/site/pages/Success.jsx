import { useEffect, useState } from "react";
import { Link, useSearchParams } from "@/site/lib/router";
import { ArrowLeft, CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import { fa, faNum } from "@/site/lib/format";
import PayButton from "@/site/components/PayButton";
import { orderGet } from "@/site/lib/api";
const STATUS = {
  awaiting_payment: { label: "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u067E\u0631\u062F\u0627\u062E\u062A", tone: "text-persimmon-600 border-persimmon" },
  paid: { label: "\u067E\u0631\u062F\u0627\u062E\u062A\u200C\u0634\u062F\u0647", tone: "text-pine border-pine" },
  confirmed: { label: "\u062B\u0628\u062A \u0634\u062F \u2014 \u062F\u0631 \u062D\u0627\u0644 \u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC", tone: "text-pine border-pine" },
  preparing: { label: "\u062F\u0631 \u062D\u0627\u0644 \u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC", tone: "text-sea border-sea" },
  shipped: { label: "\u062A\u062D\u0648\u06CC\u0644 \u067E\u06CC\u06A9 \u0634\u062F", tone: "text-sea border-sea" },
  delivered: { label: "\u062A\u062D\u0648\u06CC\u0644 \u0634\u062F", tone: "text-pine border-pine" },
  pending: { label: "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0623\u06CC\u06CC\u062F", tone: "text-persimmon-600 border-persimmon" }
};
function SuccessPage() {
  const sp = useSearchParams();
  const orderNumber = sp.get("order") ?? "";
  const [order, setOrder] = useState(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let cancelled = false;
    if (!orderNumber) {
      setLoaded(true);
      return;
    }
    orderGet(orderNumber).then((o) => {
      if (!cancelled) setOrder(o);
    }).finally(() => {
      if (!cancelled) setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, [orderNumber]);
  if (!loaded) {
    return <div className="mx-auto max-w-2xl px-4 py-24 text-center text-ink/65">در حال بارگذاری…</div>;
  }
  if (!order) {
    return <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-4xl text-pine">سفارشی پیدا نشد</h1>
        <p className="mt-3 text-sm text-ink/65">
          شمارهٔ سفارش معتبر نیست یا هنوز ثبت نشده است.
        </p>
        <Link href="/products" className="btn btn-fire mt-6">
          بازگشت به پیشخوان
          <ArrowLeft size={16} />
        </Link>
      </div>;
  }
  const status = STATUS[order.status] ?? STATUS.pending;
  const needsPayment = order.status === "awaiting_payment";
  const isSimulated = order.gateway === "simulated";
  return <div className="mx-auto max-w-3xl px-4 py-12">
      {
    /* هدر رسید */
  }
      <div
    className={`paper-grain border-2 px-6 py-8 text-center ${needsPayment ? "border-persimmon bg-persimmon/8" : "border-pine bg-pine text-kraft"}`}
  >
        <CheckCircle2
    size={52}
    className={`mx-auto ${needsPayment ? "text-persimmon" : "text-kraft"}`}
  />
        <h1
    className={`mt-3 text-4xl sm:text-5xl ${needsPayment ? "text-persimmon-600" : "text-white"}`}
  >
          {needsPayment ? "\u0645\u0627\u0646\u062F\u0647 \u067E\u0631\u062F\u0627\u062E\u062A" : "\u0633\u0641\u0627\u0631\u0634 \u0634\u0645\u0627 \u062B\u0628\u062A \u0634\u062F"}
        </h1>
        <p className={`mt-2 text-sm ${needsPayment ? "text-ink/70" : "text-kraft/80"}`}>
          شمارهٔ سفارش:{" "}
          <b className="font-display text-xl tracking-wider">{order.orderNumber}</b>
        </p>
        <span
    className={`stamp mt-4 inline-flex bg-transparent ${status.tone} ${needsPayment ? "" : "!border-kraft/70 !text-kraft"}`}
  >
          {status.label}
        </span>
      </div>

      {
    /* درگاه نمایشی */
  }
      {needsPayment && <section className="mt-5 border-2 border-dashed border-sea bg-sea/8 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl text-sea">
              {isSimulated ? "\u062F\u0631\u06AF\u0627\u0647 \u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0645\u0627\u06CC\u0634\u06CC \u062C\u0648\u0631\u0686\u06CC\u0646" : "\u062F\u0631\u06AF\u0627\u0647 \u067E\u0631\u062F\u0627\u062E\u062A \u062C\u0648\u0631\u0686\u06CC\u0646"}
            </h2>
            <span className="stamp stamp-dashed text-sea">
              مبلغ {faNum(order.total)} تومان
            </span>
          </div>
          <p className="mt-2 text-[0.84rem] leading-7 text-ink/70">
            در حالت نمایش، درگاه بانکی وصل نیست؛ با زدن دکمه، پرداخت شبیه‌سازی
            می‌شود و سفارش به وضعیت «پرداخت‌شده» می‌رود. در حالت زنده، به درگاه
            جورچین منتقل و پس از بازگشت، خودکار تأیید می‌شوید.
          </p>
          <div className="mt-4 max-w-sm">
            <PayButton orderNumber={order.orderNumber} />
          </div>
        </section>}

      {
    /* اقلام */
  }
      <section className="card-counter mt-5 p-5">
        <h2 className="flex items-center gap-2 text-2xl text-pine">
          <Package size={18} /> اقلام سفارش
        </h2>
        <ul className="mt-4 divide-y divide-dashed divide-pine/25">
          {order.items.map((it) => <li key={it.productSlug + (it.variant ?? "")} className="flex items-center gap-3 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center border border-pine/30 bg-kraft-2 text-[0.72rem] font-bold text-pine">
                {faNum(it.quantity)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.9rem] font-bold text-pine">
                  {it.nameFa}
                </span>
                <span className="block text-[0.74rem] text-ink/60">
                  {it.variant} · {faNum(it.unitPrice)} تومان
                </span>
              </span>
              <span className="text-[0.86rem] font-bold tabular-nums">
                {faNum(it.lineTotal)}
              </span>
            </li>)}
        </ul>

        <dl className="mt-4 space-y-2 border-t-2 border-dashed border-pine/30 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink/70">جمع کالاها</dt>
            <dd className="font-bold tabular-nums">{faNum(order.subtotal)} تومان</dd>
          </div>
          {order.discount > 0 && <div className="flex justify-between text-pine">
              <dt>تخفیف پلکانی</dt>
              <dd className="font-bold tabular-nums">− {faNum(order.discount)} تومان</dd>
            </div>}
          <div className="flex justify-between">
            <dt className="text-ink/70">ارسال</dt>
            <dd className="font-bold">
              {order.deliveryFee === 0 ? "\u0631\u0627\u06CC\u06AF\u0627\u0646" : `${faNum(order.deliveryFee)} \u062A\u0648\u0645\u0627\u0646`}
            </dd>
          </div>
          <div className="flex items-baseline justify-between">
            <dt className="font-black">مبلغ نهایی</dt>
            <dd className="font-display text-3xl text-persimmon-600 tabular-nums">
              {faNum(order.total)}
              <span className="text-[0.7rem]"> تومان</span>
            </dd>
          </div>
        </dl>
      </section>

      {
    /* تحویل */
  }
      <section className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="card-counter p-5">
          <h3 className="flex items-center gap-2 text-xl text-pine">
            {order.deliveryMethod === "pickup" ? <Package size={17} /> : <Truck size={17} />}
            {order.deliveryMethod === "pickup" ? "\u062A\u062D\u0648\u06CC\u0644 \u062D\u0636\u0648\u0631\u06CC" : "\u0627\u0631\u0633\u0627\u0644 \u0628\u0627 \u067E\u06CC\u06A9"}
          </h3>
          <p className="mt-2 text-[0.84rem] leading-7 text-ink/70">
            {order.deliveryMethod === "pickup" ? <>
                لاهیجان، خیابان طاهرخانی، پلاک {faNum(14)} — هر روز ۸ تا ۲۲.
              </> : <>
                {order.address ?? "\u0646\u0634\u0627\u0646\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647"} — {order.city}
              </>}
          </p>
          {order.note && <p className="mt-2 text-[0.78rem] text-ink/55">یادداشت: {order.note}</p>}
        </div>

        <div className="card-counter p-5">
          <h3 className="flex items-center gap-2 text-xl text-pine">
            <MapPin size={17} /> گیرنده
          </h3>
          <p className="mt-2 text-[0.86rem] font-bold">{order.fullName}</p>
          <p className="text-[0.84rem] tabular-nums text-ink/70">{fa(order.phone)}</p>
          <p className="mt-2 text-[0.78rem] text-ink/55">
            زمان ثبت: {new Date(order.createdAt).toLocaleString("fa-IR")}
          </p>
        </div>
      </section>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/products" className="btn btn-pine">
          خرید دوباره
          <ArrowLeft size={16} />
        </Link>
        <Link href="/auth" className="btn btn-ghost">
          پیگیری سفارش در حساب من
        </Link>
      </div>

      <p className="mt-6 text-center text-[0.76rem] leading-7 text-ink/55">
        نگهداری درست و رعایت زنجیرهٔ سرد لازمهٔ بازگشت کالاست. برای هر پرسش،
        ۰۱۳ ۴۲۲۲ ۰۰۰۰.
      </p>
    </div>;
}
export {
  SuccessPage as default
};
