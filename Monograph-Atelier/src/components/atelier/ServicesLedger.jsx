import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { track } from "@/api/joorchin";
import { isJoorchinConfigured, listModel } from "@/lib/joorchin-sdk";
import { ALL_SERVICES, SERVICES } from "@/data/artworks";
import { ATELIER_VIEWPORT, ledgerRowReveal, sectionHeaderReveal } from "./atelierMotion";

function bookService(service) {
  track("service_booking_click", { service: String(service.num || service.title || "") });
  const event = new CustomEvent("monograph:prefill-booking", {
    detail: {
      type: service.bookingType || "عکاسی معماری و فضا",
      message: `درخواست رزرو «${service.title}» — بازه تحویل ${service.time} — ${service.price}`,
    },
  });
  window.dispatchEvent(event);
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function ServicesLedger({ standalone = false }) {
  const fallbackItems = standalone ? ALL_SERVICES : SERVICES;
  const [backendItems, setBackendItems] = useState(null);
  const items = backendItems ?? fallbackItems;

  useEffect(() => {
    if (!isJoorchinConfigured()) return;
    let active = true;
    listModel("service", {
      ...(standalone ? {} : { filter: { featured: true } }),
      sort: "created_at",
      limit: 50,
    })
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        setBackendItems(
          rows.map((row, index) => ({
            ...row,
            id: row._id || row.id || `service-${index}`,
            num: row.num || String(index + 1).padStart(2, "0"),
          })),
        );
      })
      .catch(() => {
        /* keep static services fallback */
      });
    return () => {
      active = false;
    };
  }, [standalone]);

  return (
    <section
      id="services"
      className="atelier-section"
      style={standalone ? { paddingTop: "3rem" } : undefined}
    >
      <div className="atelier-container">
        {!standalone && (
          <Motion.div
            className="services-head"
            variants={sectionHeaderReveal}
            initial="hidden"
            whileInView="visible"
            viewport={ATELIER_VIEWPORT}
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
          </Motion.div>
        )}

        <div className="services-ledger">
          {items.map((service, index) => (
            <Motion.div
              key={service.id}
              className="service-row"
              variants={ledgerRowReveal}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={ATELIER_VIEWPORT}
            >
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
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
