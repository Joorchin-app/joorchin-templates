import { useRef, useState } from "react";
import { SERIES } from "@/data/artworks";
import { useArtworks } from "./ArtworksContext";
import { handleImageError, resolveImageKey } from "./artUtils";

export default function SeriesIndex() {
  const [openId, setOpenId] = useState(SERIES[0].id);
  const [preview, setPreview] = useState(null);
  const previewRef = useRef(null);
  const { setFilter } = useArtworks();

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
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="series-index" className="atelier-section series-section">
      <div className="atelier-container">
        <div className="series-head">
          <span className="section-kicker">03 — EDITORIAL SERIES INDEX</span>
          <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
            فهرست <strong>سری‌های</strong> روایی
          </h2>
        </div>

        <div className="series-list">
          {SERIES.map((series) => {
            const open = openId === series.id;
            return (
              <div
                key={series.id}
                className={`series-row ${open ? "is-open" : ""}`}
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
                      src={resolveImageKey(series.imageKey)}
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
              </div>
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
            <img src={resolveImageKey(preview.imageKey)} alt="" onError={handleImageError} />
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
