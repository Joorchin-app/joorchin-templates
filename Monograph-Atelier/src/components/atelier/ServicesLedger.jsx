import { SERVICES } from "@/data/artworks";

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

export default function ServicesLedger() {
  return (
    <section id="services" className="atelier-section">
      <div className="atelier-container">
        <div className="services-head">
          <span className="section-kicker">06 — COMMISSION LEDGER</span>
          <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
            دفتر خدمات <strong>آتلیه</strong>
          </h2>
        </div>

        <div className="services-ledger">
          {SERVICES.map((service) => (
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
