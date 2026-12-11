import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { isJoorchinConfigured, listModel } from "@/lib/joorchin-sdk";
import { DARKROOM_PLATES } from "@/data/artworks";
import { handleImageError, resolveArtworkImage } from "./artUtils";
import { ATELIER_EASE, ATELIER_VIEWPORT, sectionHeaderReveal } from "./atelierMotion";

export default function Darkroom({ standalone = false }) {
  const [plates, setPlates] = useState(DARKROOM_PLATES);
  const [activeId, setActiveId] = useState(DARKROOM_PLATES[0].id);
  const [split, setSplit] = useState(50);
  const stageRef = useRef(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    if (!isJoorchinConfigured()) return;
    let active = true;
    listModel("darkroom_plate", { sort: "created_at", limit: 30 })
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        const normalized = rows.map((row, idx) => ({
          ...row,
          id: row._id || row.id || `plate-${idx}`,
        }));
        setPlates(normalized);
        setActiveId(normalized[0].id);
      })
      .catch(() => {
        /* keep static DARKROOM_PLATES fallback */
      });
    return () => {
      active = false;
    };
  }, []);

  const plate = plates.find((item) => item.id === activeId) || plates[0];

  const updateFromClientX = useCallback((clientX) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(96, Math.max(4, pct)));
  }, []);

  useEffect(() => {
    function onMove(event) {
      if (!draggingRef.current) return;
      event.preventDefault();
      const clientX = event.touches ? event.touches[0]?.clientX : event.clientX;
      if (typeof clientX === "number") updateFromClientX(clientX);
    }
    function onUp() {
      draggingRef.current = false;
      document.body.style.cursor = "";
    }
    window.addEventListener("mousemove", onMove, { passive: false });
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onUp);
    window.addEventListener("touchcancel", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
      window.removeEventListener("touchcancel", onUp);
    };
  }, [updateFromClientX]);

  function startDrag(event) {
    draggingRef.current = true;
    document.body.style.cursor = "ew-resize";
    const clientX = event.touches ? event.touches[0]?.clientX : event.clientX;
    if (typeof clientX === "number") updateFromClientX(clientX);
  }

  function onKey(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSplit((value) => Math.max(4, value - 3));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setSplit((value) => Math.min(96, value + 3));
    }
    if (event.key === "Home") setSplit(4);
    if (event.key === "End") setSplit(96);
  }

  return (
    <section
      id="darkroom"
      className="atelier-section"
      style={standalone ? { paddingTop: "3rem" } : undefined}
    >
      <div className="atelier-container">
        {!standalone && (
          <Motion.div
            className="darkroom-head"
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
              <span className="section-kicker">04 — INTERACTIVE DARKROOM</span>
              <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
                از <strong>RAW</strong> تا گرید نهایی
              </h2>
              <p style={{ maxWidth: "52ch", marginTop: "1.2rem", fontSize: 13.5, lineHeight: 2.1, color: "var(--text-muted)" }}>
                لغزنده را بکشید تا نسخه خام و بدون پردازش را با گرید نهایی مونوگراف مقایسه کنید.
                هر اثر پیش از تحویل، سه مرحله تنظیم رنگ و کنتراست را در دارک‌روم می‌گذراند.
              </p>
            </div>
            <Link
              to="/darkroom"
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
              OPEN DEDICATED DARKROOM ←
            </Link>
          </Motion.div>
        )}

        <div className="darkroom-plates" role="tablist" aria-label="انتخاب پلیت دارک‌روم">
          {plates.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeId === item.id}
              className={activeId === item.id ? "is-active" : ""}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <Motion.div
          id="darkroom-slider-box"
          className="darkroom-stage"
          ref={stageRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={ATELIER_VIEWPORT}
          transition={{ duration: 0.65, ease: ATELIER_EASE }}
          onMouseDown={startDrag}
          onTouchStart={startDrag}
          role="slider"
          tabIndex={0}
          aria-label="مقایسه فایل خام و گرید نهایی"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(split)}
          onKeyDown={onKey}
        >
          <div className="dr-layer">
            <img className="dr-grade" src={resolveArtworkImage(plate)} alt="گرید نهایی" onError={handleImageError} draggable="false" />
            <div
              id="dr-raw-overlay"
              className="dr-raw-overlay"
              style={{ clipPath: `inset(0 0 0 ${split}%)` }}
            >
              <img src={resolveArtworkImage(plate)} alt="فایل خام" onError={handleImageError} draggable="false" />
            </div>
            <span className="dr-label raw">UNPROCESSED RAW</span>
            <span className="dr-label final">FINAL MONOGRAPH GRADE</span>
            <div id="dr-split-line" className="dr-split-line" style={{ left: `${split}%` }} />
            <div className="dr-handle" style={{ left: `${split}%` }} aria-hidden="true">
              <span className="handle-grip">↔</span>
            </div>
            <div id="dr-split-readout" className="dr-readout">
              SPLIT: {Math.round(split)}%
            </div>
          </div>
        </Motion.div>

        <div className="darkroom-hint">
          <span>DRAG TO COMPARE — {plate.caption}</span>
          <span>KEYBOARD: ← → / HOME / END</span>
        </div>
      </div>
    </section>
  );
}
