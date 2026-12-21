import { APP_ID } from "@/api/joorchin";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import {
  getManualPayment,
  submitManualPaymentReceipt,
} from "@/api/plugins/ecommerce";
import { queryKeys } from "@/api/hooks";
import { SeoHead } from "@/seo/SeoHead";
import Chrome, { useLanguage } from "./Chrome";
import { words } from "./shared";

/**
 * Card-to-card settlement. The transfer destination and amount come from the
 * server for this order authority; the shopper uploads the receipt and the
 * server verifies it. The order is only confirmed once the server says so —
 * this page never marks a payment successful on its own.
 */
export default function CardToCardPage() {
  const [lang] = useLanguage();
  const t = words[lang];
  const { authority = "" } = useParams();
  const navigate = useNavigate();
  const configured = Boolean(APP_ID?.trim());
  const [file, setFile] = useState(null);
  const [tracking, setTracking] = useState("");
  const [uploading, setUploading] = useState(false);
  const [receiptError, setReceiptError] = useState("");

  const manual = useQuery({
    queryKey: [...queryKeys.plugin("ecommerce"), "manual-payment", authority],
    queryFn: () => getManualPayment(authority),
    enabled: configured && Boolean(authority),
  });

  async function submitReceipt() {
    if (!file || uploading) return;
    setUploading(true);
    setReceiptError("");
    try {
      await submitManualPaymentReceipt(authority, file, tracking.trim() || undefined);
      // The server verifies the receipt; the order result page polls the
      // authoritative order status until it settles.
      const orderId = manual.data?.orderId;
      navigate(`/shop/order-success?order=${encodeURIComponent(orderId || "")}`);
    } catch (error) {
      setReceiptError(error?.message || t.error);
    } finally {
      setUploading(false);
    }
  }

  return (
    <Chrome>
      <SeoHead title={t.cardToCard} description={t.cardToCardHint} />
      <main id="main">
        <section className="collection checkout">
          <div className="section-heading">
            <h2>{t.cardToCard}</h2>
            <Link to="/catalog">← {t.back}</Link>
          </div>
          {!configured && (
            <>
              <p className="notice">{t.setupRequired}</p>
              <Link className="btn btn-primary" to="/">
                {t.continueShopping}
              </Link>
            </>
          )}
          {configured && !authority && (
            <>
              <p className="notice">{t.checkoutUnavailable}</p>
              <Link className="btn btn-primary" to="/">
                {t.continueShopping}
              </Link>
            </>
          )}
          {configured && authority && (
            <div className="checkout-grid">
              <div className="checkout-lines">
                <p className="notice">{t.cardToCardHint}</p>
                {manual.isLoading && <p role="status">{t.loading}</p>}
                {manual.isError && (
                  <p className="notice error">{manual.error?.message || t.error}</p>
                )}
                {manual.data && (
                  <>
                    <dl className="spec-list">
                      <div>
                        <dt>{t.orderNumber}</dt>
                        <dd>{manual.data.orderId || authority}</dd>
                      </div>
                      <div>
                        <dt>{t.orderTotal}</dt>
                        <dd>{formatMoney(manual.data.amount, manual.data.currency)}</dd>
                      </div>
                      <div>
                        <dt>{t.destination}</dt>
                        <dd>
                          {manual.data.destination?.cardHolder || "—"} ·{" "}
                          {manual.data.destination?.cardNumber || "—"}
                        </dd>
                      </div>
                      <div>
                        <dt>{t.status}</dt>
                        <dd>{String(manual.data.status || "")}</dd>
                      </div>
                    </dl>
                    <fieldset>
                      <legend>{t.receipt}</legend>
                      <label>
                        {t.uploadReceipt}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,application/pdf"
                          onChange={(e) => setFile(e.target.files?.[0] || null)}
                        />
                      </label>
                      <label>
                        {t.trackingNumber}
                        <input
                          value={tracking}
                          onChange={(e) => setTracking(e.target.value)}
                        />
                      </label>
                      {receiptError && <p className="notice error">{receiptError}</p>}
                      <Button onClick={submitReceipt} disabled={!file || uploading}>
                        {uploading ? t.uploading : t.confirmPayment}
                      </Button>
                    </fieldset>
                  </>
                )}
              </div>
              <aside className="checkout-totals">
                <h2>{t.orderSummary}</h2>
                <p className="notice">{t.paymentHint}</p>
                <Link className="btn btn-primary" to="/catalog">
                  {t.continueShopping}
                </Link>
              </aside>
            </div>
          )}
        </section>
      </main>
    </Chrome>
  );
}
