import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, PackageCheck, Truck } from "lucide-react";
import { listDeliveryMethods, listPickupLocations } from "@/api/plugins/delivery";
import { EmptyState, ErrorState } from "@/components/nursery/States";
import { formatMoney } from "@/lib/money";
import { faNum } from "@/lib/nursery-ui";
import { image } from "@/lib/images";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const KIND_LABELS = {
  pickup: "تحویل حضوری از فروشگاه",
  manual: "ارسال دستی فروشگاه",
  tipax: "تیپاکس",
  iran_post: "پست ایران",
};

const PACKING_STEPS = [
  {
    title: "بررسی سلامت پیش از بسته‌بندی",
    body: "گیاه پیش از بسته‌بندی از نظر برگ بیمار، آفت و خشکی خاک بررسی می‌شود؛ گیاه آماده ارسال، گیاه شاداب است.",
  },
  {
    title: "ثبات خاک و ریشه",
    body: "خاک گلدان پیش از حرکت کمی مرطوب و فشرده می‌شود تا در مسیر جابه‌جا نشود و ریشه آسیب نبیند.",
  },
  {
    title: "محافظ دور برگ‌ها",
    body: "برگ‌های بزرگ با پوشش نرم مهار می‌شوند تا در کارتن له نشوند و فرم گیاه حفظ شود.",
  },
  {
    title: "تحویل و پیگیری",
    body: "روش و هزینه دقیق را سرور فروشگاه هنگام تسویه مشخص می‌کند؛ رسید و اطلاعات پیگیری سفارش در حساب مشتری در دسترس است.",
  },
];

function rowsOf(data) {
  if (Array.isArray(data)) return data;
  return data?.items || data?.methods || data?.locations || data?.pickupLocations || data?.data || [];
}

function rowTitle(row) {
  return row?.name || row?.title || row?.label || "بدون عنوان";
}

