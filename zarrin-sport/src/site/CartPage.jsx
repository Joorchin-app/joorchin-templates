import { Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { useCart } from "@/lib/cart-context";
import { platformConfig } from "@/config/plugins";
import { SeoHead } from "@/seo/SeoHead";
import Chrome, { useLanguage } from "./Chrome";
import { useBag } from "./state";
import { bagTotal, money, text, words } from "./shared";
import config from "./config.json";

/**
 * Cart surface. The store cart is plugin-owned: totals, coupons and shipping
 * come from the server through the platform CartProvider. When the shop
 * plugin is not enabled, show a setup state instead of pretending the cart
 * works. The sample bag below is a browser-local preview list — never an
 * order — so the sample catalogue still has a visible bag.
 */
export default function CartPage() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const ecommerceEnabled = platformConfig?.enabledPlugins?.ecommerce === true;

  return (
    <Chrome>
      <SeoHead
        title={`${t.cartPage} — ${text(config.brand, lang)}`}
        description={t.serverCart}
      />
      <main id="main">
        <section className="collection checkout">
          <div className="section-heading">
            <h2>{t.cartPage}</h2>
            <Link to="/catalog">← {t.back}</Link>
          </div>
          {!ecommerceEnabled && (
            <>
              <p className="notice">{t.cartUnavailable}</p>
              <p className="notice">{t.setupRequired}</p>
            </>
          )}
          {ecommerceEnabled && <StoreCart lang={lang} t={t} />}
          <SampleBag lang={lang} t={t} />
        </section>
      </main>
    </Chrome>
  );
}

function StoreCart({ lang, t }) {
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
      setCouponError(error?.message || t.error);
    } finally {
      setCouponPending(false);
    }
  }

  return (
    <section className="checkout-block">
      <div className="section-heading">
        <h2>{t.serverCart}</h2>
      </div>
      {cart.loading && <p role="status">{t.loading}</p>}
      {cart.error && <p className="notice error">{cart.error?.message || t.error}</p>}
      {!cart.loading && cart.items.length === 0 && (
        <>
          <p>{t.cartEmpty}</p>
          <Link className="btn btn-primary" to="/catalog">
            {t.continueShopping}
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
                    {formatMoney(
                      line.lineTotal ?? line.unitPrice * line.qty,
                      cart.currency,
                    )}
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
                  size="sm"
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
                  size="sm"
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
            {couponError && <p className="notice error">{couponError}</p>}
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
            <Link className="btn btn-primary" to="/shop/checkout">
              {t.checkout}
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}

function SampleBag({ lang, t }) {
  const { rows, setQty, clear } = useBag();

  return (
    <section className="checkout-block sample-bag">
      <div className="section-heading">
        <h2>{t.bagTitle}</h2>
        {rows.length > 0 && (
          <Button variant="outline" size="sm" onClick={clear}>
            {t.clear}
          </Button>
        )}
      </div>
      <p className="notice">{t.bagNote}</p>
      {rows.length === 0 && <p>{t.bagEmpty}</p>}
      {rows.length > 0 && (
        <>
          {rows.map((row) => {
            const card = config.products.find((c) => c.id === row.id);
            if (!card) return null;
            return (
              <div className="bag-row" key={`${row.id}:${row.option}`}>
                <div>
                  <strong>{text(card.title, lang)}</strong>
                  <p>
                    {card.variants?.[row.option]
                      ? text(card.variants[row.option], lang)
                      : ""}
                  </p>
                  <p>{money(card.price * row.qty, lang)}</p>
                </div>
                <label>
                  {t.quantity}
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={row.qty}
                    onChange={(e) => {
                      const qty = Number(e.target.value);
                      if (Number.isInteger(qty) && qty >= 1 && qty <= 20)
                        setQty(row.id, row.option, qty);
                    }}
                  />
                </label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQty(row.id, row.option, 0)}
                >
                  {t.remove}
                </Button>
              </div>
            );
          })}
          <p className="bag-total">
            {t.demoTotal}: <strong>{money(bagTotal(rows, config.products), lang)}</strong>
          </p>
          <Link className="btn btn-primary" to="/catalog">
            {t.continueShopping}
          </Link>
        </>
      )}
    </section>
  );
}
