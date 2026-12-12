import { APP_ID } from "@/api/joorchin";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { useOrderPaymentResult } from "@/api/plugins/ecommerce";
import Chrome, { useLanguage } from "./Chrome";
import { words } from "./shared";

/**
 * Order result. The gateway/bridge query is only a hint: the page confirms
 * with the server (at most once per return) and reads the order back, so the
 * final status is always server-owned. No success is claimed before the
 * server says so.
 */
export default function OrderSuccessPage() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("order") || "";
  const configured = Boolean(APP_ID?.trim());
  const search = searchParams.toString() ? `?${searchParams.toString()}` : "";
  const result = useOrderPaymentResult({
    orderId: orderId || undefined,
    search,
  });

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        <section className="collection checkout">
          <div className="section-heading">
            <h2>{t.checkout}</h2>
            <Link to="/">← {t.back}</Link>
          </div>
          {!configured && (
            <>
              <p className="notice">{t.setupRequired}</p>
              <Link className="cta" to="/">
                {t.continueShopping} ↗
              </Link>
            </>
          )}
          {configured && !orderId && (
            <>
              <p className="notice">{t.orderPending}</p>
              <Link className="cta" to="/">
                {t.continueShopping} ↗
              </Link>
            </>
          )}
          {configured && orderId && (
            <div className="checkout-grid">
              <div className="checkout-lines">
                <p role="status">
                  {result.state === "checking" && t.checking}
                  {result.state === "paid" && t.orderConfirmed}
                  {result.state === "pending" && t.orderPending}
                  {result.state === "cancelled" && t.orderCancelled}
                  {result.state === "failed" &&
                    `${t.orderFailed}${result.message ? ` — ${result.message}` : ""}`}
                </p>
                {result.state === "pending" && (
                  <Button onClick={() => result.retry()}>{t.retry}</Button>
                )}
                {result.state === "failed" && (
                  <Button variant="outline" onClick={() => result.refresh()}>
                    {t.refresh}
                  </Button>
                )}
                {result.sandbox && (
                  <p className="notice">
                    {lang === "fa"
                      ? "پرداخت نمونه (ساندباکس) — نتیجه را سرور تأیید می‌کند."
                      : "Sandbox (test) payment — the server still verifies the result."}
                  </p>
                )}
              </div>
              <aside className="checkout-totals">
                <h2>{t.orderSummary}</h2>
                <dl>
                  <div>
                    <dt>{t.orderNumber}</dt>
                    <dd>{result.orderId || orderId}</dd>
                  </div>
                  {result.order && (
                    <>
                      <div>
                        <dt>{t.status}</dt>
                        <dd>{String(result.order.status || result.order.paymentStatus || "")}</dd>
                      </div>
                      <div className="grand">
                        <dt>{t.orderTotal}</dt>
                        <dd>
                          {formatMoney(
                            result.order.total ?? result.order.amount,
                            result.order.currency,
                          )}
                        </dd>
                      </div>
                    </>
                  )}
                </dl>
                <Link className="cta" to="/">
                  {t.continueShopping} ↗
                </Link>
              </aside>
            </div>
          )}
        </section>
      </main>
    </Chrome>
  );
}