export default function Delivery() {
  // Same keys and raw response shape as Checkout, which shares this cache.
  const methodsQuery = useQuery({ queryKey: ["nursery-delivery-methods"], queryFn: listDeliveryMethods });
  const pickupsQuery = useQuery({ queryKey: ["nursery-pickup-locations"], queryFn: listPickupLocations });
  const methods = rowsOf(methodsQuery.data);
  const pickups = rowsOf(pickupsQuery.data);

  return (
    <>
      <SeoHead
        title="ارسال و تحویل گیاه | روش‌ها و نقاط تحویل جوانه‌زار"
        description="روش‌های ارسال و تحویل حضوری جوانه‌زار از سرور فروشگاه خوانده می‌شود؛ هزینه نهایی هنگام تسویه مشخص می‌شود و نحوه بسته‌بندی ایمن گیاه را بخوانید."
        ogImage={image("greenhouse-hero", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "ارسال و تحویل" }]} />

      <section className="nur-dotwash">
        <div className="container-max px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <h1 className="max-w-3xl font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
            گیاه سالم می‌رسد، اگر درست بسته‌بندی شود
          </h1>
          <p className="max-w-2xl pt-5 text-lg leading-9 text-muted-foreground">
            هزینه، زمان و روش ارسال را سرور فروشگاه بر اساس مقصد و سبد خرید شما مشخص می‌کند. روش‌های فعال و نقاط تحویل حضوری همین‌جا از سرور خوانده می‌شوند تا همیشه به‌روز بمانند.
          </p>
        </div>
      </section>

      <section aria-labelledby="methods-title" className="container-max px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="methods-title" className="flex items-center gap-2 font-heading text-3xl font-bold">
          <Truck className="size-7 text-primary" aria-hidden />
          روش‌های ارسال فعال
        </h2>
        <div className="pt-7">
          {methodsQuery.isLoading ? (
            <p role="status" aria-busy="true" className="text-muted-foreground">در حال دریافت روش‌های ارسال از سرور فروشگاه…</p>
          ) : methodsQuery.error ? (
            <ErrorState error={methodsQuery.error} onRetry={() => methodsQuery.refetch()} />
          ) : methods.length === 0 ? (
            <EmptyState
              title="هنوز روش ارسالی در فروشگاه فعال نشده است"
              body="صاحب فروشگاه روش‌های ارسال و تحویل حضوری را در افزونه تحویل ثبت می‌کند. پس از فعال‌شدن، هزینه و زمان هر روش هنگام تسویه نمایش داده می‌شود."
              action={<Link to="/contact" className="font-bold text-primary underline underline-offset-4">پرسش درباره تحویل از فروشگاه</Link>}
            />
          ) : (
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {methods.map((method, i) => (
                <li key={method._id || method.id || i} className="rounded-surface border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-heading text-xl font-bold">{rowTitle(method)}</h3>
                  <p className="pt-1 text-sm font-medium text-primary">
                    {KIND_LABELS[method.kind] || method.kind || "روش ارسال فروشگاه"}
                  </p>
                  {method.description ? <p className="pt-3 text-sm leading-8 text-muted-foreground">{method.description}</p> : null}
                  <dl className="grid gap-2 pt-4 text-sm leading-7">
                    {Number.isFinite(Number(method.cost)) && method.cost !== null && method.cost !== "" ? (
                      <div className="flex justify-between gap-3"><dt className="text-muted-foreground">هزینه پایه</dt><dd className="font-bold">{formatMoney(method.cost, method.currency)}</dd></div>
                    ) : null}
                    {method.etaDays ? (
                      <div className="flex justify-between gap-3"><dt className="text-muted-foreground">زمان تقریبی</dt><dd className="font-bold">{faNum(method.etaDays)} روز</dd></div>
                    ) : null}
                    {method.carrier || method.service ? (
                      <div className="flex justify-between gap-3"><dt className="text-muted-foreground">حامل</dt><dd className="font-bold">{method.carrier || method.service}</dd></div>
                    ) : null}
                  </dl>
                  <p className="pt-4 text-xs leading-6 text-muted-foreground">مبلغ نهایی پس از انتخاب مقصد در سبد خرید محاسبه می‌شود.</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="pickup-title" className="border-y border-border bg-card">
        <div className="container-max px-4 py-12 sm:px-6 lg:px-8">
          <h2 id="pickup-title" className="flex items-center gap-2 font-heading text-3xl font-bold">
            <MapPin className="size-7 text-primary" aria-hidden />
            نقاط تحویل حضوری
          </h2>
          <div className="pt-7">
            {pickupsQuery.isLoading ? (
              <p role="status" aria-busy="true" className="text-muted-foreground">در حال دریافت نقاط تحویل…</p>
            ) : pickupsQuery.error ? (
              <ErrorState error={pickupsQuery.error} onRetry={() => pickupsQuery.refetch()} />
            ) : pickups.length === 0 ? (
              <p className="leading-8 text-muted-foreground">
                نقطه تحویل حضوری ثبت‌شده‌ای در سرور نیست. اگر تحویل حضوری برایتان مهم است، پیش از خرید از صفحه تماس هماهنگ کنید تا موجودی و ساعت تحویل را تأیید کنیم.
              </p>
            ) : (
              <ul className="grid gap-4 md:grid-cols-2">
                {pickups.map((point, i) => (
                  <li key={point._id || point.id || i} className="rounded-2xl border border-border bg-background p-5">
                    <h3 className="font-heading text-lg font-bold">{rowTitle(point)}</h3>
                    {[point.address, point.line1, point.city, point.province].filter(Boolean).length ? (
                      <p className="pt-2 leading-8 text-muted-foreground">
                        {[point.address, point.line1, point.city, point.province].filter(Boolean).join("، ")}
                      </p>
                    ) : null}
                    {point.hours ? <p className="pt-1 leading-8 text-muted-foreground">ساعت تحویل: {point.hours}</p> : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="packing-title" className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="packing-title" className="flex items-center gap-2 font-heading text-3xl font-bold sm:text-4xl">
          <PackageCheck className="size-8 text-primary" aria-hidden />
          گیاه چطور برای مسیر آماده می‌شود؟
        </h2>
        <ol className="grid gap-5 pt-10 md:grid-cols-2 xl:grid-cols-4">
          {PACKING_STEPS.map((step, i) => (
            <li key={step.title} className="rounded-surface border border-border bg-card p-6 shadow-sm">
              <span className="grid size-10 place-items-center rounded-full bg-brand-100 font-heading text-lg font-bold text-brand-900" aria-hidden>{faNum(i + 1)}</span>
              <h3 className="pt-4 font-heading text-lg font-bold">{step.title}</h3>
              <p className="pt-2 text-sm leading-8 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="nur-bandwash mt-12 grid items-center gap-8 rounded-surface border border-border bg-card p-8 sm:p-10 lg:grid-cols-2">
          <div>
            <h3 className="font-heading text-2xl font-bold">روز رسیدن گیاه چه کار کنم؟</h3>
            <ul className="grid gap-3 pt-4 leading-8">
              <li className="flex gap-3"><PackageCheck className="mt-1.5 size-5 shrink-0 text-primary" aria-hidden />کارتن را همان روز باز کنید و گیاه را از پوشش محافظ بیرون بیاورید.</li>
              <li className="flex gap-3"><PackageCheck className="mt-1.5 size-5 shrink-0 text-primary" aria-hidden />چند روز در جای سایه‌روشن بگذارید تا به نور و هوای خانه عادت کند.</li>
              <li className="flex gap-3"><PackageCheck className="mt-1.5 size-5 shrink-0 text-primary" aria-hidden />تا ریشه آرام نگرفته، کوددهی و تعویض گلدان نکنید.</li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/faq" className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              پرسش‌های متداول ارسال
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
            <Link to="/guides/watering-basics" className="rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              راهنمای روزهای اول گیاه
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
