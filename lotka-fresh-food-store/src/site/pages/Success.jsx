import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock3, CreditCard, LoaderCircle, ShieldAlert, Upload } from "lucide-react";
import { getManualPayment, submitManualPaymentReceipt, useOrderPaymentResult } from "@/api/plugins/ecommerce";
import { SeoHead } from "@/seo/SeoHead";
import { useSiteLanguage } from "@/site/lib/i18n";
import { displayMoney } from "@/site/lib/commerce";

const STATUS_ICON = { paid: CheckCircle2, checking: LoaderCircle, pending: Clock3, cancelled: ShieldAlert, failed: ShieldAlert };

export default function SuccessPage() {
  const location = useLocation();
  const { locale, t, dir } = useSiteLanguage();
  const result = useOrderPaymentResult({ search: location.search });
  const [manualResult, setManualResult] = useState(null);
  const [receiptFile, setReceiptFile] = useState(null);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [receiptState, setReceiptState] = useState("idle");
  const [receiptMessage, setReceiptMessage] = useState("");
  const authority = result.order?.manualPaymentAuthority;
  const manual = manualResult?.authority === String(authority || "") ? manualResult.value : null;
  const manualError = manualResult?.authority === String(authority || "") ? manualResult.error : "";
  const status = result.state;
  const StatusIcon = STATUS_ICON[status] || ShieldAlert;
  const statusCode = (value) => String(value || "unknown").toLowerCase().replace(/[^a-z0-9_]/g, "") || "unknown";
  const statusKey = `order.statusLabels.${statusCode(status)}`;
  const translatedStatus = t(statusKey);
  const orderStatusKey = `order.statusLabels.${statusCode(result.order?.status)}`;
  const translatedOrderStatus = t(orderStatusKey);
  const statusLabel = status === "checking"
    ? t("order.loading")
    : translatedStatus !== statusKey
      ? translatedStatus
      : translatedOrderStatus !== orderStatusKey
        ? translatedOrderStatus
        : statusCode(status).replaceAll("_", " ");

  useEffect(() => {
    if (!authority) return undefined;
    let alive = true;
    const key = String(authority);
    getManualPayment(key)
      .then((value) => { if (alive) setManualResult({ authority: key, value, error: "" }); })
      .catch((error) => {
        if (alive) setManualResult({ authority: key, value: null, error: error instanceof Error ? error.message : t("order.paymentDetailsError") });
      });
    return () => { alive = false; };
  }, [authority, t]);

  async function onSubmitReceipt(event) {
    event.preventDefault();
    if (!receiptFile || !authority) return;
    setReceiptState("sending");
    setReceiptMessage("");
    try {
      await submitManualPaymentReceipt(String(authority), receiptFile, trackingNumber.trim() || undefined);
      setReceiptState("sent");
      setReceiptMessage(t("order.receiptSent"));
      setReceiptFile(null);
    } catch (error) {
      setReceiptState("error");
      setReceiptMessage(error instanceof Error ? error.message : t("order.receiptError"));
    }
  }

  const order = result.order || {};
  const items = Array.isArray(order.items) ? order.items : [];
  const orderTotal = order.total ?? order.amount ?? 0;

  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "وضعیت سفارش لوتکا" : "Lotka order status"} description={locale === "fa" ? "وضعیت سفارش از سرویس فروشگاه جورچین دریافت و پس از بازگشت درگاه به‌صورت امن تأیید می‌شود." : "Order status comes from Joorchin Ecommerce and gateway returns are verified by the shop service."} />
      <section className="order-result-shell site-shell">
        <div className={`order-result-card order-result-${status}`}>
          <div className="order-result-mark"><StatusIcon size={30} /></div>
          <p className="section-kicker">LOTKA · {t("order.title")}</p>
          <h1>{statusLabel}</h1>
          {status === "checking" ? <p>{t("order.loading")}</p> : null}
          {result.message ? <p className="order-result-message" role={status === "failed" ? "alert" : "status"}>{result.message}</p> : null}
          {!result.orderId ? <p className="inline-alert" role="status">{t("order.notFound")}</p> : null}
          {result.orderId ? <div className="order-reference"><span>{t("order.id")}</span><strong dir="ltr">{result.orderId}</strong></div> : null}
          {result.orderId && result.order ? (
            <>
              <div className="order-confirmed-total"><span>{t("order.total")}</span><strong>{displayMoney(orderTotal, order.currency || "IRR", locale)}</strong></div>
              {status === "pending" && order.paymentMethod === "cod" ? <p className="order-result-message">{t("order.codPending")}</p> : null}
              {status === "pending" && order.paymentMethod === "online" ? <p className="order-result-message">{t("order.paymentPending")}</p> : null}
              {status === "failed" ? <p className="order-result-message">{t("order.paymentFailed")}</p> : null}
              {status === "cancelled" ? <p className="order-result-message">{t("order.paymentCancelled")}</p> : null}
              {items.length ? <div className="order-items-list"><h2>{t("order.items")}</h2>{items.map((item, index) => <div className="order-item-row" key={item.lineId || item.productId || index}><span>{item.qty || 1} × {item.title || item.name}</span><strong>{displayMoney(item.lineTotal ?? item.total ?? item.unitPrice ?? 0, order.currency || "IRR", locale)}</strong></div>)}</div> : null}
              {authority ? (
                <section className="manual-payment-panel">
                  <div className="manual-payment-heading"><CreditCard size={18} /><h2>{locale === "fa" ? "اطلاعات واریز" : "Transfer details"}</h2></div>
                  {manualError ? <p className="form-message form-message-error" role="alert">{manualError}</p> : null}
                  {!manual && !manualError ? <p className="muted-note">{t("common.loading")}</p> : null}
                  {manual?.destination ? <div className="payment-destination"><span>{t("order.cardNumber")}</span><strong dir="ltr">{manual.destination.cardNumber}</strong><span>{t("order.cardHolder")}</span><strong>{manual.destination.cardHolder}</strong></div> : null}
                  <form className="receipt-form" onSubmit={onSubmitReceipt}>
                    <label className="field"><span>{t("order.receiptFile")}</span><input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required onChange={(event) => setReceiptFile(event.target.files?.[0] || null)} /></label>
                    <label className="field"><span>{t("order.trackingNumber")}</span><input value={trackingNumber} maxLength={120} onChange={(event) => setTrackingNumber(event.target.value)} /></label>
                    {receiptMessage ? <p className={receiptState === "error" ? "form-message form-message-error" : "form-message form-message-success"} role={receiptState === "error" ? "alert" : "status"}>{receiptMessage}</p> : null}
                    <button className="button button-fire" type="submit" disabled={receiptState === "sending" || receiptState === "sent" || !receiptFile || !authority}>{receiptState === "sending" ? t("order.receiptSending") : t("order.submitReceipt")}<Upload size={16} /></button>
                  </form>
                </section>
              ) : null}
            </>
          ) : null}
          {result.message && result.orderId && order.paymentMethod === "online" && status === "pending" ? <button className="button button-outline" type="button" onClick={() => result.retry().catch(() => undefined)}>{t("order.retryPayment")}<ArrowLeft size={15} /></button> : null}
          <div className="order-result-actions"><Link className="button button-fire" to="/products">{t("order.shop")}<ArrowLeft size={16} /></Link><Link className="button button-outline" to="/auth">{t("order.account")}</Link></div>
          {new URLSearchParams(location.search).get("payment") === "handoff-missing" ? <p className="muted-note">{t("checkout.providerMissing")}</p> : null}
        </div>
      </section>
    </main>
  );
}
