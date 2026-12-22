import { Link, useLocation, useSearchParams } from "react-router-dom";
import { AlertCircle, CheckCircle2, Clock3, Landmark, Loader2, PackageCheck, XCircle } from "lucide-react";
import { APP_ID, SHOP_ROUTES, useOrderPaymentResult } from "@/api/plugins/ecommerce";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { faNum, pluginPath } from "@/lib/nursery-ui";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

function orderTotal(order) {
  const amount = order?.total ?? order?.amount ?? order?.payable;
  return amount === undefined || amount === null ? null : formatMoney(amount, order?.currency);
}

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  // Set by Checkout when an online order came back without a usable gateway URL.
  const paymentNotStarted = Boolean(useLocation().state?.paymentNotStarted);
  const orderId = searchParams.get("orderId") || searchParams.get("order_id") || "";
  const result = useOrderPaymentResult({ orderId });
  const order = result.order;
  const items = Array.isArray(order?.items) ? order.items : [];
  const authority =
    order?.authority || order?.payment?.authority || order?.manualPayment?.authority || order?.cardToCard?.authority || "";
  const isCardToCard = Boolean(authority) && !result.sandbox;

  return (
    <>
      <SeoHead
        title="نتیجه سفارش | جوانه‌زار"
        description="وضعیت سفارش فروشگاه جوانه‌زار؛ پرداخت و کد پیگیری سفارش شما."
      />
      <BreadcrumbSeo
        trail={[
          { name: "خانه", url: "/" },
          { name: "فروشگاه", url: "/shop" },
          { name: "نتیجه سفارش" },
        ]}
      />

      <section className="container-max px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-2xl">
          {paymentNotStarted && result.state !== "paid" ? (
            <p role="alert" className="mb-6 rounded-2xl border border-border bg-card px-5 py-4 text-sm leading-7 text-state-warning-ink">
              سفارش ثبت شد، اما نشانی درگاه پرداخت از فروشگاه دریافت نشد و پرداختی انجام نشده است. وضعیت سفارش را بررسی کنید و اگر دکمه پرداخت در دسترس نیست، با ما تماس بگیرید.
            </p>
          ) : null}
          {!APP_ID ? (
            <div className="rounded-surface border border-border bg-card px-6 py-10 text-center">
              <PackageCheck className="mx-auto size-10 text-primary" aria-hidden />
              <h1 className="pt-4 font-heading text-2xl font-bold">نتیجه سفارش در پیش‌نمایش</h1>
              <p className="pt-3 leading-8 text-muted-foreground">
                در این پیش‌نمایش اتصال به فروشگاه فعال نیست. پس از انتشار سایت، وضعیت پرداخت و سفارش شما همین‌جا نمایش داده می‌شود.
              </p>
            </div>
          ) : !orderId ? (
            <div className="rounded-surface border border-border bg-card px-6 py-10 text-center">
              <PackageCheck className="mx-auto size-10 text-primary" aria-hidden />
              <h1 className="pt-4 font-heading text-2xl font-bold">کد سفارشی دریافت نشد</h1>
              <p className="pt-3 leading-8 text-muted-foreground">
                اگر سفارشی ثبت کرده‌اید، چند دقیقه صبر کنید و سفارش‌های خود را از بخش حساب کاربری بررسی کنید؛ پیامک تأیید سفارش هم برایتان ارسال می‌شود.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-6">
                <a href={pluginPath(SHOP_ROUTES.account)} className="inline-flex items-center rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  مشاهده سفارش‌ها در حساب من
                </a>
                <Link to="/shop" className="inline-flex items-center rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  بازگشت به فروشگاه
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-surface border border-border bg-card px-6 py-10 sm:px-10">
              {result.state === "checking" ? (
                <div className="text-center">
                  <Loader2 className="mx-auto size-10 animate-spin text-primary" aria-hidden />
                  <h1 className="pt-4 font-heading text-2xl font-bold">در حال بررسی نتیجه پرداخت…</h1>
                  <p className="pt-3 leading-8 text-muted-foreground">
                    لطفاً صفحه را نبندید؛ نتیجه پرداخت از بانک دریافت و با سفارش شما تطبیق داده می‌شود.
                  </p>
                </div>
              ) : result.state === "paid" ? (
                <div className="text-center">
                  <CheckCircle2 className="mx-auto size-12 text-state-success-ink" aria-hidden />
                  <h1 className="pt-4 font-heading text-2xl font-bold">پرداخت سفارش انجام شد</h1>
                  <p className="pt-3 leading-8 text-muted-foreground">
                    سفارش شما ثبت و آماده آماده‌سازی است. کد پیگیری سفارش برایتان پیامک می‌شود و از بخش حساب کاربری هم قابل مشاهده است.
                  </p>
                  {result.sandbox ? (
                    <p className="pt-2 text-sm font-bold text-state-warning-ink">این پرداخت آزمایشی بوده است.</p>
                  ) : null}
                </div>
              ) : result.state === "pending" ? (
                <div className="text-center">
                  <Clock3 className="mx-auto size-12 text-state-warning-ink" aria-hidden />
                  <h1 className="pt-4 font-heading text-2xl font-bold">سفارش ثبت شد و پرداخت آن در انتظار تکمیل است</h1>
                  <p className="pt-3 leading-8 text-muted-foreground">
                    اگر پرداخت را تازه انجام داده‌اید، چند لحظه صبر کنید و وضعیت را تازه کنید. اگر مبلغ از حساب کسر شده ولی سفارش پرداخت‌شده نیست، پیش از پرداخت مجدد با ما تماس بگیرید.
                  </p>
                  {isCardToCard ? (
                    <p className="pt-2 text-sm leading-7 text-muted-foreground">
                      برای سفارش کارت‌به‌کارت، اطلاعات حساب مقصد و بارگذاری رسید در صفحه پرداخت سفارش آمده است.
                    </p>
                  ) : null}
                </div>
              ) : result.state === "cancelled" ? (
                <div className="text-center">
                  <XCircle className="mx-auto size-12 text-state-warning-ink" aria-hidden />
                  <h1 className="pt-4 font-heading text-2xl font-bold">پرداخت لغو شد</h1>
                  <p className="pt-3 leading-8 text-muted-foreground">
                    پرداخت این سفارش لغو شده و سفارش هنوز پرداخت نشده است. اگر مبلغی از حساب شما کسر شده، پیش از پرداخت مجدد با ما تماس بگیرید.
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <AlertCircle className="mx-auto size-12 text-state-error-ink" aria-hidden />
                  <h1 className="pt-4 font-heading text-2xl font-bold">پرداخت این سفارش کامل نشد</h1>
                  <p className="pt-3 leading-8 text-muted-foreground">
                    {result.message || "پرداخت در درگاه بانکی ناموفق بوده است. سفارش هنوز قطعی نشده؛ می‌توانید دوباره پرداخت کنید یا مبلغ پرداخت قبلی را بررسی کنید."}
                  </p>
                </div>
              )}

              {order ? (
                <dl className="grid gap-3 border-t border-border pt-6 text-center sm:grid-cols-3 sm:text-start">
                  <div>
                    <dt className="text-sm text-muted-foreground">کد سفارش</dt>
                    <dd className="pt-1 font-bold" dir="ltr">{order._id || order.id || result.orderId}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">مبلغ سفارش</dt>
                    <dd className="pt-1 font-bold">{orderTotal(order) || "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">اقلام</dt>
                    <dd className="pt-1 font-bold">{items.length ? `${faNum(items.length)} نوع کالا` : "—"}</dd>
                  </div>
                </dl>
              ) : null}

              {result.message && result.state !== "failed" ? (
                <p role="status" className="pt-4 text-center text-sm leading-7 text-muted-foreground">{result.message}</p>
              ) : null}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-8">
                {result.state === "pending" ? (
                  <>
                    <Button type="button" variant="outline" className="rounded-pill" onClick={() => result.refresh()}>
                      بررسی دوباره وضعیت
                    </Button>
                    {isCardToCard ? (
                      <a
                        href={pluginPath(SHOP_ROUTES.cardToCard.replace(":authority", encodeURIComponent(authority)))}
                        className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Landmark className="size-5" aria-hidden />
                        مشاهده اطلاعات کارت‌به‌کارت
                      </a>
                    ) : (
                      <Button type="button" className="rounded-pill px-6" onClick={() => result.retry()}>
                        تلاش دوباره برای پرداخت
                      </Button>
                    )}
                  </>
                ) : null}
                {result.state === "failed" || (result.state === "cancelled" && order?.status === "pending") ? (
                  <Button type="button" className="rounded-pill px-6" onClick={() => result.retry()}>
                    پرداخت دوباره سفارش
                  </Button>
                ) : null}
                <a href={pluginPath(SHOP_ROUTES.account)} className="inline-flex items-center rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  پیگیری سفارش در حساب من
                </a>
                <Link to="/shop" className="inline-flex items-center rounded-pill px-2 py-3 text-sm font-bold text-primary underline underline-offset-4 hover:no-underline">
                  ادامه خرید از فروشگاه
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
