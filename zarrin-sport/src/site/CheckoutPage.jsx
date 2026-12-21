import { APP_ID } from "@/api/joorchin";
import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { useCart } from "@/lib/cart-context";
import { platformConfig } from "@/config/plugins";
import {
  checkout,
  getCheckoutPaymentMethods,
  getShippingLocations,
  getStorefront,
  isCityOfProvince,
  isValidPhone,
  isValidPostalCode,
  normalizePhone,
  normalizePostalCode,
  redirectToPayment,
} from "@/api/plugins/ecommerce";
import { queryKeys } from "@/api/hooks";
import { SeoHead } from "@/seo/SeoHead";
import Chrome, { useLanguage } from "./Chrome";
import { words } from "./shared";
import {
  emptyCheckout,
  canPlaceOrder,
  paymentLabel,
  shippingLabel,
  availablePaymentMethods,
} from "./checkout";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Checkout. The server owns every amount: the cart totals shown here come
 * from the server cart, and `checkout()` snapshots live prices and recomputes
 * the total. The browser never submits or computes order amounts.
 *
 * Three payment paths, all server-confirmed:
 * - online: gateway hand-off via redirectToPayment, result verified on return
 * - cod: order is placed, settlement happens on delivery
 * - cardtocard: the order authority opens the manual-payment receipt flow
 */
export default function CheckoutPage() {
  const [lang] = useLanguage();
  const t = words[lang];
  const navigate = useNavigate();
  const ecommerceEnabled = platformConfig?.enabledPlugins?.ecommerce === true;
  const configured = Boolean(APP_ID?.trim());

  return (
    <Chrome>
      <SeoHead
        title={`${t.checkout} — ${t.cartPage}`}
        description={t.paymentHint}
      />
      <main id="main">
        {!ecommerceEnabled || !configured ? (
          <section className="collection">
            <h2>{t.checkout}</h2>
            <p className="notice">{t.setupRequired}</p>
            <Link className="btn btn-primary" to="/">
              {t.continueShopping}
            </Link>
          </section>
        ) : (
          <CheckoutView lang={lang} t={t} navigate={navigate} />
        )}
      </main>
    </Chrome>
  );
}

