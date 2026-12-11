import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { isJoorchinConfigured, listModel } from "@/lib/joorchin-sdk";
import { SERIES } from "@/data/artworks";
import { useArtworks } from "./artworks-context";
import { handleImageError, resolveArtworkImage } from "./artUtils";
import { ATELIER_VIEWPORT, ledgerRowReveal, sectionHeaderReveal } from "./atelierMotion";

export default function SeriesIndex({ standalone = false }) {
  const [seriesList, setSeriesList] = useState(SERIES);
  const [openId, setOpenId] = useState(SERIES[0].id);
  const [preview, setPreview] = useState(null);
  const previewRef = useRef(null);
  const { setFilter } = useArtworks();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isJoorchinConfigured()) return;
    let active = true;
    listModel("series", { sort: "created_at", limit: 50 })
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        const normalized = rows.map((row, idx) => ({
          ...row,
          id: row._id || row.id || `series-${idx}`,
          num: row.num || String(idx + 1).padStart(2, "0"),
        }));
        setSeriesList(normalized);
        setOpenId(normalized[0].id);
      })
      .catch(() => {
        /* keep static SERIES fallback */
      });
    return () => {
      active = false;
    };
  }, []);

  function positionPreview(event) {
    const el = previewRef.current;
    if (!el) return;
    const padding = 24;
    const width = 250;
    const height = (width * 4) / 3;
    let x = event.clientX + 28;
    let y = event.clientY - height / 2;
    if (x + width + padding > window.innerWidth) x = event.clientX - width - 28;
    if (y < padding) y = padding;
    if (y + height + padding > window.innerHeight) y = window.innerHeight - height - padding;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }

  function jumpToCategory(category) {
    setFilter(category);
    const target = document.getElementById("portfolio");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    navigate("/portfolio-wall");
  }

  return (
    <section
      id="series-index"
      className="atelier-section series-section"
      style={standalone ? { paddingTop: "3rem" } : undefined}
    >
      <div className="atelier-container">
        {!standalone && (
          <Motion.div
            className="series-head"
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
              <span className="section-kicker">03 — EDITORIAL SERIES INDEX</span>
              <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
                فهرست <strong>سری‌های</strong> روایی
              </h2>
            </div>
            <Link
              to="/series-index"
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
              OPEN DEDICATED SERIES INDEX ←
            </Link>
          </Motion.div>
        )}

        <div className="series-list">
          {seriesList.map((series, index) => {
            const open = openId === series.id;
            return (
              <Motion.div
                key={series.id}
                className={`series-row ${open ? "is-open" : ""}`}
                variants={ledgerRowReveal}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={ATELIER_VIEWPORT}
              >
                <button
                  type="button"
                  className="series-trigger"
                  aria-expanded={open}
                  onClick={() => {
                    if (open && preview?.id === series.id) setPreview(null);
                    setOpenId(open ? null : series.id);
                  }}
                >
                  <span className="series-num">{series.num}</span>
                  <span className="series-name">
                    {series.title}
                    <span className="series-en">{series.en}</span>
                  </span>
                  <span className="series-meta">
                    <span>{series.count}</span>
                    <span>{series.year}</span>
                    <span className="series-arrow" aria-hidden="true">←</span>
                  </span>
                </button>

                <div className="series-panel" style={{ maxHeight: open ? 900 : 0 }}>
                  <div className="series-panel-inner">
                    <img
                      className="series-cover"
                      src={resolveArtworkImage(series)}
                      alt={series.title}
                      loading="lazy"
                      onError={handleImageError}
                      onMouseEnter={(event) => {
                        if (!open) return;
                        setPreview(series);
                        positionPreview(event);
                      }}
                      onMouseMove={(event) => {
                        if (!open) return;
                        if (preview?.id === series.id) positionPreview(event);
                        else setPreview(series);
                      }}
                      onMouseLeave={() => setPreview(null)}
                    />
                    <div>
                      <p className="series-story">{series.story}</p>
                      <div className="series-specs">
                        <span>LENS — {series.lens}</span>
                        <span>FRAMES — {series.count}</span>
                        <span>PERIOD — {series.year}</span>
                      </div>
                      <button
                        type="button"
                        className="atelier-link"
                        onClick={() => jumpToCategory(series.category)}
                        style={{ background: "none", cursor: "pointer", fontFamily: "inherit" }}
                      >
                        مشاهده آثار این سری <span aria-hidden="true">←</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Motion.div>
            );
          })}
        </div>
      </div>

      <div
        id="series-floating-preview"
        ref={previewRef}
        className={`series-floating-preview ${preview ? "is-visible" : ""}`}
        aria-hidden="true"
      >
        {preview ? (
          <>
            <img src={resolveArtworkImage(preview)} alt="" onError={handleImageError} />
            <div className="preview-caption">
              <span>{preview.en}</span>
              <span>{preview.lens}</span>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
