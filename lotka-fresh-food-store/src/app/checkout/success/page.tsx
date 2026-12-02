import type { Metadata } from "next";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { ArrowLeft, CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import { db } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { fa, faNum, img } from "@/lib/format";
import PayButton from "@/components/PayButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "رسید سفارش" };

const STATUS: Record<string, { label: string; tone: string }> = {
  awaiting_payment: { label: "در انتظار پرداخت", tone: "text-persimmon-600 border-persimmon" },
  paid: { label: "پرداخت‌شده", tone: "text-pine border-pine" },
  confirmed: { label: "ثبت شد — در حال آماده‌سازی", tone: "text-pine border-pine" },
  preparing: { label: "در حال آماده‌سازی", tone: "text-sea border-sea" },
  shipped: { label: "تحویل پیک شد", tone: "text-sea border-sea" },
  delivered: { label: "تحویل شد", tone: "text-pine border-pine" },
  pending: { label: "در انتظار تأیید", tone: "text-persimmon-600 border-persimmon" },
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; gateway?: string }>;
}) {
  const sp = await searchParams;
  const orderNumber = sp.order ?? "";

  let order: (typeof orders.$inferSelect) | null = null;
  let items: (typeof orderItems.$inferSelect)[] = [];

  try {
    if (orderNumber) {
      const rows = await db
        .select()
        .from(orders)
        .where(eq(orders.orderNumber, orderNumber))
        .limit(1);
      order = rows[0] ?? null;
      if (order) items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
    }
  } catch (err) {
    console.error("[success]", err);
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-4xl text-pine">سفارشی پیدا نشد</h1>
        <p className="mt-3 text-sm text-ink/65">
          شمارهٔ سفارش معتبر نیست یا هنوز ثبت نشده است.
        </p>
        <Link href="/products" className="btn btn-fire mt-6">
          بازگشت به پیشخوان
          <ArrowLeft size={16} />
        </Link>
      </div>
    );
  }

  const status = STATUS[order.status] ?? STATUS.pending;
  const needsPayment = order.status === "awaiting_payment";
  const isSimulated = order.gateway === "simulated" || sp.gateway === "simulated";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {/* هدر رسید */}
      <div
        className={`paper-grain border-2 px-6 py-8 text-center ${
          needsPayment ? "border-persimmon bg-persimmon/8" : "border-pine bg-pine text-kraft"
        }`}
      >
        <CheckCircle2
          size={52}
          className={`mx-auto ${needsPayment ? "text-persimmon" : "text-kraft"}`}
        />
        <h1
          className={`mt-3 text-4xl sm:text-5xl ${
            needsPayment ? "text-persimmon-600" : "text-white"
          }`}
        >
          {needsPayment ? "مانده پرداخت" : "سفارش شما ثبت شد"}
        </h1>
        <p className={`mt-2 text-sm ${needsPayment ? "text-ink/70" : "text-kraft/80"}`}>
          شمارهٔ سفارش:{" "}
          <b className="font-display text-xl tracking-wider">{order.orderNumber}</b>
        </p>
        <span
          className={`stamp mt-4 inline-flex bg-transparent ${status.tone} ${
            needsPayment ? "" : "!border-kraft/70 !text-kraft"
          }`}
        >
          {status.label}
        </span>
      </div>

      {/* درگاه نمایشی */}
      {needsPayment && (
        <section className="mt-5 border-2 border-dashed border-sea bg-sea/8 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl text-sea">
              {isSimulated ? "درگاه پرداخت نمایشی جورچین" : "درگاه پرداخت جورچین"}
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
        </section>
      )}

      {/* اقلام */}
      <section className="card-counter mt-5 p-5">
        <h2 className="flex items-center gap-2 text-2xl text-pine">
          <Package size={18} /> اقلام سفارش
        </h2>
        <ul className="mt-4 divide-y divide-dashed divide-pine/25">
          {items.map((it) => (
            <li key={it.id} className="flex items-center gap-3 py-3">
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
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-2 border-t-2 border-dashed border-pine/30 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink/70">جمع کالاها</dt>
            <dd className="font-bold tabular-nums">{faNum(order.subtotal)} تومان</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-pine">
              <dt>تخفیف پلکانی</dt>
              <dd className="font-bold tabular-nums">− {faNum(order.discount)} تومان</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-ink/70">ارسال</dt>
            <dd className="font-bold">
              {order.deliveryFee === 0 ? "رایگان" : `${faNum(order.deliveryFee)} تومان`}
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

      {/* تحویل */}
      <section className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="card-counter p-5">
          <h3 className="flex items-center gap-2 text-xl text-pine">
            {order.deliveryMethod === "pickup" ? <Package size={17} /> : <Truck size={17} />}
            {order.deliveryMethod === "pickup" ? "تحویل حضوری" : "ارسال با پیک"}
          </h3>
          <p className="mt-2 text-[0.84rem] leading-7 text-ink/70">
            {order.deliveryMethod === "pickup" ? (
              <>
                لاهیجان، خیابان طاهرخانی، پلاک {faNum(14)} — هر روز ۸ تا ۲۲.
              </>
            ) : (
              <>
                {order.address ?? "نشانی ثبت نشده"} — {order.city}
              </>
            )}
          </p>
          {order.note && (
            <p className="mt-2 text-[0.78rem] text-ink/55">یادداشت: {order.note}</p>
          )}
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
    </div>
  );
}
