import { Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { SeoHead } from "@/seo/SeoHead";
import { useCart } from "@/lib/cart-context";
import { useSiteLanguage } from "@/site/lib/i18n";
import { displayMoney, imageSource } from "@/site/lib/commerce";
import PageHeader from "@/site/components/PageHeader";

export default function CartPage() {
  const cart = useCart();
  const { locale, t, dir } = useSiteLanguage();
  const lines = cart.items || [];
  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "سبد خرید لوتکا" : "Your Lotka cart"} description={locale === "fa" ? "اقلام سبد شما از سرویس واقعی فروشگاه جورچین دریافت می‌شوند." : "Your cart lines and totals are retrieved from Lotka’s Joorchin shop service."} />
      <PageHeader eyebrow={t("cart.title")} title={t("cart.title")} body={t("cart.totalNote")} />
      <section className="site-shell page-content cart-page-content">
        {cart.error ? <div className="inline-alert" role="alert"><p>{t("cart.unavailable")}</p><p>{cart.error}</p><button className="button button-outline" type="button" onClick={() => cart.refresh()}>{t("cart.reopen")}</button></div> : null}
        {cart.loading ? <div className="catalog-state"><span className="loader-dot" /><p>{t("cart.loading")}</p></div> : null}
        {!cart.loading && !cart.error && !lines.length ? (
          <div className="cart-empty-page"><span className="cart-empty-icon"><ShoppingBag size={28} /></span><h2>{t("cart.emptyTitle")}</h2><p>{t("cart.emptyBody")}</p><Link className="button button-fire" to="/products">{t("cart.shop")}<ArrowLeft size={16} /></Link></div>
        ) : null}
        {!cart.loading && !cart.error && lines.length ? (
          <div className="cart-layout">
            <div className="cart-lines-panel">
              <div className="cart-list-heading"><span>{t("cart.items")}</span><span>{t("cart.subtotal")}</span></div>
              {lines.map((line) => {
                const src = imageSource(line.image);
                return <article className="cart-page-line" key={line.lineId || line.productId}>
                  <div className="cart-page-product">
                    <div className="cart-thumb cart-page-thumb">{src ? <img src={src} alt="" width="112" height="112" /> : <ShoppingBag size={22} />}</div>
                    <div><h2>{line.title}</h2>{line.sku ? <p className="muted-note">{line.sku}</p> : null}<p className="cart-line-price">{displayMoney(line.unitPrice, line.currency || cart.currency, locale)}</p></div>
                  </div>
                  <div className="cart-line-actions">
                    <div className="quantity-control"><button aria-label={t("cart.decrease")} disabled={cart.mutating || Number(line.qty) <= 1} onClick={() => cart.update(line.lineId, Number(line.qty) - 1)}><Minus size={14} /></button><span>{line.qty}</span><button aria-label={t("cart.increase")} disabled={cart.mutating || (line.maxQty && Number(line.qty) >= Number(line.maxQty))} onClick={() => cart.update(line.lineId, Number(line.qty) + 1)}><Plus size={14} /></button></div>
                    <strong>{displayMoney(line.lineTotal, line.currency || cart.currency, locale)}</strong>
                    <button className="remove-button" type="button" disabled={cart.mutating} onClick={() => cart.remove(line.lineId)}><Trash2 size={15} />{t("cart.remove")}</button>
                  </div>
                </article>;
              })}
              <div className="cart-list-foot"><button className="text-link" type="button" disabled={cart.mutating} onClick={() => cart.clear()}>{locale === "fa" ? "خالی کردن سبد" : "Clear cart"}<Trash2 size={15} /></button><Link className="text-link" to="/products">{t("cart.continue")}<ArrowLeft size={15} /></Link></div>
            </div>
            <aside className="cart-summary-card">
              <p className="section-kicker">{t("cart.title")}</p><h2>{locale === "fa" ? "خلاصهٔ سبد" : "Cart summary"}</h2>
              <div className="summary-row"><span>{t("cart.subtotal")}</span><strong>{displayMoney(cart.subtotal, cart.currency, locale)}</strong></div>
              {cart.discount > 0 ? <div className="summary-row"><span>{t("cart.discount")}</span><strong>−{displayMoney(cart.discount, cart.currency, locale)}</strong></div> : null}
              <div className="summary-row"><span>{t("cart.tax")}</span><strong>{displayMoney(cart.tax, cart.currency, locale)}</strong></div>
              <div className="summary-row"><span>{t("cart.shipping")}</span><strong>{cart.shipping ? displayMoney(cart.shippingCost, cart.currency, locale) : t("cart.shippingPending")}</strong></div>
              <div className="summary-total"><span>{t("cart.total")}</span><strong>{displayMoney(cart.total, cart.currency, locale)}</strong></div>
              <p className="muted-note">{t("cart.totalNote")}</p>
              <Link className="button button-fire button-block" to="/checkout">{t("cart.checkout")}<ArrowLeft size={17} /></Link>
            </aside>
          </div>
        ) : null}
      </section>
    </main>
  );
}
