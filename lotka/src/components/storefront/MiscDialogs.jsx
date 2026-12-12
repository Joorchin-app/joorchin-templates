/**
 * tazeh market — tracking, contact and privacy dialogs.
 *
 * Tracking: takes an order reference (TZ-\d{5,9}) + phone and calls
 * `trackOrder()`. Contact: submits through the Forms plugin's signed-out
 * contact inbox. Privacy: static policy copy. Both requests surface real errors — no fixture or
 * localStorage fallback after an API failure.
 */

import { useState } from "react";
import { useLanguage } from "./LanguageContext";
import { trackOrder } from "@/api/plugins/ecommerce";
import { submitContactMessage } from "@/api/plugins/forms";
import { Close, Package, Phone, Check, ArrowRight } from "@/lib/icons";
import { normalizePhone } from "@/lib/catalog";

function Overlay({ onClose, children, label }) {
  return (
    <div className="tazeh-drawer-overlay" onClick={onClose} aria-hidden="true">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          inset: "50% 50% auto auto",
          transform: "translate(50%, -50%)",
          width: "min(92vw, 28rem)",
          maxHeight: "88vh",
          overflowY: "auto",
          background: "var(--color-surface)",
          borderRadius: "1.25rem",
          boxShadow: "var(--shadow-lg, 0 16px 40px rgb(0 0 0 / 0.12))",
          zIndex: 51,
          animation: "overlay-in 200ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function DialogShell({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <Overlay onClose={onClose} label={title}>
      <div className="tazeh-drawer-head">
        <h2 className="tazeh-dialog-title">{title}</h2>
        <button type="button" className="tazeh-icon-btn" onClick={onClose} aria-label="Close">
          <Close size={20} />
        </button>
      </div>
      <div style={{ padding: "0 1.5rem 1.5rem" }}>{children}</div>
    </Overlay>
  );
}

export function TrackingDialog({ open, onClose }) {
  const { L } = useLanguage();
  const [ref, setRef] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const refValid = /^TZ-\d{5,9}$/.test(ref.trim());
  const phoneValid = /^9715\d{8}$/.test(normalizePhone(phone));
  const canSearch = refValid && phoneValid && status !== "loading";

  async function search(event) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    setResult(null);
    try {
      const track = await trackOrder(ref.trim());
      setResult(track);
      setStatus("done");
    } catch (err) {
      setError(err?.message || L("Could not track this order.", "اقرار برای این سفارش ممکن نشد."));
      setStatus("error");
    }
  }

  return (
    <DialogShell open={open} onClose={onClose} title={L("Track your order", "پیگیری سفارش")}>
      <form className="tazeh-dialog-body" onSubmit={search}>
        <div className="tazeh-field">
          <label htmlFor="tr-ref">{L("Order reference (TZ-xxxxx)", "شماره سفارش (TZ-xxxxx)")}</label>
          <input
            id="tr-ref"
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            placeholder="TZ-12345"
            maxLength={20}
          />
          {ref && !refValid ? <span className="tazeh-error">{L("Format: TZ- followed by digits.", "شکل: TZ- و سپس اعداد.")}</span> : null}
        </div>
        <div className="tazeh-field">
          <label htmlFor="tr-phone">{L("Mobile number (UAE)", "شماره موبایل (امارات)")}</label>
          <input
            id="tr-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            inputMode="tel"
            maxLength={15}
          />
          {phone && !phoneValid ? <span className="tazeh-error">{L("Enter a valid UAE mobile number.", "یک شماره موبایل اماراتی معتبر وارد کنید.")}</span> : null}
        </div>
        <button type="submit" className="tazeh-btn tazeh-btn-primary tazeh-btn-block" disabled={!canSearch}>
          {status === "loading" ? L("Searching…", "در حال جستجو…") : L("Track order", "پیگیری سفارش")}
        </button>

        {status === "error" && error ? <p className="tazeh-error">{error}</p> : null}

        {status === "done" && result ? (
          <div className="tazeh-dialog-success" style={{ background: "var(--color-neutral-100, var(--subtle))", borderRadius: "1rem", padding: "1.25rem" }}>
            <span className="tazeh-success-icon"><Package size={32} /></span>
            <p className="tazeh-form-note" style={{ margin: 0 }}>
              {L("Status", "وضعیت")}: <strong>{result.status || "—"}</strong>
            </p>
            {result.trackingNumber ? (
              <p className="tazeh-form-note" style={{ margin: 0 }}>
                {L("Tracking number", "شماره پیگیری")}: <strong>{result.trackingNumber}</strong>
              </p>
            ) : null}
            {result.eta ? (
              <p className="tazeh-form-note" style={{ margin: 0 }}>
                {L("Estimated arrival", "ارسال اكتشفی")}: <strong>{result.eta}</strong>
              </p>
            ) : null}
          </div>
        ) : null}
      </form>
    </DialogShell>
  );
}

