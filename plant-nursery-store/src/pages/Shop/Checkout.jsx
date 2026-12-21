import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { BadgeCheck, Banknote, CreditCard, Landmark, MapPin, ShoppingBasket, Truck } from "lucide-react";
import { normalizeIranianMobile } from "@/api/auth";
import { listDeliveryMethods, listPickupLocations } from "@/api/plugins/delivery";
import {
  APP_ID,
  checkout,
  getCart,
  paymentRedirectOf,
  redirectToPayment,
  useAddresses,
  useCheckoutPaymentMethods,
  useShippingLocations,
} from "@/api/plugins/ecommerce";
import { EmptyState, ErrorState, LoadingState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatMoney } from "@/lib/money";
import { faNum } from "@/lib/nursery-ui";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const EMPTY_FLAGS = {};

function rowsOf(data) {
  if (Array.isArray(data)) return data;
  return data?.items || data?.data || data?.results || [];
}

const fieldClass = "h-12 rounded-control border-input bg-background px-4 focus-visible:ring-2 focus-visible:ring-ring";
const labelClass = "grid gap-1.5 text-sm font-medium";

export default function Checkout() {
  const navigate = useNavigate();
  const [addressMode, setAddressMode] = useState("saved");
  const [addressId, setAddressId] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    province: "",
    city: "",
    line1: "",
    building: "",
    postalCode: "",
  });
  const [deliveryChoice, setDeliveryChoice] = useState(""); // "method:<id>" | "pickup:<id>"
  const [paymentMethod, setPaymentMethod] = useState("");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const cartQuery = useQuery({ queryKey: ["nursery-cart"], queryFn: getCart, enabled: Boolean(APP_ID), retry: false });
  const addressesQuery = useAddresses({ enabled: Boolean(APP_ID) });
  const methodsQuery = useCheckoutPaymentMethods({ enabled: Boolean(APP_ID) });
  const locationsQuery = useShippingLocations();
  const deliveryQuery = useQuery({
    queryKey: ["nursery-delivery-methods"],
    queryFn: listDeliveryMethods,
    enabled: Boolean(APP_ID),
  });
  const pickupsQuery = useQuery({
    queryKey: ["nursery-pickup-locations"],
    queryFn: listPickupLocations,
    enabled: Boolean(APP_ID),
  });

  const cart = cartQuery.data;
  const items = Array.isArray(cart?.items) ? cart.items : [];
  const currency = cart?.currency;
  const savedAddresses = rowsOf(addressesQuery.data);
  const provinces = locationsQuery.data?.provinces || [];
  const cities = provinces.find((row) => row.fa === form.province)?.cities || [];
  const deliveryMethods = rowsOf(deliveryQuery.data);
  const pickups = rowsOf(pickupsQuery.data);
  const paymentFlags = methodsQuery.data || EMPTY_FLAGS;

  const paymentOptions = useMemo(
    () =>
      [
        paymentFlags.online
          ? { value: "online", label: "پرداخت آنلاین با درگاه بانکی", hint: "پس از ثبت سفارش، به درگاه امن بانک منتقل می‌شوید.", icon: <CreditCard className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden /> }
          : null,
        paymentFlags.cod
          ? { value: "cod", label: "پرداخت در محل تحویل", hint: "هزینه را هنگام تحویل گیاه پرداخت می‌کنید.", icon: <Banknote className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden /> }
          : null,
        paymentFlags.cardtocard
          ? { value: "cardtocard", label: "کارت‌به‌کارت", hint: "پس از ثبت سفارش، اطلاعات کارت و رسید پرداخت نمایش داده می‌شود.", icon: <Landmark className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden /> }
          : null,
      ].filter(Boolean),
    [paymentFlags],
  );

  const effectiveAddressId = addressId || savedAddresses.find((row) => row.isDefault)?._id || savedAddresses[0]?._id || "";

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value, ...(key === "province" ? { city: "" } : {}) }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice("");

    if (!paymentMethod) {
      setNotice("روش پرداخت را انتخاب کنید.");
      return;
    }

    let payload = { paymentMethod };
    if (deliveryChoice.startsWith("method:")) payload.shippingMethodId = deliveryChoice.slice(7);
    if (deliveryChoice.startsWith("pickup:")) payload.pickupLocationId = deliveryChoice.slice(7);

    if (deliveryChoice.startsWith("pickup:")) {
      // Pickup needs no street address; the customer block still helps the shop.
      const name = form.name.trim();
      const phone = normalizeIranianMobile(form.phone);
      if (name) payload.customer = { name, phone: phone || form.phone.trim() };
    } else if (addressMode === "saved" && effectiveAddressId) {
      payload.addressId = effectiveAddressId;
      const saved = savedAddresses.find((row) => row._id === effectiveAddressId);
      if (saved) payload.customer = { name: saved.name || "", phone: saved.phone || "" };
    } else {
      const phone = normalizeIranianMobile(form.phone);
      if (!form.name.trim()) return setNotice("نام تحویل‌گیرنده را وارد کنید.");
      if (!phone) return setNotice("شماره موبایل معتبر نیست؛ شماره ۱۱ رقمی با ۰۹ را وارد کنید.");
      if (!form.province.trim()) return setNotice("استان را انتخاب کنید.");
      if (!form.city.trim()) return setNotice("شهر را انتخاب یا وارد کنید.");
      if (!form.line1.trim()) return setNotice("نشانی کامل را وارد کنید.");
      payload.customer = { name: form.name.trim(), phone };
      payload.address = {
        name: form.name.trim(),
        phone,
        province: form.province.trim(),
        city: form.city.trim(),
        line1: form.line1.trim(),
        building: form.building.trim() || undefined,
        postalCode: form.postalCode.trim() || undefined,
      };
    }

    setSubmitting(true);
    try {
      const order = await checkout(payload);
      if (paymentMethod === "online" && (paymentRedirectOf(order) || order.paymentUrl)) {
        redirectToPayment(order);
        return;
      }
      navigate(`/shop/order-success?orderId=${encodeURIComponent(order?.orderId || "")}`, { replace: true });
    } catch (error) {
      setNotice(
        error instanceof Error && error.message
          ? error.message
          : "ثبت سفارش انجام نشد. دوباره تلاش کنید؛ اگر مبلغی از حساب کسر شده، پیش از پرداخت مجدد با ما تماس بگیرید.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SeoHead
        title="تسویه خرید | جوانه‌زار"
        description="تکمیل خرید از فروشگاه جوانه‌زار؛ نشانی تحویل، روش ارسال و پرداخت امن آنلاین، مبلغ نهایی توسط سرور فروشگاه محاسبه می‌شود."
      />
      <BreadcrumbSeo
        trail={[
          { name: "خانه", url: "/" },
          { name: "فروشگاه", url: "/shop" },
          { name: "سبد خرید", url: "/shop/cart" },
          { name: "تسویه خرید" },
        ]}
      />

      <section className="container-max px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h1 className="font-heading text-3xl font-bold leading-snug sm:text-4xl">تکمیل خرید</h1>
        <p className="max-w-2xl pt-4 leading-8 text-muted-foreground">
          نشانی، روش تحویل و پرداخت را انتخاب کنید. موجودی و قیمت نهایی هنگام ثبت سفارش توسط سرور فروشگاه بررسی و قطعی می‌شود.
        </p>

        <div className="pt-8">
          {!APP_ID ? (
            <EmptyState
              title="تسویه در حالت پیش‌نمایش فعال نیست"
              body="در این پیش‌نمایش اتصال به فروشگاه برقرار نیست. پس از انتشار سایت، تسویه واقعی با درگاه پرداخت همین‌جا انجام می‌شود."
              action={
                <Link to="/shop" className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  مشاهده فروشگاه
                </Link>
              }
            />
          ) : cartQuery.isLoading ? (
            <LoadingState label="در حال آماده‌سازی تسویه…" />
          ) : cartQuery.isError ? (
            <ErrorState error={cartQuery.error} onRetry={() => cartQuery.refetch()} />
          ) : items.length === 0 ? (
            <EmptyState
              title="سبد خرید خالی است"
              body="برای تسویه ابتدا گیاه یا ملزومات موردنظرتان را به سبد اضافه کنید."
              action={
                <Link to="/shop/products" className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <ShoppingBasket className="size-5" aria-hidden />
                  رفتن به فروشگاه
                </Link>
              }
            />
          ) : (
            <form onSubmit={handleSubmit} className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">
              <div className="grid gap-8">
                <fieldset className="rounded-surface border border-border bg-card p-6">
                  <legend className="flex items-center gap-2 px-1 font-heading text-xl font-bold">
                    <MapPin className="size-5 text-primary" aria-hidden />
                    نشانی و تحویل‌گیرنده
                  </legend>

                  {deliveryChoice.startsWith("pickup:") ? (
                    <p className="pt-3 text-sm leading-7 text-muted-foreground">
                      تحویل از محل انتخاب شده است و نیازی به نشانی نیست. نام و موبایل تحویل‌گیرنده را بنویسید تا محل تحویل با شما هماهنگ کند؛ این دو فیلد اختیاری هستند.
                    </p>
                  ) : savedAddresses.length > 0 ? (
                    <>
                      <div className="flex gap-2 pt-4" role="radiogroup" aria-label="انتخاب نشانی">
                        <button
                          type="button"
                          role="radio"
                          aria-checked={addressMode === "saved"}
                          onClick={() => setAddressMode("saved")}
                          className={`rounded-pill border px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${addressMode === "saved" ? "border-primary bg-primary text-primary-foreground" : "border-input hover:bg-subtle"}`}
                        >
                          نشانی‌های ذخیره‌شده
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={addressMode === "new"}
                          onClick={() => setAddressMode("new")}
                          className={`rounded-pill border px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${addressMode === "new" ? "border-primary bg-primary text-primary-foreground" : "border-input hover:bg-subtle"}`}
                        >
                          نشانی جدید
                        </button>
                      </div>

                      {addressMode === "saved" ? (
                        <ul className="grid gap-3 pt-5" role="radiogroup" aria-label="نشانی‌های شما">
                          {savedAddresses.map((row) => {
                            const id = row._id || row.id;
                            const selected = effectiveAddressId === id;
                            return (
                              <li key={id}>
                                <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${selected ? "border-primary bg-brand-50" : "border-border hover:bg-subtle"}`}>
                                  <input
                                    type="radio"
                                    name="saved-address"
                                    className="mt-1 size-4 accent-primary"
                                    checked={selected}
                                    onChange={() => setAddressId(id)}
                                  />
                                  <span>
                                    <span className="flex flex-wrap items-center gap-2 font-bold">
                                      {row.label || row.name || "نشانی"}
                                      {row.isDefault ? <span className="rounded-pill bg-brand-100 px-2.5 py-0.5 text-xs font-bold text-brand-950">پیش‌فرض</span> : null}
                                    </span>
                                    <span className="block pt-1 text-sm leading-7 text-muted-foreground">
                                      {[row.province, row.city, row.line1, row.building].filter(Boolean).join("، ")}
                                      {row.postalCode ? ` — کد پستی: ${row.postalCode}` : ""}
                                    </span>
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </>
                  ) : null}

                  {(addressMode === "new" || savedAddresses.length === 0) && !deliveryChoice.startsWith("pickup:") ? (
                    <div className="grid gap-4 pt-5 sm:grid-cols-2">
                      <label className={labelClass}>
                        نام و نام خانوادگی تحویل‌گیرنده
                        <Input value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="مثلاً سارا محمدی" className={fieldClass} autoComplete="name" />
                      </label>
                      <label className={labelClass}>
                        شماره موبایل
                        <Input value={form.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="۰۹۱۲…" inputMode="tel" dir="ltr" className={`${fieldClass} text-left`} autoComplete="tel" />
                      </label>
                      <label className={labelClass}>
                        استان
                        {provinces.length > 0 ? (
                          <select value={form.province} onChange={(e) => setField("province", e.target.value)} className={fieldClass}>
                            <option value="">انتخاب استان</option>
                            {provinces.map((row) => (
                              <option key={row.fa} value={row.fa}>{row.fa}</option>
                            ))}
                          </select>
                        ) : (
                          <Input value={form.province} onChange={(e) => setField("province", e.target.value)} placeholder="استان" className={fieldClass} />
                        )}
                      </label>
                      <label className={labelClass}>
                        شهر
                        {cities.length > 0 ? (
                          <select value={form.city} onChange={(e) => setField("city", e.target.value)} className={fieldClass}>
                            <option value="">انتخاب شهر</option>
                            {cities.map((city) => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                          </select>
                        ) : (
                          <Input value={form.city} onChange={(e) => setField("city", e.target.value)} placeholder="شهر" className={fieldClass} />
                        )}
                      </label>
                      <label className={`${labelClass} sm:col-span-2`}>
                        نشانی کامل
                        <Input value={form.line1} onChange={(e) => setField("line1", e.target.value)} placeholder="خیابان، کوچه، پلاک" className={fieldClass} autoComplete="street-address" />
                      </label>
                      <label className={labelClass}>
                        پلاک و واحد
                        <Input value={form.building} onChange={(e) => setField("building", e.target.value)} placeholder="اختیاری" className={fieldClass} />
                      </label>
                      <label className={labelClass}>
                        کد پستی ۱۰ رقمی
                        <Input value={form.postalCode} onChange={(e) => setField("postalCode", e.target.value)} placeholder="اختیاری" inputMode="numeric" dir="ltr" className={`${fieldClass} text-left`} />
                      </label>
                    </div>
                  ) : null}

                  {deliveryChoice.startsWith("pickup:") ? (
                    <div className="grid gap-4 pt-5 sm:grid-cols-2">
                      <label className={labelClass}>
                        نام تحویل‌گیرنده
                        <Input value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="اختیاری" className={fieldClass} autoComplete="name" />
                      </label>
                      <label className={labelClass}>
                        شماره موبایل
                        <Input value={form.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="اختیاری" inputMode="tel" dir="ltr" className={`${fieldClass} text-left`} autoComplete="tel" />
                      </label>
                    </div>
                  ) : null}
                </fieldset>

                <fieldset className="rounded-surface border border-border bg-card p-6">
                  <legend className="flex items-center gap-2 px-1 font-heading text-xl font-bold">
                    <Truck className="size-5 text-primary" aria-hidden />
                    روش ارسال یا تحویل
                  </legend>
                  {deliveryQuery.isLoading || pickupsQuery.isLoading ? (
                    <p className="pt-4 text-sm text-muted-foreground">در حال بارگذاری روش‌های ارسال…</p>
                  ) : deliveryMethods.length === 0 && pickups.length === 0 ? (
                    <p className="pt-4 text-sm leading-7 text-muted-foreground">
                      روش ارسال در فروشگاه تنظیم نشده است؛ فروشگاه هنگام ثبت سفارش، روش پیش‌فرض خود را اعمال می‌کند. اگر تحویل فوری لازم دارید، پس از سفارش با ما تماس بگیرید.
                    </p>
                  ) : (
                    <ul className="grid gap-3 pt-4">
                      {deliveryMethods.map((method) => {
                        const id = method._id || method.id;
                        const value = `method:${id}`;
                        return (
                          <li key={value}>
                            <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${deliveryChoice === value ? "border-primary bg-brand-50" : "border-border hover:bg-subtle"}`}>
                              <input type="radio" name="delivery" className="mt-1 size-4 accent-primary" checked={deliveryChoice === value} onChange={() => setDeliveryChoice(value)} />
                              <span className="flex-1">
                                <span className="flex flex-wrap items-center justify-between gap-2 font-bold">
                                  {method.name || method.kind || "ارسال فروشگاه"}
                                  <span className="text-sm text-primary">
                                    {Number.isFinite(Number(method.cost)) && method.cost !== null && method.cost !== ""
                                      ? formatMoney(method.cost, method.currency)
                                      : "هنگام تسویه"}
                                  </span>
                                </span>
                                {method.description ? <span className="block pt-1 text-sm leading-7 text-muted-foreground">{method.description}</span> : null}
                                <span className="block pt-1 text-xs text-muted-foreground">
                                  {[method.carrier || method.service, method.etaDays ? `${faNum(method.etaDays)} روز کاری` : ""].filter(Boolean).join(" · ")}
                                </span>
                              </span>
                            </label>
                          </li>
                        );
                      })}
                      {pickups.map((pickup) => {
                        const id = pickup._id || pickup.id;
                        const value = `pickup:${id}`;
                        const place = [pickup.city, pickup.address || pickup.line1].filter(Boolean).join("، ");
                        return (
                          <li key={value}>
                            <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${deliveryChoice === value ? "border-primary bg-brand-50" : "border-border hover:bg-subtle"}`}>
                              <input type="radio" name="delivery" className="mt-1 size-4 accent-primary" checked={deliveryChoice === value} onChange={() => setDeliveryChoice(value)} />
                              <span>
                                <span className="font-bold">تحویل از: {pickup.name || pickup.title || "محل فروشگاه"}</span>
                                {place ? <span className="block pt-1 text-sm leading-7 text-muted-foreground">{place}</span> : null}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </fieldset>

                <fieldset className="rounded-surface border border-border bg-card p-6">
                  <legend className="flex items-center gap-2 px-1 font-heading text-xl font-bold">
                    <BadgeCheck className="size-5 text-primary" aria-hidden />
                    روش پرداخت
                  </legend>
                  {methodsQuery.isLoading ? (
                    <p className="pt-4 text-sm text-muted-foreground">در حال بررسی روش‌های پرداخت فروشگاه…</p>
                  ) : methodsQuery.isError ? (
                    <div className="pt-4">
                      <p className="text-sm leading-7 text-state-error-ink">
                        وضعیت روش‌های پرداخت از فروشگاه دریافت نشد. دوباره تلاش کنید.
                      </p>
                      <Button type="button" variant="outline" className="mt-3 rounded-pill" onClick={() => methodsQuery.refetch()}>
                        تلاش دوباره
                      </Button>
                    </div>
                  ) : paymentOptions.length === 0 ? (
                    <p className="pt-4 text-sm leading-7 text-muted-foreground">
                      در حال حاضر روش پرداختی در فروشگاه فعال نشده است. لطفاً بعداً دوباره تلاش کنید یا برای ثبت سفارش با ما تماس بگیرید.
                    </p>
                  ) : (
                    <ul className="grid gap-3 pt-4">
                      {paymentOptions.map(({ value, label, hint, icon }) => (
                        <li key={value}>
                          <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${paymentMethod === value ? "border-primary bg-brand-50" : "border-border hover:bg-subtle"}`}>
                            <input type="radio" name="payment" className="mt-1 size-4 accent-primary" checked={paymentMethod === value} onChange={() => setPaymentMethod(value)} />
                            {icon}
                            <span>
                              <span className="font-bold">{label}</span>
                              <span className="block pt-1 text-sm leading-7 text-muted-foreground">{hint}</span>
                            </span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  )}
                </fieldset>

                {notice ? (
                  <p role="alert" className="rounded-2xl border border-destructive/40 bg-card px-5 py-4 text-sm leading-7 text-state-error-ink">
                    {notice}
                  </p>
                ) : null}
              </div>

              <aside aria-label="خلاصه سفارش" className="grid content-start gap-5 lg:sticky lg:top-28">
                <div className="rounded-surface border border-border bg-card p-6">
                  <h2 className="font-heading text-xl font-bold">سفارش شما</h2>
                  <ul className="grid gap-3 pt-4">
                    {items.map((item) => (
                      <li key={item.lineId} className="flex items-center justify-between gap-3 text-sm">
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{item.title}</span>
                          <span className="text-muted-foreground">{faNum(item.qty)} عدد</span>
                        </span>
                        <span className="shrink-0 font-bold">{formatMoney(item.lineTotal, currency)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid gap-1.5 border-t border-border pt-4 text-sm">
                    <p className="flex justify-between"><span className="text-muted-foreground">جمع اقلام</span><span>{formatMoney(cart.subtotal, currency)}</span></p>
                    {Number(cart.discount) > 0 ? (
                      <p className="flex justify-between"><span className="text-muted-foreground">تخفیف</span><span>− {formatMoney(cart.discount, currency)}</span></p>
                    ) : null}
                    <p className="flex justify-between"><span className="text-muted-foreground">مالیات</span><span>{formatMoney(cart.tax, currency)}</span></p>
                    <p className="flex justify-between"><span className="text-muted-foreground">ارسال</span><span>{Number(cart.shippingCost) > 0 ? formatMoney(cart.shippingCost, currency) : "بر اساس روش انتخابی"}</span></p>
                    <p className="flex justify-between border-t border-border pt-2 font-heading text-base font-bold"><span>مبلغ نهایی پس از ثبت</span><span className="text-primary">{formatMoney(cart.total, currency)}</span></p>
                  </div>
                  <p className="pt-3 text-xs leading-6 text-muted-foreground">
                    هزینه ارسال با روش انتخابی شما هنگام ثبت سفارش قطعی می‌شود و ممکن است مبلغ نهایی با این خلاصه تفاوت داشته باشد.
                  </p>
                </div>
                <Button type="submit" disabled={submitting || paymentOptions.length === 0} className="h-13 rounded-pill py-3.5 text-base">
                  {submitting ? "در حال ثبت سفارش…" : "ثبت سفارش و پرداخت"}
                </Button>
                <Link to="/shop/cart" className="text-center text-sm font-bold text-primary underline underline-offset-4 hover:no-underline">
                  بازگشت به سبد خرید
                </Link>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
