import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, CreditCard, MapPin, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { appUrl } from "@/api/joorchin";
import { getCheckoutPaymentMethods, getShippingLocations, getStorefront, checkout, redirectToPayment, normalizePhone, isValidPhone, isValidPostalCode, isCityOfProvince } from "@/api/plugins/ecommerce";
import { SeoHead } from "@/seo/SeoHead";
import PageHeader from "@/site/components/PageHeader";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows, displayMoney, isPickupMethod } from "@/site/lib/commerce";

const INITIAL = { name: "", phone: "", email: "", province: "", city: "", address: "", postalCode: "", pickupLocationId: "" };

export default function CheckoutPage() {
  const cart = useCart();
  const navigate = useNavigate();
  const { locale, t, dir } = useSiteLanguage();
  const [fields, setFields] = useState(INITIAL);
  const [shippingMethods, setShippingMethods] = useState([]);
  const [pickupLocations, setPickupLocations] = useState([]);
  const [locations, setLocations] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState({ online: false, cod: false, cardtocard: false });
  const [methodId, setMethodId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [optionsError, setOptionsError] = useState("");
  const [quoted, setQuoted] = useState(false);
  const [quoting, setQuoting] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([getStorefront(), getShippingLocations(), getCheckoutPaymentMethods()])
      .then(([storefront, shippingLocations, paymentModes]) => {
        if (!alive) return;
        const methods = asRows(storefront?.shippingMethods).filter((row) => row.active !== false);
        const pickup = asRows(storefront?.pickupLocations).filter((row) => row.active !== false);
        const availablePayments = {
          online: Boolean(paymentModes?.online),
          cod: Boolean(paymentModes?.cod),
          cardtocard: Boolean(paymentModes?.cardtocard),
        };
        setShippingMethods(methods);
        setPickupLocations(pickup);
        setLocations(Array.isArray(shippingLocations?.provinces) ? shippingLocations.provinces : []);
        setPaymentMethods(availablePayments);
        setMethodId((current) => current || (methods[0]?._id || methods[0]?.id || ""));
        setPaymentMethod((current) => current && availablePayments[current] ? current : ["online", "cod", "cardtocard"].find((key) => availablePayments[key]) || "");
      })
      .catch((reason) => { if (alive) setOptionsError(reason instanceof Error ? reason.message : t("checkout.readError")); })
      .finally(() => { if (alive) setLoadingOptions(false); });
    return () => { alive = false; };
  }, [t]);

  const method = useMemo(() => shippingMethods.find((row) => String(row._id || row.id) === methodId), [shippingMethods, methodId]);
  const pickup = isPickupMethod(method);
  const province = locations.find((row) => row.fa === fields.province);
  const cities = province?.cities || [];
  const hasPayment = paymentMethods.online || paymentMethods.cod || paymentMethods.cardtocard;
  const address = useMemo(() => pickup ? {} : ({
    name: fields.name.trim(),
    phone: normalizePhone(fields.phone),
    province: fields.province,
    city: fields.city,
    line1: fields.address.trim(),
    postalCode: fields.postalCode,
  }), [pickup, fields]);

  function updateField(name, value) {
    setFields((current) => ({ ...current, [name]: value }));
    setQuoted(false);
    setError("");
    setHint("");
  }

  function validateBeforeQuote() {
    if (!methodId || !method) return t("checkout.noShipping");
    if (!paymentMethod || !paymentMethods[paymentMethod]) return t("checkout.noPayment");
    if (!fields.name.trim()) return `${t("checkout.name")}: ${t("common.required")}`;
    if (!isValidPhone(fields.phone)) return t("checkout.invalidPhone");
    if (pickup) {
      const pickupId = fields.pickupLocationId || method.pickupLocationId || "";
      if (pickupLocations.length && !pickupId) return t("checkout.selectPickup");
      return "";
    }
    if (!fields.province || !fields.city || !isCityOfProvince(locations, fields.province, fields.city)) return t("checkout.invalidCity");
    if (!fields.address.trim()) return `${t("checkout.address")}: ${t("common.required")}`;
    if (!isValidPostalCode(fields.postalCode)) return t("checkout.invalidPostalCode");
    return "";
  }

  async function calculateDelivery() {
    setError("");
    setHint("");
    const validation = validateBeforeQuote();
    if (validation) { setError(validation); return; }
    setQuoting(true);
    try {
      const pickupLocationId = pickup ? (fields.pickupLocationId || method.pickupLocationId || undefined) : undefined;
      await cart.setShipping(methodId, address, { ...(pickupLocationId ? { pickupLocationId } : {}) });
      setQuoted(true);
      setHint(t("checkout.quoteReady"));
    } catch (reason) {
      setQuoted(false);
      setError(reason instanceof Error ? reason.message : t("checkout.configurationError"));
    } finally {
      setQuoting(false);
    }
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    if (!quoted) { setError(t("checkout.quoteNeeded")); return; }
    const validation = validateBeforeQuote();
    if (validation) { setError(validation); return; }
    if (!cart.items?.length) { setError(t("checkout.empty")); return; }
    setPlacing(true);
    try {
      const pickupLocationId = pickup ? (fields.pickupLocationId || method.pickupLocationId || undefined) : undefined;
      const response = await checkout({
        customer: {
          name: fields.name.trim(),
          phone: normalizePhone(fields.phone),
          ...(fields.email.trim() ? { email: fields.email.trim() } : {}),
        },
        address,
        shippingMethodId: methodId,
        ...(pickupLocationId ? { pickupLocationId } : {}),
        paymentMethod,
        callbackUrl: appUrl("/checkout/success"),
      });
      if (paymentMethod === "online" && redirectToPayment(response)) return;
      const orderId = response?.orderId;
      if (!orderId) throw new Error(t("checkout.configurationError"));
      const query = new URLSearchParams({ order: String(orderId) });
      if (paymentMethod === "online") query.set("payment", "handoff-missing");
      navigate(`/checkout/success?${query.toString()}`, { replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("checkout.configurationError"));
    } finally {
      setPlacing(false);
    }
  }

  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "تسویه سفارش — لوتکا" : "Checkout — Lotka"} description={locale === "fa" ? "انتخاب روش ارسال و پرداخت؛ سرویس جورچین موجودی و مبلغ نهایی را پیش از ثبت سفارش دوباره بررسی می‌کند." : "Choose a configured delivery and payment method. Joorchin revalidates stock and the final total before accepting an order."} />
      <PageHeader eyebrow={t("checkout.eyebrow")} title={t("checkout.title")} body={t("checkout.lead")} />
      <section className="site-shell page-content checkout-page-content">
        {cart.loading ? <div className="catalog-state"><span className="loader-dot" /><p>{t("cart.loading")}</p></div> : null}
        {!cart.loading && (!cart.items || cart.items.length === 0) ? <div className="cart-empty-page"><h2>{t("checkout.empty")}</h2><Link className="button button-outline" to="/cart">{t("checkout.backToCart")}<ArrowLeft size={16} /></Link></div> : null}
        {!cart.loading && cart.items?.length ? (
          <form className="checkout-layout" onSubmit={onSubmit}>
            <div className="checkout-form-column">
              {optionsError ? <div className="inline-alert" role="alert"><p>{t("checkout.readError")}</p><p>{optionsError}</p><button className="button button-outline" type="button" onClick={() => window.location.reload()}>{t("common.retry")}</button></div> : null}
              {loadingOptions ? <p className="muted-note">{t("common.loading")}</p> : null}
              {!loadingOptions && !optionsError ? (
                <>
                  <section className="checkout-card">
                    <div className="checkout-card-heading"><span className="checkout-step">01</span><div><p className="section-kicker">LOTKA · CHECKOUT</p><h2>{t("checkout.customer")}</h2></div></div>
                    <div className="form-grid-two">
                      <label className="field"><span>{t("checkout.name")} <b>*</b></span><input autoComplete="name" required maxLength={120} value={fields.name} onChange={(event) => updateField("name", event.target.value)} /></label>
                      <label className="field"><span>{t("checkout.phone")} <b>*</b></span><input type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required value={fields.phone} onChange={(event) => updateField("phone", event.target.value)} /></label>
                      <label className="field form-grid-wide"><span>{t("checkout.email")}</span><input type="email" autoComplete="email" value={fields.email} onChange={(event) => updateField("email", event.target.value)} /></label>
                    </div>
                  </section>
                  <section className="checkout-card">
                    <div className="checkout-card-heading"><span className="checkout-step">02</span><div><p className="section-kicker">{locale === "fa" ? "تحویل سفارش" : "ORDER HAND-OFF"}</p><h2>{t("checkout.deliveryMethod")}</h2></div></div>
                    {!shippingMethods.length ? <div className="inline-alert" role="status">{t("checkout.noShipping")}</div> : <div className="delivery-choice-list">{shippingMethods.map((row) => {
                      const id = String(row._id || row.id || "");
                      const name = locale === "en" ? row.nameEn || row.name : row.nameFa || row.name;
                      return <label className={methodId === id ? "choice-card is-selected" : "choice-card"} key={id}>
                        <input type="radio" name="shipping-method" value={id} checked={methodId === id} onChange={() => { setMethodId(id); setQuoted(false); setError(""); }} />
                        <span className="choice-icon"><Truck size={18} /></span><span className="choice-copy"><strong>{name}</strong><small>{row.kind === "pickup" ? t("checkout.pickupLocation") : (row.carrier || row.service || row.kind || t("checkout.deliveryMethod"))}</small></span><span className="choice-check"><Check size={15} /></span>
                      </label>;
                    })}</div>}
                    {pickup ? (
                      <label className="field checkout-subfield"><span>{t("checkout.pickupLocation")}</span><select value={fields.pickupLocationId || method?.pickupLocationId || ""} onChange={(event) => updateField("pickupLocationId", event.target.value)} required={pickupLocations.length > 0}>
                        <option value="">{t("checkout.selectPickup")}</option>
                        {pickupLocations.map((point) => <option key={point._id || point.id} value={point._id || point.id}>{locale === "en" ? point.nameEn || point.name : point.nameFa || point.name}</option>)}
                      </select></label>
                    ) : shippingMethods.length ? (
                      <div className="checkout-address-grid">
                        <label className="field"><span>{t("checkout.province")}</span><select required value={fields.province} onChange={(event) => { setFields((current) => ({ ...current, province: event.target.value, city: "" })); setQuoted(false); setError(""); }}><option value="">{t("checkout.selectProvince")}</option>{locations.map((item) => <option key={item.fa} value={item.fa}>{item.fa}</option>)}</select></label>
                        <label className="field"><span>{t("checkout.city")}</span><select required value={fields.city} disabled={!fields.province} onChange={(event) => updateField("city", event.target.value)}><option value="">{t("checkout.selectCity")}</option>{cities.map((city) => <option key={city} value={city}>{city}</option>)}</select></label>
                        <label className="field form-grid-wide"><span>{t("checkout.address")}</span><textarea rows={3} required maxLength={600} value={fields.address} onChange={(event) => updateField("address", event.target.value)} /></label>
                        <label className="field"><span>{t("checkout.postalCode")}</span><input inputMode="numeric" autoComplete="postal-code" dir="ltr" required maxLength={10} value={fields.postalCode} onChange={(event) => updateField("postalCode", event.target.value)} /></label>
                      </div>
                    ) : null}
                  </section>
                  <section className="checkout-card">
                    <div className="checkout-card-heading"><span className="checkout-step">03</span><div><p className="section-kicker">{locale === "fa" ? "پرداخت امن" : "SECURE PAYMENT"}</p><h2>{t("checkout.paymentMethod")}</h2></div><CreditCard size={19} /></div>
                    {!hasPayment ? <div className="inline-alert" role="status">{t("checkout.noPayment")}</div> : <div className="payment-choice-list">
                      {paymentMethods.online ? <label className={paymentMethod === "online" ? "payment-choice is-selected" : "payment-choice"}><input type="radio" name="payment" value="online" checked={paymentMethod === "online"} onChange={() => setPaymentMethod("online")} /><span><strong>{t("checkout.online")}</strong><small>{locale === "fa" ? "انتقال به درگاه پیکربندی‌شده" : "Continue to the configured payment gateway"}</small></span></label> : null}
                      {paymentMethods.cod ? <label className={paymentMethod === "cod" ? "payment-choice is-selected" : "payment-choice"}><input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} /><span><strong>{t("checkout.cod")}</strong><small>{locale === "fa" ? "در صورت فعال‌بودن برای این روش ارسال" : "Only where the store has enabled it for this delivery method"}</small></span></label> : null}
                      {paymentMethods.cardtocard ? <label className={paymentMethod === "cardtocard" ? "payment-choice is-selected" : "payment-choice"}><input type="radio" name="payment" value="cardtocard" checked={paymentMethod === "cardtocard"} onChange={() => setPaymentMethod("cardtocard")} /><span><strong>{locale === "fa" ? "واریز کارت‌به‌کارت" : "Card-to-card transfer"}</strong><small>{locale === "fa" ? "پس از ثبت سفارش، اطلاعات مقصد و ارسال رسید نمایش داده می‌شود." : "Transfer details and a receipt form appear after the shop accepts your order."}</small></span></label> : null}
                    </div>}
                  </section>
                </>
              ) : null}
            </div>
            <aside className="checkout-summary">
              <div className="checkout-summary-head"><p className="section-kicker">{t("checkout.summary")}</p><h2>{cart.count} {t("cart.items")}</h2></div>
              <div className="checkout-summary-lines">{cart.items.map((line) => <div className="checkout-summary-line" key={line.lineId || line.productId}><span>{line.qty} × {line.title}</span><strong>{displayMoney(line.lineTotal, line.currency || cart.currency, locale)}</strong></div>)}</div>
              <div className="summary-row"><span>{t("cart.subtotal")}</span><strong>{displayMoney(cart.subtotal, cart.currency, locale)}</strong></div>
              {cart.discount > 0 ? <div className="summary-row"><span>{t("cart.discount")}</span><strong>−{displayMoney(cart.discount, cart.currency, locale)}</strong></div> : null}
              <div className="summary-row"><span>{t("cart.tax")}</span><strong>{displayMoney(cart.tax, cart.currency, locale)}</strong></div>
              <div className="summary-row"><span>{t("cart.shipping")}</span><strong>{cart.shipping ? displayMoney(cart.shippingCost, cart.currency, locale) : t("cart.shippingPending")}</strong></div>
              <div className="summary-total"><span>{t("cart.total")}</span><strong>{displayMoney(cart.total, cart.currency, locale)}</strong></div>
              {hint ? <p className="form-message form-message-success">{hint}</p> : null}
              {error ? <p className="form-message form-message-error" role="alert">{error}</p> : null}
              <button className="button button-outline button-block" type="button" disabled={loadingOptions || quoting || placing || !shippingMethods.length || !hasPayment} onClick={calculateDelivery}>{quoting ? t("checkout.quoting") : t("checkout.quote")}<MapPin size={16} /></button>
              <p className="checkout-quote-hint">{quoted ? t("checkout.quoteReady") : t("checkout.quoteNeeded")}</p>
              <button className="button button-fire button-block" type="submit" disabled={loadingOptions || placing || quoting || !quoted || !hasPayment}>{placing ? t("checkout.placingOrder") : t("checkout.placeOrder")}<ArrowLeft size={17} /></button>
              <p className="checkout-secure-note"><ShieldCheck size={15} />{t("checkout.lead")}</p>
              <Link to="/cart" className="text-link">{t("checkout.backToCart")}<ArrowLeft size={15} /></Link>
            </aside>
          </form>
        ) : null}
      </section>
    </main>
  );
}
