import { useMemo } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "@/data/artworks";
import { useArtworks } from "./artworks-context";
import { handleImageError, resolveArtworkImage, toFaDigits } from "./artUtils";

export default function PortfolioWall({ standalone = false }) {
  const {
    artworks,
    counts,
    filtered,
    filter,
    setFilter,
    layoutMode,
    setLayoutMode,
    openLightbox,
  } = useArtworks();

  const visible = useMemo(() => filtered, [filtered]);

  return (
    <section
      id="portfolio"
      className="atelier-section"
      style={standalone ? { paddingTop: "3rem" } : undefined}
    >
      <div className="atelier-container">
        {!standalone && (
          <div className="portfolio-head">
            <div>
              <span className="section-kicker">02 — CURATED PORTFOLIO WALL</span>
              <h2 className="section-title">
                دیوار منتخب <strong>آثار</strong>
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.75rem" }}>
              <p style={{ maxWidth: "36ch", fontSize: 13, lineHeight: 2, color: "var(--text-muted)" }}>
                گزیده‌ای از {toFaDigits(artworks.length)} قاب در چهار خانواده بصری؛
                هر اثر با شناسنامه فنی و نسخه چاپی قابل سفارش است.
              </p>
              <Link
                to="/portfolio-wall"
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
                OPEN DEDICATED PORTFOLIO WALL ←
              </Link>
            </div>
          </div>
        )}

        <div className="portfolio-controls">
          <div className="filter-tabs" role="tablist" aria-label="دسته‌بندی آثار">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={filter === category.id}
                className={`filter-tab ${filter === category.id ? "is-active" : ""}`}
                onClick={() => setFilter(category.id)}
              >
                {category.name}
                <span className="tab-count">
                  {String(counts[category.id] || 0).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>

          <div className="layout-switch" role="group" aria-label="چیدمان گالری">
            <button
              type="button"
              className={layoutMode === "museum" ? "is-active" : ""}
              onClick={() => setLayoutMode("museum")}
              aria-pressed={layoutMode === "museum"}
            >
              چیدمان موزه
            </button>
            <button
              type="button"
              className={layoutMode === "contact" ? "is-active" : ""}
              onClick={() => setLayoutMode("contact")}
              aria-pressed={layoutMode === "contact"}
            >
              کانتکت‌شیت ۴ ستونه
            </button>
            <button
              type="button"
              className={layoutMode === "exhibition" ? "is-active" : ""}
              onClick={() => setLayoutMode("exhibition")}
              aria-pressed={layoutMode === "exhibition"}
            >
              نوار نمایشگاه
            </button>
          </div>
        </div>

        <div style={{ height: "2rem" }} aria-hidden="true" />

        {visible.length === 0 ? (
          <div className="portfolio-empty">در این دسته اثری ثبت نشده است.</div>
        ) : (
          <div className={`portfolio-grid layout-${layoutMode}`} id="portfolio-wall-grid">
            {visible.map((artwork) => {
              const isMuseum = layoutMode === "museum";
              const spanClass = isMuseum ? artwork.span || "md:col-span-6" : "";
              const aspectClass = isMuseum
                ? artwork.aspect || "aspect-[4/3]"
                : layoutMode === "contact"
                  ? "aspect-square"
                  : "aspect-[4/3]";
              return (
                <article key={artwork.id} className={`portfolio-item ${spanClass}`}>
                  <div
                    className={`plate-frame ${aspectClass}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`بازکردن ${artwork.title}`}
                    onClick={() => openLightbox(artwork.id, filter)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openLightbox(artwork.id, filter);
                      }
                    }}
                  >
                    <img
                      src={resolveArtworkImage(artwork)}
                      alt={artwork.title}
                      loading="lazy"
                      onError={handleImageError}
                    />
                    <span className="frame-corner fc-tl" aria-hidden="true" />
                    <span className="frame-corner fc-br" aria-hidden="true" />
                    <span className="frame-expand">[ + ] {artwork.frame} — VIEW</span>
                  </div>
                  <div className="plate-caption">
                    <div>
                      <div className="cap-title">{artwork.title}</div>
                      <div className="cap-note">{artwork.note}</div>
                    </div>
                    <div className="cap-meta">
                      <div>{artwork.frame}</div>
                      <div>{artwork.year}</div>
                      <div>{artwork.location}</div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
