import { useContext, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { CartContext } from "@/lib/cart-context";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { formatMoney } from "@/lib/money";
import Chrome, { Breadcrumb, num, online, outward } from "./Chrome";
import { productPath } from "./Store";

export default function Bag() {
  const cart = useContext(CartContext);
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run(operation) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await operation();
    } catch {
      setError("سبد به‌روزرسانی نشد. موجودی یا اعتبار کد را بررسی کنید.");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const disabled = busy || cart?.mutating;
  return (
    <Chrome title="سبد خرید | آرا">
      <div className="ara-shell ara-section">
        <Breadcrumb title="سبد خرید" />
        <div className="ara-page-intro">
          <p className="ara-kicker" lang="en">
            YOUR BAG
          </p>
          <h1>سبد خرید</h1>
        </div>
        {!online || !cart || cart.unavailable ? (
          <div className="ara-status">
            سبد خرید پس از اتصال فروشگاه در دسترس خواهد بود.{" "}
            <Link to="/products">مشاهدهٔ فروشگاه</Link>
          </div>
        ) : cart.loading ? (
          <div className="ara-status" role="status">
            در حال دریافت سبد…
          </div>
        ) : cart.error && !cart.items.length ? (
          <div role="alert" className="ara-status">
            دریافت سبد ممکن نشد.{" "}
            <Link to={SHOP_ROUTES.cart}>باز کردن سبد فروشگاه</Link>
          </div>
        ) : !cart.items.length ? (
          <div className="ara-status">
            <ShoppingBag aria-hidden="true" />
            <p>سبد شما هنوز خالی است.</p>
            <Link className="ara-text-link" to="/products">
              ادامهٔ خرید {outward}
            </Link>
          </div>
        ) : (
          <div className="ara-bag-grid">
            <div>
              <ul className="ara-lines">
                {cart.items.map((line) => (
                  <li key={line.lineId}>
                    {line.images?.[0] && <img src={line.images[0]} alt="" />}
                    <div>
                      <Link to={productPath(line.productId)}>{line.title}</Link>
                      {line.sku && <small dir="ltr">{line.sku}</small>}
                      <div className="ara-qty">
                        <button
                          className="ara-icon"
                          aria-label={`کاهش تعداد ${line.title}`}
                          disabled={disabled || line.qty <= 1}
                          onClick={() =>
                            run(() => cart.update(line.lineId, line.qty - 1))
                          }
                        >
                          <Minus size={16} />
                        </button>
                        <span>{num.format(line.qty)}</span>
                        <button
                          className="ara-icon"
                          aria-label={`افزایش تعداد ${line.title}`}
                          disabled={disabled || line.qty >= line.maxQty}
                          onClick={() =>
                            run(() => cart.update(line.lineId, line.qty + 1))
                          }
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          className="ara-icon"
                          aria-label={`حذف ${line.title}`}
                          disabled={disabled}
                          onClick={() => run(() => cart.remove(line.lineId))}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <span>{formatMoney(line.lineTotal, cart.currency)}</span>
                  </li>
                ))}
              </ul>
              <Link className="ara-text-link" to="/products">
                ادامهٔ خرید {outward}
              </Link>
            </div>
            <aside className="ara-summary">
              <h2>خلاصهٔ خرید</h2>
              <dl>
                {[
                  ["جمع کالاها", cart.subtotal],
                  ["تخفیف", cart.discount],
                  ["مالیات", cart.tax],
                  ["ارسال", cart.shippingCost],
                  ["جمع فعلی", cart.total],
                ]
                  .filter(([, amount], i) => amount || i === 0 || i === 4)
                  .map(([label, amount]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{formatMoney(amount, cart.currency)}</dd>
                    </div>
                  ))}
              </dl>
              <p>مبلغ نهایی پس از انتخاب روش تحویل محاسبه می‌شود.</p>
              {cart.couponCode ? (
                <button
                  type="button"
                  disabled={disabled}
                  className="ara-plain"
                  onClick={() => run(() => cart.removeCoupon())}
                >
                  حذف کد تخفیف
                </button>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const code = String(
                      new FormData(e.currentTarget).get("coupon") || "",
                    ).trim();
                    if (code) run(() => cart.applyCoupon(code));
                  }}
                >
                  <label>
                    کد تخفیف
                    <input name="coupon" required maxLength={80} />
                  </label>
                  <button className="ara-plain" disabled={disabled}>
                    اعمال کد
                  </button>
                </form>
              )}
              {error && <p role="alert">{error}</p>}
              {disabled ? (
                <p role="status">در حال به‌روزرسانی سبد…</p>
              ) : (
                <Link className="ara-button" to={SHOP_ROUTES.checkout}>
                  ادامه به ثبت سفارش {outward}
                </Link>
              )}
            </aside>
          </div>
        )}
      </div>
    </Chrome>
  );
}
