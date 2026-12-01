/**
 * tazeh market — delivery info dialog.
 *
 * Static informational dialog: delivery areas, schedule, slots and fees. No
 * API calls — pure ported editorial content.
 */

import { useLanguage } from "./LanguageContext";
import { Close, Truck, Calendar, MapPin, Clock, Check } from "@/lib/icons";
import { deliveryAreas, deliveryAreasFa, deliverySlots, deliveryDates, DELIVERY_FEE, FREE_DELIVERY } from "@/lib/catalog";

export default function DeliveryDialog({ open, onClose }) {
  const { L, lang } = useLanguage();
  if (!open) return null;

  const dates = deliveryDates();

  return (
    <div className="tazeh-drawer-overlay" onClick={onClose} aria-hidden="true">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={L("Delivery information", "اطلاعات تحویل")}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          inset: "50% 50% auto auto",
          transform: "translate(50%, -50%)",
          width: "min(92vw, 34rem)",
          maxHeight: "88vh",
          overflowY: "auto",
          background: "var(--color-surface)",
          borderRadius: "1.25rem",
          boxShadow: "var(--shadow-lg, 0 16px 40px rgb(0 0 0 / 0.12))",
          zIndex: 51,
          animation: "overlay-in 200ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="tazeh-drawer-head">
          <h2 className="tazeh-dialog-title">{L("Delivery information", "اطلاعات تحویل")}</h2>
          <button type="button" className="tazeh-icon-btn" onClick={onClose} aria-label={L("Close", "بستن")}>
            <Close size={20} />
          </button>
        </div>
        <div style={{ padding: "0 1.5rem 1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div className="tazeh-dialog-body">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <Truck size={18} /> {L("Same-day delivery", "تحویل همین امروز")}
            </div>
            <p className="tazeh-form-note" style={{ margin: "0.4rem 0 0" }}>
              {L("Order by noon and receive your chilled order later today.", "تا قبل از ظهر سفارش دهید و سفارش خنک خود را همان امروز دریافت کنید.")}
            </p>
          </div>

          <div className="tazeh-dialog-body">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <MapPin size={18} /> {L("Delivery areas", "مناطق تحویل")}
            </div>
            <div className="tazeh-option-grid" style={{ marginTop: "0.5rem" }}>
              {deliveryAreas.map((a) => (
                <span key={a} className="tazeh-option" style={{ cursor: "default" }}>
                  {lang === "fa" ? deliveryAreasFa[a] : a}
                </span>
              ))}
            </div>
          </div>

          <div className="tazeh-dialog-body">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <Calendar size={18} /> {L("Delivery days", "روزهای تحویل")}
            </div>
            <div className="tazeh-option-grid" style={{ marginTop: "0.5rem" }}>
              {dates.map((d) => (
                <span key={d} className="tazeh-option" style={{ cursor: "default" }}>{d}</span>
              ))}
            </div>
          </div>

          <div className="tazeh-dialog-body">
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <Clock size={18} /> {L("Delivery slots", "بازه‌های تحویل")}
            </div>
            <div className="tazeh-option-grid" style={{ marginTop: "0.5rem" }}>
              {deliverySlots.map((s) => (
                <span key={s} className="tazeh-option" style={{ cursor: "default" }}>{s}</span>
              ))}
            </div>
          </div>

          <div className="tazeh-dialog-body" style={{ background: "var(--color-neutral-100, var(--subtle))", borderRadius: "1rem", padding: "1rem 1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <Check size={18} /> {L("Fees", "هزینه‌ها")}
            </div>
            <p className="tazeh-form-note" style={{ margin: "0.4rem 0 0" }}>
              {L(`Delivery fee AED ${DELIVERY_FEE}. Free on orders over AED ${FREE_DELIVERY}.`, `هزینه تحویل ${DELIVERY_FEE} درهم. برای سفارشات بالای ${FREE_DELIVERY} درهم رایگان است.`)}
            </p>
          </div>

          <button type="button" className="tazeh-btn tazeh-btn-primary tazeh-btn-block" onClick={onClose}>
            {L("Done", "تموم")}
          </button>
        </div>
      </div>
    </div>
  );
}
