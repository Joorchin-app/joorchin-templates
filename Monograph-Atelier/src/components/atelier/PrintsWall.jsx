import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { track } from "@/api/joorchin";
import { isJoorchinConfigured, listModel } from "@/lib/joorchin-sdk";
import { PRINTS } from "@/data/artworks";
import { handleImageError, resolveArtworkImage } from "./artUtils";
import { ATELIER_VIEWPORT, plateReveal, sectionHeaderReveal } from "./atelierMotion";

function requestPrint(print) {
  track("print_inquiry_click", { frame: String(print.frame || "") });
  const event = new CustomEvent("monograph:prefill-booking", {
    detail: {
      type: "استعلام خرید نسخه محدود",
      message: `استعلام خرید اثر «${print.title}» (${print.frame}) — ${print.edition} — ${print.size} — ${print.price} ${print.currency}`,
    },
  });
  window.dispatchEvent(event);
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function PrintsWall({ standalone = false }) {
  const [prints, setPrints] = useState(PRINTS);

  useEffect(() => {
    if (!isJoorchinConfigured()) return;
    let active = true;
    listModel("print_edition", { sort: "created_at", limit: 50 })
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        setPrints(
          rows.map((row, index) => ({
            ...row,
            id: row._id || row.id || `print-${index}`,
            frame: row.frame || `${String(index + 1).padStart(2, "0")}A`,
            edition: row.edition || "EDITION 01 / 10",
            size: row.size || "60 × 90 CM",
            paper: row.paper || "HAHNEMÜHLE BARYTA",
            year: row.year || "۱۴۰۵",
            currency: row.currency || "تومان",
          })),
        );
      })
      .catch(() => {
        /* keep static PRINTS fallback */
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="prints"
      className="atelier-section"
      style={standalone ? { paddingTop: "3rem" } : undefined}
    >
      <div className="atelier-container">
        {!standalone && (
          <Motion.div
            className="prints-head"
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
              <span className="section-kicker">05 — LIMITED EDITION FINE ART PRINTS</span>
              <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
                نسخه‌های <strong>محدود</strong> چاپی
              </h2>
              <p style={{ maxWidth: "50ch", marginTop: "1.2rem", fontSize: 13.5, lineHeight: 2.1, color: "var(--text-muted)" }}>
                هر اثر در تیراژ حداکثر ۱۰ نسخه روی کاغذهای آرشیوی Hahnemühle چاپ،
                با دست امضا و همراه شناسنامه اصالت و شماره نسخه عرضه می‌شود.
              </p>
            </div>
            <Link
              to="/prints-wall"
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
              OPEN DEDICATED PRINTS WALL ←
            </Link>
          </Motion.div>
        )}

        <div className="prints-grid">
          {prints.map((print, index) => (
            <Motion.article
              key={print.id}
              className="print-card"
              variants={plateReveal}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={ATELIER_VIEWPORT}
            >
              <div className="print-image-wrap">
                <img src={resolveArtworkImage(print)} alt={print.title} loading="lazy" onError={handleImageError} />
                <span className="print-edition">{print.edition}</span>
                <span className="print-frame-id">FRAME {print.frame}</span>
              </div>
              <h3 className="print-title">{print.title}</h3>
              <div className="print-en">{print.en}</div>
              <div className="print-specs">
                <div className="spec-row">
                  <span className="spec-key">ابعاد</span>
                  <span className="spec-val">{print.size}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">کاغذ</span>
                  <span className="spec-val">{print.paper}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">سال تولید</span>
                  <span className="spec-val">{print.year}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">گواهی</span>
                  <span className="spec-val">SIGNED + COA</span>
                </div>
              </div>
              <div className="print-price">
                <span className="price-label">قیمت نسخه موجود</span>
                <span className="price-value">
                  {print.price}
                  <small>{print.currency}</small>
                </span>
              </div>
              <div className="print-actions">
                <button type="button" className="btn-solid" onClick={() => requestPrint(print)}>
                  استعلام خرید اثر <span aria-hidden="true">←</span>
                </button>
              </div>
            </Motion.article>
          ))}
        </div>

        <p className="prints-footnote">
          ALL PRICES IN IRR · SHIPPING INSURED WORLDWIDE · EDITIONS NEVER REPRINTED
          <br />
          هر نسخه همراه با شناسنامه دوزبانه، شماره حک‌شده و جعبه حمل موزه‌ای تحویل می‌شود.
        </p>
      </div>
    </section>
  );
}
