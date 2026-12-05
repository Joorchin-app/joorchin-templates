import { Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { useCart } from "@/lib/cart-context";
import { platformConfig } from "@/config/plugins";
import Chrome, { useLanguage } from "./Chrome";
import { words, text } from "./shared";
import config from "./config.json";

/**
 * Server cart page. The cart is plugin-owned: totals, coupons and shipping
 * come from the server through the platform CartProvider. When the ecommerce
 * plugin is not enabled, the provider is not mounted — show a setup state
 * instead of pretending the cart works.
 */
export default function CartPage() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const ecommerceEnabled = platformConfig?.enabledPlugins?.ecommerce === true;

  if (!ecommerceEnabled) {
    return (
      <Chrome lang={lang} setLang={setLang}>
        <main id="main">
          <section className="collection">
            <h2>{t.cartPage}</h2>
            <p className="notice">{t.cartUnavailable}</p>
            <p className="notice">{t.setupRequired}</p>
            <Link className="cta" to="/">
              {t.continueShopping} ↗
            </Link>
          </section>
        </main>
      </Chrome>
    );
  }
  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        <CartView lang={lang} t={t} />
      </main>
    </Chrome>
  );
}

function CartView({ lang, t }) {
  const cart = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponPending, setCouponPending] = useState(false);

  async function applyCouponCode() {
    const code = coupon.trim();
    if (!code || couponPending) return;
    setCouponPending(true);
    setCouponError("");
    try {
      await cart.applyCoupon(code);
      setCoupon("");
    } catch (error) {
      setCouponError(error?.message || t.failed);
    } finally {
      setCouponPending(false);
    }
  }

  return (
    <section className="collection checkout">
      <div className="section-heading">
        <h2>{t.cartPage}</h2>
        <Link to="/">← {t.back}</Link>
      </div>
      <p className="notice">{t.serverCart}</p>
      {cart.loading && <p role="status">{t.loading}</p>}
      {cart.error && <p className="notice">{cart.error}</p>}
      {!cart.loading && cart.items.length === 0 && (
        <>
          <p>{t.cartEmpty}</p>
          <Link className="cta" to="/">
            {t.continueShopping} ↗
          </Link>
        </>
      )}
      {cart.items.length > 0 && (
        <div className="checkout-grid">
          <div className="checkout-lines">
            {cart.items.map((line) => (
              <div className="bag-row" key={line.lineId || line.productId}>
                <div>
                  <strong>{line.title}</strong>
                  {line.attributes && Object.keys(line.attributes).length > 0 && (
                    <p>
                      {Object.entries(line.attributes)
                        .map(([k, v]) => `${k}: ${v}`)
                        .join(" · ")}
                    </p>
                  )}
                  <p>
                    {formatMoney(line.lineTotal ?? line.unitPrice * line.qty, cart.currency)}
                  </p>
                </div>
                <label>
                  {t.quantity}
                  <input
                    type="number"
                    min="1"
                    max={line.maxQty || 99}
                    value={line.qty}
                    disabled={cart.mutating}
                    onChange={(e) => {
                      const qty = Number(e.target.value);
                      if (
                        Number.isInteger(qty) &&
                        qty >= 1 &&
                        qty <= (line.maxQty || 99)
                      )
                        cart.update(line.lineId || line.productId, qty);
                    }}
                  />
                </label>
                <Button
                  variant="outline"
                  disabled={cart.mutating}
                  onClick={() => cart.remove(line.lineId || line.productId)}
                >
                  {t.remove}
                </Button>
              </div>
            ))}
            {cart.couponCode && (
              <p className="notice">
                {t.coupon}: <strong>{cart.couponCode}</strong>{" "}
                <Button
                  variant="outline"
                  disabled={cart.mutating}
                  onClick={() => cart.removeCoupon()}
                >
                  {t.remove}
                </Button>
              </p>
            )}
            <div className="coupon-row">
              <label>
                {t.coupon}
                <input
                  type="text"
                  value={coupon}
                  disabled={cart.mutating || couponPending}
                  onChange={(e) => setCoupon(e.target.value)}
                />
              </label>
              <Button
                onClick={applyCouponCode}
                disabled={!coupon.trim() || couponPending || cart.mutating}
              >
                {t.apply}
              </Button>
            </div>
            {couponError && <p className="notice">{couponError}</p>}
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
                <dd>{formatMoney(cart.shippingCost, cart.currency)}</dd>
              </div>
              <div className="grand">
                <dt>{t.total}</dt>
                <dd>{formatMoney(cart.total, cart.currency)}</dd>
              </div>
            </dl>
            <p className="notice">{t.paymentHint}</p>
            <Link className="cta" to="/shop/checkout">
              {t.checkout} ↗
            </Link>
          </aside>
        </div>
      )}
      <p className="notice">{text(config.note, lang)}</p>
    </section>
  );
}