function CheckoutView({ lang, t, navigate }) {
  const cart = useCart();
  const [form, setForm] = useState(emptyCheckout());
  const [fieldErrors, setFieldErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const payment = useQuery({
    queryKey: [...queryKeys.plugin("ecommerce"), "checkout-payment-methods"],
    queryFn: getCheckoutPaymentMethods,
  });
  const storefront = useQuery({
    queryKey: [...queryKeys.plugin("ecommerce"), "storefront"],
    queryFn: getStorefront,
  });
  const locations = useQuery({
    queryKey: [...queryKeys.plugin("ecommerce"), "shipping-locations"],
    queryFn: getShippingLocations,
  });

  const shippingMethods = storefront.data?.shippingMethods || [];
  const pickupLocations = storefront.data?.pickupLocations || [];
  const provinces = useMemo(() => locations.data?.provinces || [], [locations.data]);
  const paymentMethods = availablePaymentMethods(payment.data);
  const selectedMethod = shippingMethods.find(
    (m) => String(m.id ?? m.methodId ?? "") === String(form.shippingMethodId || ""),
  );
  const isPickup = selectedMethod?.kind === "pickup";

  const errors = useMemo(() => {
    const next = {};
    if (!form.customer.name.trim()) next.customerName = t.fullName;
    if (!isValidPhone(normalizePhone(form.customer.phone)))
      next.customerPhone = t.phone;
    if (!EMAIL_RE.test(form.customer.email.trim())) next.customerEmail = t.email;
    if (!isPickup) {
      if (!form.address.province) next.addressProvince = t.province;
      if (!form.address.city) next.addressCity = t.city;
      else if (
        form.address.province &&
        !isCityOfProvince(provinces, form.address.province, form.address.city)
      )
        next.addressCity = t.city;
      if (!form.address.line1.trim()) next.addressLine = t.addressLine;
      if (!isValidPostalCode(normalizePostalCode(form.address.postalCode)))
        next.addressPostal = t.postalCode;
    }
    if (!form.shippingMethodId) next.shippingMethod = t.shippingMethod;
    if (!form.paymentMethod) next.paymentMethod = t.paymentMethod;
    else if (!paymentMethods.includes(form.paymentMethod))
      next.paymentMethod = t.paymentMethodsUnavailable;
    return next;
  }, [form, isPickup, provinces, paymentMethods, t]);

  function update(section, key, value) {
    setForm((prev) => ({ ...prev, [section]: { ...prev[section], [key]: value } }));
    setFieldErrors((prev) => ({ ...prev, [`${section}.${key}`]: undefined }));
  }

  async function placeOrder() {
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) return;
    if (!canPlaceOrder(cart, form, form.shippingMethodId, form.paymentMethod, errors))
      return;
    setPlacing(true);
    setSubmitError("");
    try {
      const order = await checkout({
        address: form.address,
        customer: form.customer,
        shippingMethodId: form.shippingMethodId,
        pickupLocationId: isPickup
          ? form.pickupLocationId || pickupLocations[0]?.id
          : undefined,
        paymentMethod: form.paymentMethod,
      });
      if (form.paymentMethod === "online") {
        // Gateway hand-off. The order result is verified on return.
        redirectToPayment(order);
        return;
      }
      if (form.paymentMethod === "cardtocard") {
        const authority =
          order?.authority ||
          authorityFromUrl(order?.paymentUrl) ||
          (order?.redirect && authorityFromUrl(order.redirect.url)) ||
          "";
        if (authority) {
          navigate(`/shop/card-to-card/${encodeURIComponent(authority)}`);
          return;
        }
      }
      // cod, or cardtocard without a resolvable authority: the order exists;
      // the success page verifies its server-side status.
      navigate(`/shop/order-success?order=${encodeURIComponent(order?.orderId || "")}`);
    } catch (error) {
      setSubmitError(error?.message || t.error);
    } finally {
      setPlacing(false);
    }
  }

  return (
    <section className="collection checkout">
      <div className="section-heading">
        <h2>{t.checkout}</h2>
        <Link to="/shop/cart">← {t.cartPage}</Link>
      </div>
      <p className="notice">{t.paymentHint}</p>
      {(payment.isLoading || storefront.isLoading || locations.isLoading) && (
        <p role="status">{t.loading}</p>
      )}
      {(payment.isError || storefront.isError || locations.isError) && (
        <p className="notice error">{t.error}</p>
      )}
      {cart.items.length === 0 && !cart.loading && (
        <>
          <p className="notice">{t.checkoutUnavailable}</p>
          <Link className="btn btn-primary" to="/">
            {t.continueShopping}
          </Link>
        </>
      )}
      {cart.items.length > 0 && (
        <div className="checkout-grid">
          <div className="checkout-lines">
            <fieldset>
              <legend>{t.customer}</legend>
              <label>
                {t.fullName}
                <input
                  value={form.customer.name}
                  onChange={(e) => update("customer", "name", e.target.value)}
                />
                {fieldErrors.customerName && (
                  <small className="field-error">{fieldErrors.customerName}</small>
                )}
              </label>
              <label>
                {t.phone}
                <input
                  value={form.customer.phone}
                  onChange={(e) => update("customer", "phone", e.target.value)}
                />
                {fieldErrors.customerPhone && (
                  <small className="field-error">{fieldErrors.customerPhone}</small>
                )}
              </label>
              <label>
                {t.email}
                <input
                  value={form.customer.email}
                  onChange={(e) => update("customer", "email", e.target.value)}
                />
                {fieldErrors.customerEmail && (
                  <small className="field-error">{fieldErrors.customerEmail}</small>
                )}
              </label>
            </fieldset>
            {isPickup ? (
              <fieldset>
                <legend>{t.shippingMethod}</legend>
                <label>
                  {t.shippingMethod}
                  <select
                    value={form.shippingMethodId}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, shippingMethodId: e.target.value }))
                    }
                  >
                    <option value="">—</option>
                    {shippingMethods.map((m) => (
                      <option key={m.id ?? m.methodId} value={m.id ?? m.methodId}>
                        {m.name || m.label || m.id}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.shippingMethod && (
                    <small className="field-error">{fieldErrors.shippingMethod}</small>
                  )}
                </label>
                <label>
                  {t.destination}
                  <select
                    value={form.pickupLocationId || ""}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, pickupLocationId: e.target.value }))
                    }
                  >
                    <option value="">—</option>
                    {pickupLocations.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name || p.label || p.id}
                      </option>
                    ))}
                  </select>
                </label>
              </fieldset>
            ) : (
              <fieldset>
                <legend>{t.shippingAddress}</legend>
                <div className="form-row">
                  <label>
                    {t.province}
                    <select
                      value={form.address.province}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          address: { ...prev.address, province: e.target.value, city: "" },
                        }))
                      }
                    >
                      <option value="">—</option>
                      {provinces.map((p) => (
                        <option key={p.fa} value={p.fa}>
                          {p.fa}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.addressProvince && (
                      <small className="field-error">{fieldErrors.addressProvince}</small>
                    )}
                  </label>
                  <label>
                    {t.city}
                    <select
                      value={form.address.city}
                      onChange={(e) => update("address", "city", e.target.value)}
                    >
                      <option value="">—</option>
                      {(
                        provinces.find((p) => p.fa === form.address.province)?.cities || []
                      ).map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.addressCity && (
                      <small className="field-error">{fieldErrors.addressCity}</small>
                    )}
                  </label>
                </div>
                <label>
                  {t.addressLine}
                  <input
                    value={form.address.line1}
                    onChange={(e) => update("address", "line1", e.target.value)}
                  />
                  {fieldErrors.addressLine && (
                    <small className="field-error">{fieldErrors.addressLine}</small>
                  )}
                </label>
                <div className="form-row">
                  <label>
                    {t.building}
                    <input
                      value={form.address.building}
                      onChange={(e) => update("address", "building", e.target.value)}
                    />
                  </label>
                  <label>
                    {t.unit}
                    <input
                      value={form.address.unit}
                      onChange={(e) => update("address", "unit", e.target.value)}
                    />
                  </label>
                </div>
                <label>
                  {t.postalCode}
                  <input
                    value={form.address.postalCode}
                    onChange={(e) => update("address", "postalCode", e.target.value)}
                  />
                  {fieldErrors.addressPostal && (
                    <small className="field-error">{fieldErrors.addressPostal}</small>
                  )}
                </label>
              </fieldset>
            )}
            <fieldset>
              <legend>{t.shippingMethod}</legend>
              <div className="choice-row">
                {shippingMethods.map((m) => (
                  <label key={m.id ?? m.methodId} className="consent">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={
                        String(form.shippingMethodId || "") === String(m.id ?? m.methodId)
                      }
                      onChange={() =>
                        setForm((prev) => ({ ...prev, shippingMethodId: m.id ?? m.methodId }))
                      }
                    />
                    {m.name || m.label || m.id}
                    {typeof m.cost === "number" && (
                      <small>{formatMoney(m.cost, cart.currency)}</small>
                    )}
                  </label>
                ))}
              </div>
              {shippingMethods.length === 0 && (
                <p className="notice">{t.paymentMethodsUnavailable}</p>
              )}
              {fieldErrors.shippingMethod && (
                <small className="field-error">{fieldErrors.shippingMethod}</small>
              )}
            </fieldset>
            <fieldset>
              <legend>{t.paymentMethod}</legend>
              <div className="choice-row">
                {paymentMethods.map((method) => (
                  <label key={method} className="consent">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={form.paymentMethod === method}
                      onChange={() =>
                        setForm((prev) => ({ ...prev, paymentMethod: method }))
                      }
                    />
                    {paymentLabel(method, lang)}
                  </label>
                ))}
              </div>
              {paymentMethods.length === 0 && (
                <p className="notice">{t.paymentMethodsUnavailable}</p>
              )}
              {fieldErrors.paymentMethod && (
                <small className="field-error">{fieldErrors.paymentMethod}</small>
              )}
            </fieldset>
            {submitError && <p className="notice error">{submitError}</p>}
            <Button onClick={placeOrder} disabled={placing || paymentMethods.length === 0}>
              {placing ? t.placing : t.placeOrder}
            </Button>
          </div>
          <aside className="checkout-totals">
            <h2>{t.orderSummary}</h2>
            <dl>
              <div>
                <dt>{t.subtotal}</dt>
                <dd>{formatMoney(cart.subtotal, cart.currency)}</dd>
              </div>
              {cart.discount > 0 && (
                <div>
                  <dt>{t.discount}</dt>
                  <dd>{formatMoney(cart.discount, cart.currency)}</dd>
                </div>
              )}
              <div>
                <dt>{t.tax}</dt>
                <dd>{formatMoney(cart.tax, cart.currency)}</dd>
              </div>
              <div>
                <dt>{t.shipping}</dt>
                <dd>
                  {shippingLabel(shippingMethods, form.shippingMethodId, lang)
                    ? `${shippingLabel(shippingMethods, form.shippingMethodId, lang)} — ${formatMoney(cart.shippingCost, cart.currency)}`
                    : formatMoney(cart.shippingCost, cart.currency)}
                </dd>
              </div>
              <div className="grand">
                <dt>{t.total}</dt>
                <dd>{formatMoney(cart.total, cart.currency)}</dd>
              </div>
            </dl>
            <p className="notice">{t.paymentHint}</p>
          </aside>
        </div>
      )}
    </section>
  );
}

/** Extract a payment authority from a gateway URL when the server omits it. */
function authorityFromUrl(url) {
  if (typeof url !== "string" || !url) return "";
  try {
    const parsed = new URL(url, "https://example.invalid");
    for (const key of ["authority", "Authority", "authorityId"]) {
      const value = parsed.searchParams.get(key);
      if (value) return value;
    }
  } catch {
    /* not a URL — no authority to extract */
  }
  return "";
}