export function ContactDialog({ open, onClose }) {
  const { L } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [error, setError] = useState("");

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canSubmit = name.trim() && emailValid && message.trim() && status !== "loading";

  async function submit(event) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setStatus("done");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err?.message || L("Your message could not be sent.", "پیام شما ارسال نشد."));
      setStatus("error");
    }
  }

  return (
    <DialogShell open={open} onClose={onClose} title={L("Contact us", "با ما تماس بگیرید")}>
      {status === "done" ? (
        <div className="tazeh-dialog-success">
          <span className="tazeh-success-icon"><Check size={36} /></span>
          <h2 className="tazeh-dialog-title">{L("Message sent", "پیام ارسال شد")}</h2>
          <p className="tazeh-form-note">{L("We'll get back to you shortly.", "به‌سرعت با شما تماس می‌گیریم.")}</p>
          <button type="button" className="tazeh-btn tazeh-btn-primary" onClick={onClose}>
            {L("Done", "تموم")}
          </button>
        </div>
      ) : (
        <form className="tazeh-dialog-body" onSubmit={submit}>
          <div className="tazeh-field">
            <label htmlFor="ct-name">{L("Name", "نام")}</label>
            <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} />
          </div>
          <div className="tazeh-field">
            <label htmlFor="ct-email">{L("Email", "ایمیل")}</label>
            <input id="ct-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} />
            {email && !emailValid ? <span className="tazeh-error">{L("Enter a valid email address.", "ایمیل معتبر وارد کنید.")}</span> : null}
          </div>
          <div className="tazeh-field">
            <label htmlFor="ct-msg">{L("Message", "پیام")}</label>
            <textarea id="ct-msg" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} />
          </div>
          {status === "error" && error ? <p className="tazeh-error">{error}</p> : null}
          <button type="submit" className="tazeh-btn tazeh-btn-primary tazeh-btn-block" disabled={!canSubmit}>
            {status === "loading" ? L("Sending…", "در حال ارسال…") : L("Send message", "ارسال پیام")}
          </button>
        </form>
      )}
    </DialogShell>
  );
}

export function PrivacyDialog({ open, onClose }) {
  const { L } = useLanguage();
  return (
    <DialogShell open={open} onClose={onClose} title={L("Privacy policy", "سیاست حفظ حریم خصوصی")}>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "var(--color-muted, var(--color-ink))", fontSize: "0.92rem", lineHeight: 1.7 }}>
        <p style={{ margin: 0 }}>
          {L(
            "tazeh market values your privacy. We collect only the information needed to process your orders and messages — your name, contact details and delivery address.",
            "تازِه‌مارکت به حریم خصوصی شما احترام می‌گذارد. تنها اطلاعاتی را که برای انجام سفارشات و پیام‌های شما نیاز است — نام، اطلاعات تماس و آدرس تحویل — گردآوری می‌کنیم.",
          )}
        </p>
        <p style={{ margin: 0 }}>
          {L(
            "Order data is stored on the store's secure platform to fulfil delivery and provide order tracking. We do not sell your data to third parties.",
            "داده‌های سفارش بر روی پلتفرم امن فروشگاه ذخیره می‌شود تا تحویل و پیگیری را انجام دهد. اطلاعات شما را به طرف‌های سوم نمی‌فروشیم.",
          )}
        </p>
        <p style={{ margin: 0 }}>
          {L(
            "You may request the deletion of your data by contacting us through the contact form.",
            "با تماس از طریق فرم تماس می‌توانید درخواست حذف داده‌های خود را کنید.",
          )}
        </p>
        <button type="button" className="tazeh-btn tazeh-btn-ghost tazeh-btn-block" onClick={onClose}>
          <ArrowRight size={16} /> {L("Close", "بستن")}
        </button>
      </div>
    </DialogShell>
  );
}
