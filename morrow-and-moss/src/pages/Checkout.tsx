import { ArrowLeft, LockKeyhole, ShoppingBag } from "lucide-react";
import { Link } from "@/lib/router";
import { getProduct } from "@/lib/catalog";
import { useCart } from "@/components/storefront";
import { useLanguage, usePageTitle } from "@/components/language-provider";

export function CheckoutPage() {
  const { items, subtotal } = useCart();
  const { t, price, number, optionName, localizeProduct } = useLanguage();
  usePageTitle(t("checkoutPreview"));
  return (
    <main className="checkout-page">
      <div className="container-wide checkout-container">
        <div className="breadcrumbs">
          <Link href="/">{t("home")}</Link>
          <span>/</span>
          <span>{t("checkoutPreview")}</span>
        </div>
        <div className="checkout-heading">
          <p className="eyebrow">{t("nextFavorites")}</p>
          <h1>
            {t("checkout")} <em>{t("previewEmphasis")}</em>
          </h1>
          <p>{t("checkoutIntro")}</p>
        </div>
        {items.length ? (
          <div className="checkout-layout">
            <div className="checkout-form-panel">
              <div className="checkout-alert">
                <LockKeyhole size={23} strokeWidth={1.5} />
                <div>
                  <strong>{t("noPayments")}</strong>
                  <p>{t("previewBody")}</p>
                </div>
              </div>
              <h2>{t("contactShipping")}</h2>
              <p className="checkout-form-help">{t("formHelp")}</p>
              <div className="checkout-fields">
                <label>
                  {t("emailLabel")}
                  <input
                    type="email"
                    dir="ltr"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>
                <div className="field-row">
                  <label>
                    {t("firstName")}
                    <input
                      type="text"
                      dir="auto"
                      placeholder={t("firstName")}
                      autoComplete="given-name"
                    />
                  </label>
                  <label>
                    {t("lastName")}
                    <input
                      type="text"
                      dir="auto"
                      placeholder={t("lastName")}
                      autoComplete="family-name"
                    />
                  </label>
                </div>
                <label>
                  {t("address")}
                  <input
                    type="text"
                    dir="auto"
                    placeholder={t("streetAddress")}
                    autoComplete="street-address"
                  />
                </label>
                <div className="field-row">
                  <label>
                    {t("city")}
                    <input
                      type="text"
                      dir="auto"
                      placeholder={t("city")}
                      autoComplete="address-level2"
                    />
                  </label>
                  <label>
                    {t("zip")}
                    <input
                      type="text"
                      inputMode="numeric"
                      dir="auto"
                      placeholder={t("zip")}
                      autoComplete="postal-code"
                    />
                  </label>
                </div>
              </div>
              <button className="button button-disabled" disabled>
                {t("paymentSoon")} <LockKeyhole size={17} />
              </button>
              <p className="checkout-small-note">{t("noCharge")}</p>
              <Link href="/shop" className="text-link checkout-return">
                <ArrowLeft size={17} /> {t("keepShopping")}
              </Link>
            </div>
            <div className="checkout-summary">
              <h2>{t("orderSummary")}</h2>
              <div className="checkout-summary-items">
                {items.map((item) => {
                  const product = getProduct(item.id);
                  if (!product) return null;
                  const localized = localizeProduct(product);
                  return (
                    <div
                      className="checkout-summary-item"
                      key={`${item.id}-${item.option}`}
                    >
                      <div className="checkout-summary-image">
                        <img src={product.image} alt={localized.name} />
                        <span>{number(item.quantity)}</span>
                      </div>
                      <div>
                        <strong>{localized.name}</strong>
                        <p>{optionName(item.option)}</p>
                      </div>
                      <bdi>{price(product.price * item.quantity)}</bdi>
                    </div>
                  );
                })}
              </div>
              <div className="summary-line">
                <span>{t("subtotal")}</span>
                <bdi>{price(subtotal)}</bdi>
              </div>
              <div className="summary-line">
                <span>{t("shipping")}</span>
                <span>
                  {subtotal >= 150 ? t("free") : t("calculatedLater")}
                </span>
              </div>
              <div className="summary-total">
                <span>{t("estimatedTotal")}</span>
                <strong>
                  <bdi>{price(subtotal)}</bdi>
                </strong>
              </div>
              <p className="summary-note">{t("summaryNote")}</p>
            </div>
          </div>
        ) : (
          <div className="checkout-empty">
            <ShoppingBag size={42} strokeWidth={1} />
            <h2>{t("cartEmpty")}</h2>
            <p>{t("checkoutEmpty")}</p>
            <Link href="/shop" className="button button-dark">
              {t("exploreShop")}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
