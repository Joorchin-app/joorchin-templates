/**
 * tazeh market — cart drawer.
 *
 * Three steps in one slide-over: bag (review lines, adjust qty, remove) →
 * checkout (delivery address, date, slot, phone, pay-on-delivery) → success.
 * All money is server-recomputed by the ecommerce plugin; this drawer only
 * reads totals from `useCart()` and calls `checkout()` for the final order.
 */

import { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { useCart } from "@/lib/cart-context";
import { image } from "@/lib/images";
import { formatMoney } from "@/lib/money";
import { checkout } from "@/api/plugins/ecommerce";
import {
  Bag,
  Close,
  Plus,
  Minus,
  Trash,
  Check,
  Truck,
  Calendar,
  MapPin,
  Phone,
  ArrowRight,
} from "@/lib/icons";
import {
  deliveryAreas,
  deliveryAreasFa,
  deliverySlots,
  deliveryDates,
  normalizePhone,
  DELIVERY_FEE,
  FREE_DELIVERY,
} from "@/lib/catalog";

export default function CartDrawer({ open, onClose }) {
  const { lang, L } = useLanguage();
  const { items, total, subtotal, shippingCost, currency, update, remove, clear } = useCart();
  const [step, setStep] = useState("bag"); // bag | checkout | success
  const [order, setOrder] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState(deliveryAreas[0]);
  const [date, setDate] = useState(deliveryDates()[0]);
  const [slot, setSlot] = useState(deliverySlots[0]);

  const dates = deliveryDates();

  function resetCheckout() {
    setName("");
    setPhone("");
    setAddress("");
    setArea(deliveryAreas[0]);
    setDate(dates[0]);
    setSlot(deliverySlots[0]);
  }

  function openCheckout() {
    resetCheckout();
    setError("");
    setStep("checkout");
  }

  const phoneValid = /^9715\d{8}$/.test(normalizePhone(phone));
  const canCheckout = name.trim().length > 0 && phoneValid && address.trim().length > 0 && !pending;

  async function placeOrder() {
    setError("");
    setPending(true);
    try {
      const result = await checkout({
        customer: { name: name.trim(), phone: normalizePhone(phone), email: "" },
        address: {
          name: name.trim(),
          phone: normalizePhone(phone),
          city: area,
          line1: address.trim(),
          building: "",
          unit: "",
          postalCode: "",
        },
        paymentMethod: "cod",
      });
      setOrder(result);
      setStep("success");
      clear();
    } catch (err) {
      setError(err?.message || L("Order could not be placed.", "ثبت سفارش ممکن نشد."));
    } finally {
      setPending(false);
    }
  }

  function close() {
    onClose?.();
    // reset transient state after the drawer finishes closing
    setTimeout(() => {
      setStep("bag");
      setOrder(null);
      setError("");
    }, 220);
  }

  if (!open) return null;

  return (
    <>
      <div className="tazeh-drawer-overlay" onClick={close} aria-hidden="true" />
      <aside className="tazeh-drawer" role="dialog" aria-label={L("Your cart", "سبد خرید")}>
        <div className="tazeh-drawer-head">
          <h2>
            {step === "bag" && L("Your bag", "سبد خرید")}
            {step === "checkout" && L("Checkout", "تسویه حساب")}
            {step === "success" && L("Order placed", "سفارش ثبت شد")}
          </h2>
          <button type="button" className="tazeh-icon-btn" onClick={close} aria-label={L("Close", "بستن")}>
            <Close size={20} />
          </button>
        </div>

        {/* step bar */}
        {step !== "success" ? (
          <div className="tazeh-step-bar" style={{ padding: "0.85rem 1.5rem", borderBottom: "1px solid var(--color-neutral-200, var(--border))" }}>
            <span className="tazeh-step-dot" data-active={step === "bag" ? "true" : "false"} />
            <span>{L("Bag", "سبد")}</span>
            <ArrowRight size={14} />
            <span className="tazeh-step-dot" data-active={step === "checkout" ? "true" : "false"} />
            <span>{L("Checkout", "تسویه")}</span>
          </div>
        ) : null}

        {/* ---------- BAG ---------- */}
        {step === "bag" ? (
          <>
            <div className="tazeh-drawer-body">
              {items.length === 0 ? (
                <div className="tazeh-cart-empty">
                  <Bag size={40} />
                  <p>{L("Your bag is empty.", "سبد خرید شما خالی است.")}</p>
                </div>
              ) : (
                items.map((line) => (
                  <div className="tazeh-cart-line" key={line.lineId}>
                    <img
                      className="tazeh-cart-line-media"
                      src={(line.images && line.images[0]) || line.image || image("sample")}
                      alt={line.title || ""}
                    />
                    <div className="tazeh-cart-line-info">
                      <h4>{line.title}</h4>
                      <span className="tazeh-cart-line-price">{formatMoney(line.unitPrice, line.currency || currency)}</span>
                      <div className="tazeh-cart-line-controls">
                        <span className="tazeh-qty">
                          <button type="button" onClick={() => update(line.lineId, Math.max(1, (line.qty || 1) - 1))} aria-label={L("Decrease", "کاهش")}>
                            <Minus size={14} />
                          </button>
                          <span>{line.qty}</span>
                          <button
                            type="button"
                            onClick={() => update(line.lineId, (line.qty || 1) + 1)}
                            aria-label={L("Increase", "افزایش")}
                            disabled={line.maxQty && line.qty >= line.maxQty}
                          >
                            <Plus size={14} />
                          </button>
                        </span>
                        <button type="button" className="tazeh-cart-line-remove" onClick={() => remove(line.lineId)} aria-label={L("Remove", "حذف")}>
                          <Trash size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {items.length > 0 ? (
              <div className="tazeh-drawer-foot">
                <div className="tazeh-cart-summary">
                  <div className="tazeh-cart-row">
                    <span>{L("Subtotal", "فرآیندت")}</span>
                    <strong>{formatMoney(subtotal, currency)}</strong>
                  </div>
                  <div className="tazeh-cart-row">
                    <span>{L("Delivery", "تحویل")}</span>
                    <strong>
                      {subtotal >= FREE_DELIVERY
                        ? L("Free", "رایگان")
                        : formatMoney(shippingCost || DELIVERY_FEE, currency)}
                    </strong>
                  </div>
                  <div className="tazeh-cart-row tazeh-cart-row-total">
                    <span>{L("Total", "کل")}</span>
                    <strong>{formatMoney(total, currency)}</strong>
                  </div>
                </div>
                <button type="button" className="tazeh-btn tazeh-btn-primary tazeh-btn-block" onClick={openCheckout}>
                  {L("Proceed to checkout", "بروت به تسویه حساب")}
                </button>
              </div>
            ) : null}
          </>
        ) : null}

        {/* ---------- CHECKOUT ---------- */}
        {step === "checkout" ? (
          <>
            <div className="tazeh-drawer-body">
              <div className="tazeh-dialog-body">
                <div className="tazeh-field">
                  <label htmlFor="co-name">{L("Full name", "نام کامل")}</label>
                  <input id="co-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} autoComplete="name" />
                </div>
                <div className="tazeh-field">
                  <label htmlFor="co-phone">{L("Mobile number (UAE)", "شماره موبایل (امارات)")}</label>
                  <input
                    id="co-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    inputMode="tel"
                    placeholder={lang === "fa" ? "۰۵۰۱۲۳۴۵۶۷" : "0501234567"}
                    maxLength={15}
                  />
                  {phone && !phoneValid ? (
                    <span className="tazeh-error">{L("Enter a valid UAE mobile number.", "یک شماره موبایل اماراتی معتبر وارد کنید.")}</span>
                  ) : null}
                </div>
                <div className="tazeh-field">
                  <label htmlFor="co-area">{L("Delivery area", "منطقه تحویل")}</label>
                  <select id="co-area" className="tazeh-select" value={area} onChange={(e) => setArea(e.target.value)}>
                    {deliveryAreas.map((a) => (
                      <option key={a} value={a}>
                        {lang === "fa" ? deliveryAreasFa[a] : a}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="tazeh-field">
                  <label htmlFor="co-address">{L("Delivery address", "آدرس تحویل")}</label>
                  <input id="co-address" value={address} onChange={(e) => setAddress(e.target.value)} maxLength={200} />
                </div>
                <div className="tazeh-field">
                  <label>{L("Delivery date", "تاریخ تحویل")}</label>
                  <div className="tazeh-option-grid">
                    {dates.map((d) => (
                      <button
                        key={d}
                        type="button"
                        className="tazeh-option"
                        data-active={date === d ? "true" : "false"}
                        onClick={() => setDate(d)}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="tazeh-field">
                  <label>{L("Delivery slot", "بازه تحویل")}</label>
                  <div className="tazeh-option-grid">
                    {deliverySlots.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className="tazeh-option"
                        data-active={slot === s ? "true" : "false"}
                        onClick={() => setSlot(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="tazeh-form-note">
                  {L(
                    "Pay on delivery. Total is recomputed by the store at checkout.",
                    "پرداخت در محل. کل مبلغ در تسویه حساب توسط فروشگاه محاسبه می‌شود.",
                  )}
                </p>
                {error ? <p className="tazeh-error">{error}</p> : null}
              </div>
            </div>
            <div className="tazeh-drawer-foot">
              <div className="tazeh-cart-summary">
                <div className="tazeh-cart-row tazeh-cart-row-total">
                  <span>{L("Total", "کل")}</span>
                  <strong>{formatMoney(total, currency)}</strong>
                </div>
              </div>
              <button type="button" className="tazeh-btn tazeh-btn-ghost" onClick={() => setStep("bag")}>
                {L("Back to bag", "برگشت به سبد")}
              </button>
              <button type="button" className="tazeh-btn tazeh-btn-primary tazeh-btn-block" onClick={placeOrder} disabled={!canCheckout}>
                {pending ? L("Placing order…", "در حال ثبت…") : L("Place order", "ثبت سفارش")}
              </button>
            </div>
          </>
        ) : null}

        {/* ---------- SUCCESS ---------- */}
        {step === "success" ? (
          <>
            <div className="tazeh-drawer-body">
              <div className="tazeh-dialog-success">
                <span className="tazeh-success-icon"><Check size={36} /></span>
                <h2 className="tazeh-dialog-title">{L("Order placed!", "سفارش ثبت شد!")}</h2>
                <p className="tazeh-form-note">
                  {L(
                    "Thank you. Your order is confirmed and will be delivered on time.",
                    "تشکر. سفارش شما ثبت و در زمان مقرر تحویل می‌شود.",
                  )}
                </p>
                {order?.orderId ? (
                  <p className="tazeh-form-note">
                    {L("Order reference", "شماره سفارش")}: <strong>{order.orderId}</strong>
                  </p>
                ) : null}
              </div>
            </div>
            <div className="tazeh-drawer-foot">
              <button type="button" className="tazeh-btn tazeh-btn-primary tazeh-btn-block" onClick={close}>
                {L("Continue shopping", "ادامه خرید")}
              </button>
            </div>
          </>
        ) : null}
      </aside>
    </>
  );
}
