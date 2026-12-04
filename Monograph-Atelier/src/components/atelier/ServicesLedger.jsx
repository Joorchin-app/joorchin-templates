import { Link } from "react-router-dom";
import { ALL_SERVICES, SERVICES } from "@/data/artworks";

function bookService(service) {
  const event = new CustomEvent("monograph:prefill-booking", {
    detail: {
      type: service.bookingType,
      message: `درخواست رزرو «${service.title}» — بازه تحویل ${service.time} — ${service.price}`,
    },
  });
  window.dispatchEvent(event);
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function ServicesLedger({ standalone = false }) {
  const items = standalone ? ALL_SERVICES : SERVICES;

  return (
    <section
      id="services"
      className="atelier-section"
      style={standalone ? { paddingTop: "3rem" } : undefined}
    >
      <div className="atelier-container">
        {!standalone && (
          <div
            className="services-head"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <span className="section-kicker">06 — COMMISSION LEDGER</span>
              <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
                دفتر خدمات <strong>آتلیه</strong>
              </h2>
            </div>
            <Link
              to="/services-ledger"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "var(--accent)",
                textDecoration: "none",
                borderBottom: "1px solid var(--hairline)",
                paddingBottom: "0.25rem",
              }}
            >
              OPEN FULL SERVICES LEDGER ←
            </Link>
          </div>
        )}

        <div className="services-ledger">
          {items.map((service) => (
            <div key={service.id} className="service-row">
              <span className="srv-num">{service.num}</span>
              <div className="srv-title">
                {service.title}
                <small>{service.en}</small>
              </div>
              <div className="srv-scope">
                <span className="srv-label">SCOPE</span>
                {service.scope}
              </div>
              <div className="srv-time">
                <span className="srv-label">TURNAROUND</span>
                {service.time}
              </div>
              <div className="srv-price">
                <span className="srv-label">STARTING</span>
                {service.price}
              </div>
              <div className="srv-cta">
                <button type="button" className="btn-ghost" onClick={() => bookService(service)}>
                  رزرو <span aria-hidden="true">←</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
