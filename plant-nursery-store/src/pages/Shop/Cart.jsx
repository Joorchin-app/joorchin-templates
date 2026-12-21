import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBasket, TicketPercent, Trash2 } from "lucide-react";
import {
  applyCoupon,
  APP_ID,
  clearCart,
  getCart,
  removeCoupon,
  removeFromCart,
  updateCartItem,
} from "@/api/plugins/ecommerce";
import { EmptyState, ErrorState, LoadingState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { image } from "@/lib/images";
import { formatMoney } from "@/lib/money";
import { faNum } from "@/lib/nursery-ui";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const CART_KEY = ["nursery-cart"];

function SummaryRow({ label, value, strong = false }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <span className={strong ? "font-heading font-bold" : "text-muted-foreground"}>{label}</span>
      <span className={strong ? "font-heading text-lg font-bold text-primary" : ""}>{value}</span>
    </div>
  );
}

export default function Cart() {
  const queryClient = useQueryClient();
  const [coupon, setCoupon] = useState("");
  const [notice, setNotice] = useState("");

  const cartQuery = useQuery({
    queryKey: CART_KEY,
    queryFn: getCart,
    enabled: Boolean(APP_ID),
    retry: false,
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: CART_KEY });

  const updateQty = useMutation({
    mutationFn: ({ lineId, qty }) => updateCartItem(lineId, qty),
    onSuccess: invalidate,
    onError: (error) => setNotice(error instanceof Error && error.message ? error.message : "تغییر تعداد انجام نشد."),
  });
  const removeItem = useMutation({
    mutationFn: (lineId) => removeFromCart(lineId),
    onSuccess: invalidate,
    onError: (error) => setNotice(error instanceof Error && error.message ? error.message : "حذف کالا انجام نشد."),
  });
  const clear = useMutation({
    mutationFn: () => clearCart(),
    onSuccess: invalidate,
    onError: (error) => setNotice(error instanceof Error && error.message ? error.message : "خالی کردن سبد انجام نشد."),
  });
  const applyCouponMutation = useMutation({
    mutationFn: (code) => applyCoupon(code),
    onSuccess: () => {
      setCoupon("");
      setNotice("کد تخفیف اعمال شد؛ مبلغ نهایی هنگام تسویه مشخص می‌شود.");
      invalidate();
    },
    onError: (error) =>
      setNotice(error instanceof Error && error.message ? error.message : "این کد تخفیف معتبر نیست یا منقضی شده است."),
  });
  const removeCouponMutation = useMutation({
    mutationFn: () => removeCoupon(),
    onSuccess: () => {
      setNotice("کد تخفیف حذف شد.");
      invalidate();
    },
    onError: (error) => setNotice(error instanceof Error && error.message ? error.message : "حذف کد تخفیف انجام نشد."),
  });

  const cart = cartQuery.data;
  const items = Array.isArray(cart?.items) ? cart.items : [];
  const currency = cart?.currency;
  const busy = updateQty.isPending || removeItem.isPending || clear.isPending;

  return (
    <>
      <SeoHead
        title="سبد خرید | جوانه‌زار"
        description="سبد خرید فروشگاه جوانه‌زار؛ تعداد گیاهان، کد تخفیف و مبلغ نهایی را پیش از تسویه بررسی کنید."
      />
      <BreadcrumbSeo
        trail={[
          { name: "خانه", url: "/" },
          { name: "فروشگاه", url: "/shop" },
          { name: "سبد خرید" },
        ]}
      />

      <section className="container-max px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h1 className="font-heading text-3xl font-bold leading-snug sm:text-4xl">سبد خرید شما</h1>
        <p className="max-w-2xl pt-4 leading-8 text-muted-foreground">
          قیمت‌ها از سرور فروشگاه می‌آیند و مبلغ نهایی — شامل مالیات و هزینه ارسال — هنگام تسویه محاسبه می‌شود.
        </p>

        <div className="pt-8">
          {!APP_ID ? (
            <EmptyState
              title="سبد خرید در حالت پیش‌نمایش در دسترس نیست"
              body="در این پیش‌نمایش اتصال به فروشگاه فعال نیست. پس از انتشار سایت، سبد خرید واقعی اینجا کار می‌کند؛ تا آن زمان می‌توانید گیاهان فروشگاه را ببینید."
              action={
                <Link to="/shop" className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  مشاهده فروشگاه
                  <ArrowLeft className="size-4" aria-hidden />
                </Link>
              }
            />
          ) : cartQuery.isLoading ? (
            <LoadingState label="در حال بارگذاری سبد خرید…" />
          ) : cartQuery.isError ? (
            <ErrorState error={cartQuery.error} onRetry={() => cartQuery.refetch()} />
          ) : items.length === 0 ? (
            <EmptyState
              title="سبد خرید شما خالی است"
              body="گیاهی انتخاب نکرده‌اید. از فروشگاه شروع کنید؛ برای هر گیاه اندازه مناسب و راهنمای نور و آبیاری را کنار محصول می‌بینید."
              action={
                <Link to="/shop/products" className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <ShoppingBasket className="size-5" aria-hidden />
                  رفتن به فروشگاه
                </Link>
              }
            />
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
              <div>
                <ul className="grid gap-4">
                  {items.map((item) => {
                    const lineId = item.lineId;
                    const maxQty = Number(item.maxQty) > 0 ? Number(item.maxQty) : undefined;
                    return (
                      <li key={lineId} className="flex gap-4 rounded-surface border border-border bg-card p-4 sm:gap-5 sm:p-5">
                        <img
                          src={item.image || image("pots-shelf", { width: 300, format: "webp" })}
                          alt={item.title || "محصول سبد خرید"}
                          width="300"
                          height="225"
                          loading="lazy"
                          className="aspect-[4/3] w-24 shrink-0 rounded-card object-cover sm:w-32"
                        />
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <div className="flex items-start justify-between gap-3">
                            <Link
                              to={`/shop/product-detail/${encodeURIComponent(item.productId || "")}`}
                              className="rounded-sm font-heading text-base font-bold leading-7 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {item.title || "گیاه بدون عنوان"}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem.mutate(lineId)}
                              disabled={busy}
                              aria-label={`حذف ${item.title || "کالا"} از سبد`}
                              className="grid size-9 shrink-0 place-items-center rounded-full text-state-error-ink transition hover:bg-subtle disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Trash2 className="size-4" aria-hidden />
                            </button>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {formatMoney(item.unitPrice, currency)} برای هر عدد
                          </p>
                          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                            <div className="flex items-center rounded-pill border border-input" role="group" aria-label={`تعداد ${item.title || ""}`}>
                              <button
                                type="button"
                                onClick={() => updateQty.mutate({ lineId, qty: Math.max(1, Number(item.qty) - 1) })}
                                disabled={busy || Number(item.qty) <= 1}
                                aria-label="کم کردن تعداد"
                                className="grid size-9 place-items-center rounded-full transition hover:bg-subtle disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <Minus className="size-4" aria-hidden />
                              </button>
                              <span aria-live="polite" className="min-w-7 text-center text-sm font-bold">{faNum(item.qty)}</span>
                              <button
                                type="button"
                                onClick={() => updateQty.mutate({ lineId, qty: Number(item.qty) + 1 })}
                                disabled={busy || (maxQty !== undefined && Number(item.qty) >= maxQty)}
                                aria-label="زیاد کردن تعداد"
                                className="grid size-9 place-items-center rounded-full transition hover:bg-subtle disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <Plus className="size-4" aria-hidden />
                              </button>
                            </div>
                            <p className="font-heading font-bold text-primary">{formatMoney(item.lineTotal, currency)}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
                  <p className="text-sm text-muted-foreground">{faNum(items.length)} نوع کالا در سبد است.</p>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => clear.mutate()}
                    disabled={busy}
                    className="text-state-error-ink hover:bg-subtle"
                  >
                    خالی کردن سبد
                  </Button>
                </div>
              </div>

              <aside aria-label="خلاصه سبد خرید" className="grid content-start gap-5">
                <div className="rounded-surface border border-border bg-card p-6">
                  <h2 className="font-heading text-xl font-bold">خلاصه خرید</h2>
                  <div className="pt-4">
                    <SummaryRow label="جمع اقلام" value={formatMoney(cart.subtotal, currency)} />
                    {Number(cart.discount) > 0 ? (
                      <SummaryRow label="تخفیف" value={`− ${formatMoney(cart.discount, currency)}`} />
                    ) : null}
                    <SummaryRow label="مالیات" value={formatMoney(cart.tax, currency)} />
                    <SummaryRow
                      label="هزینه ارسال"
                      value={Number(cart.shippingCost) > 0 ? formatMoney(cart.shippingCost, currency) : "هنگام تسویه"}
                    />
                    <div className="border-t border-border pt-2">
                      <SummaryRow label="قابل پرداخت فعلاً" value={formatMoney(cart.total, currency)} strong />
                    </div>
                  </div>
                  <p className="pt-2 text-xs leading-6 text-muted-foreground">
                    هزینه ارسال و مبلغ نهایی در صفحه تسویه بر اساس روش ارسال انتخابی شما قطعی می‌شود.
                  </p>
                </div>

                <div className="rounded-surface border border-border bg-card p-6">
                  <h2 className="flex items-center gap-2 font-heading text-lg font-bold">
                    <TicketPercent className="size-5 text-primary" aria-hidden />
                    کد تخفیف
                  </h2>
                  {cart.couponCode ? (
                    <div className="flex items-center justify-between gap-3 pt-4">
                      <span className="rounded-pill bg-brand-100 px-4 py-1.5 text-sm font-bold text-brand-950" dir="ltr">
                        {cart.couponCode}
                      </span>
                      <Button type="button" variant="outline" size="sm" className="rounded-pill" disabled={removeCouponMutation.isPending} onClick={() => removeCouponMutation.mutate()}>
                        حذف کد
                      </Button>
                    </div>
                  ) : (
                    <form
                      className="flex gap-2 pt-4"
                      onSubmit={(event) => {
                        event.preventDefault();
                        const code = coupon.trim();
                        if (code) applyCouponMutation.mutate(code);
                      }}
                    >
                      <label htmlFor="cart-coupon" className="sr-only">کد تخفیف</label>
                      <Input
                        id="cart-coupon"
                        value={coupon}
                        onChange={(event) => setCoupon(event.target.value)}
                        placeholder="کد تخفیف را وارد کنید"
                        dir="ltr"
                        className="h-11 rounded-pill text-left"
                      />
                      <Button type="submit" disabled={!coupon.trim() || applyCouponMutation.isPending} className="h-11 shrink-0 rounded-pill px-5">
                        اعمال
                      </Button>
                    </form>
                  )}
                </div>

                {notice ? (
                  <p role="status" className="rounded-2xl border border-border bg-surface-2 px-4 py-3 text-sm leading-7 text-muted-foreground">
                    {notice}
                  </p>
                ) : null}

                <Link
                  to="/shop/checkout"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-pill bg-primary px-8 py-3.5 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  ادامه و تسویه خرید
                  <ArrowLeft className="size-5" aria-hidden />
                </Link>
                <Link to="/shop/products" className="text-center text-sm font-bold text-primary underline underline-offset-4 hover:no-underline">
                  ادامه خرید از فروشگاه
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
