import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { formatMoney } from "@/lib/money";
import { useT } from "@/lib/store-i18n";
import { useStoreCart } from "@/lib/store-cart";
import { SHOP, productById } from "@/data/catalog";
import { productName } from "@/components/tt/bits.jsx";

function Steps({ current }) {
  const { t } = useT();
  const steps = [
    { key: "bag", label: t("checkout.stepBag") },
    { key: "details", label: t("checkout.stepDetails") },
    { key: "confirm", label: t("checkout.stepConfirm") },
  ];
  const currentIdx = steps.findIndex((s) => s.key === current);
  return (
    <div className="steps" aria-label={t("checkout.stepDetails")}>
      {steps.map((s, i) => (
        <span key={s.key} style={{ display: "inline-flex", alignItems: "center", gap: ".6rem" }}>
          {i > 0 ? <span className="step-sep">→</span> : null}
          <span className={`step ${i <= currentIdx ? "step--on" : ""}`}>
            {i < currentIdx ? `${s.label} ✓` : s.label}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Checkout() {
  const { t, locale, num } = useT();
  const cart = useStoreCart();
  const [ship, setShip] = useState("standard");
  const [placed, setPlaced] = useState(null);

  useEffect(() => {
    document.title = t("doc.checkout");
  }, [t]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [placed]);

  const sub = cart.subtotal;
  const shipCost = ship === "express" ? SHOP.expressShip : sub >= SHOP.freeShip ? 0 : SHOP.standardShip;
  const total = sub + shipCost;

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (cart.count === 0) return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const email = form.elements.namedItem("email")?.value || "";
    const eta = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(new Date(Date.now() + 5 * 864e5));
    setPlaced({ email, eta, number: `TT-${Math.floor(10000 + Math.random() * 89999)}` });
    cart.clear();
    cart.closeCart();
  }

  if (placed) {
    return (
      <div className="success">
        <div className="success__icon">
          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </div>
        <h1>{t("success.title")}</h1>
        <span className="order-chip">
          {t("success.order")} {placed.number}
        </span>
        <p>{t("success.text", { email: placed.email || t("newsletter.placeholder"), eta: placed.eta })}</p>
        <div className="success__cta">
          <Link className="btn btn--primary" to="/">
            {t("success.backHome")}
          </Link>
          <Link className="btn btn--ghost" to="/shop">
            {t("success.keepShopping")}
          </Link>
        </div>
      </div>
    );
  }

  if (cart.count === 0) {
    return (
      <>
        <Steps current="bag" />
        <div className="wrap">
          <div className="empty-state" style={{ maxWidth: 520, margin: "0 auto 2rem" }}>
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.4 8.5h11.2l-.9 11a1.7 1.7 0 0 1-1.7 1.5H9a1.7 1.7 0 0 1-1.7-1.5l-.9-11Z" /><path d="M9 10.5V6.8A3 3 0 0 1 12 4a3 3 0 0 1 3 2.8v3.7" /></svg>
            <h2>{t("checkout.emptyTitle")}</h2>
            <p>{t("checkout.emptyText")}</p>
            <Link className="btn btn--primary" to="/shop">
              {t("checkout.browse")}
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Steps current="details" />
      <div className="checkout wrap">
        <form className="checkout__form-card" onSubmit={submit} noValidate>
          <fieldset className="fieldset">
            <legend>{t("checkout.contact")}</legend>
            <div className="field">
              <label htmlFor="co-email">{t("checkout.email")}</label>
              <input className="input" id="co-email" name="email" type="email" required placeholder={t("checkout.emailPlaceholder")} autoComplete="email" dir="ltr" />
            </div>
          </fieldset>

          <fieldset className="fieldset">
            <legend>{t("checkout.shipAddr")}</legend>
            <div className="field-row field-row--2">
              <div className="field">
                <label htmlFor="co-first">{t("checkout.first")}</label>
                <input className="input" id="co-first" name="first" required autoComplete="given-name" />
              </div>
              <div className="field">
                <label htmlFor="co-last">{t("checkout.last")}</label>
                <input className="input" id="co-last" name="last" required autoComplete="family-name" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="co-addr">{t("checkout.address")}</label>
              <input className="input" id="co-addr" name="addr" required autoComplete="street-address" placeholder={t("checkout.addressPlaceholder")} />
            </div>
            <div className="field-row field-row--2">
              <div className="field">
                <label htmlFor="co-city">{t("checkout.city")}</label>
                <input className="input" id="co-city" name="city" required autoComplete="address-level2" />
              </div>
              <div className="field">
                <label htmlFor="co-zip">{t("checkout.zip")}</label>
                <input className="input" id="co-zip" name="zip" required autoComplete="postal-code" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="co-country">{t("checkout.country")}</label>
              <select className="input" id="co-country" name="country" required autoComplete="country-name">
                <option value="">{t("checkout.choose")}</option>
                {t("checkout.countries").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </fieldset>

          <fieldset className="fieldset">
            <legend>{t("checkout.delivery")}</legend>
            <label className="radio-card">
              <input type="radio" name="ship" value="standard" checked={ship === "standard"} onChange={() => setShip("standard")} />
              <span className="dot" />
              <div>
                <b>{t("checkout.standard")}</b>
                <span>{t("checkout.standardSub")}</span>
              </div>
              <span className="price-tag">
                {ship === "standard" && sub >= SHOP.freeShip ? <b className="free">{t("checkout.free")}</b> : formatMoney(SHOP.standardShip, "IRT")}
              </span>
            </label>
            <label className="radio-card">
              <input type="radio" name="ship" value="express" checked={ship === "express"} onChange={() => setShip("express")} />
              <span className="dot" />
              <div>
                <b>{t("checkout.express")}</b>
                <span>{t("checkout.expressSub")}</span>
              </div>
              <span className="price-tag">{formatMoney(SHOP.expressShip, "IRT")}</span>
            </label>
          </fieldset>

          <fieldset className="fieldset">
            <legend>{t("checkout.payment")}</legend>
            <div className="demo-note">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 18.5C5 10.5 11 4.9 19.5 4.9c0 8.6-5.8 14.3-14 13.6Z" /><path d="M5.5 18.5C8.8 12.4 12.6 9 17 7.3" /></svg>
              <span>{t("checkout.demo")}</span>
            </div>
            <div className="field">
              <label htmlFor="co-card">{t("checkout.card")}</label>
              <input className="input" id="co-card" name="card" inputMode="numeric" autoComplete="cc-number" placeholder={t("checkout.cardPlaceholder")} maxLength={19} required dir="ltr" />
            </div>
            <div className="field">
              <label htmlFor="co-name">{t("checkout.cardName")}</label>
              <input className="input" id="co-name" name="cardName" autoComplete="cc-name" required />
            </div>
            <div className="field-row field-row--2">
              <div className="field">
                <label htmlFor="co-exp">{t("checkout.exp")}</label>
                <input className="input" id="co-exp" name="exp" placeholder={t("checkout.expPlaceholder")} maxLength={7} required dir="ltr" />
              </div>
              <div className="field">
                <label htmlFor="co-cvc">{t("checkout.cvc")}</label>
                <input className="input" id="co-cvc" name="cvc" inputMode="numeric" placeholder="123" maxLength={4} required dir="ltr" />
              </div>
            </div>
          </fieldset>

          <button className="btn btn--primary btn--wide" type="submit">
            {t("checkout.place")} · {formatMoney(total, "IRT")}
          </button>
          <p style={{ textAlign: "center", marginTop: ".9rem" }}>
            <button type="button" className="linklike" onClick={cart.openCart} style={{ fontSize: ".85rem", fontWeight: 800, color: "var(--tt-sage-600)", background: "none", border: 0, cursor: "pointer" }}>
              ← {t("checkout.back")}
            </button>
          </p>
        </form>

        <aside className="checkout__summary">
          <div className="summary-card">
            <h2>{t("checkout.summary")}</h2>
            <div className="summary-items">
              {cart.items.map((item) => {
                const p = productById(item.id);
                if (!p) return null;
                return (
                  <div className="summary-item" key={`${item.id}-${item.size}-${item.color}`}>
                    <img src={image(p.imageKey, { width: 200, format: "webp" })} alt="" loading="lazy" />
                    <div className="summary-item__info">
                      <b>{productName(p, locale)}</b>
                      <span>
                        {item.color} · {item.size} · {t("checkout.qty")} {num(item.qty)}
                      </span>
                    </div>
                    <span className="summary-item__price">{formatMoney(p.price * item.qty, "IRT")}</span>
                  </div>
                );
              })}
            </div>
            <div className="summary-rows">
              <div className="summary-row">
                <span>{t("checkout.subtotal")}</span>
                <span>{formatMoney(sub, "IRT")}</span>
              </div>
              <div className="summary-row">
                <span>{t("checkout.shipping")}</span>
                <span>{shipCost === 0 ? <b className="free">{t("checkout.free")}</b> : formatMoney(shipCost, "IRT")}</span>
              </div>
              <div className="summary-row total">
                <span>{t("checkout.total")}</span>
                <span>{formatMoney(total, "IRT")}</span>
              </div>
            </div>
            <p className="summary-note">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 18.5C5 10.5 11 4.9 19.5 4.9c0 8.6-5.8 14.3-14 13.6Z" /><path d="M5.5 18.5C8.8 12.4 12.6 9 17 7.3" /></svg>
              <span>{t("checkout.impact")}</span>
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
