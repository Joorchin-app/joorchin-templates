import { useEffect, useRef, useState } from "react";
import { image } from "@/lib/images";
import { useLang, fieldText } from "@/lib/haven-i18n";
import { locById } from "@/data/properties";
import Icon from "./Icon";

/** Drag-to-pan panoramic walkthrough overlay (auto-drifts when idle). */
export default function VirtualTour({ prop, onClose }) {
  const { locale, t } = useLang();
  const lang = locale === "fa" ? "fa" : "en";
  const vpRef = useRef(null);
  const imgRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const maxRef = useRef(0);
  const autoRef = useRef(true);
  const dirRef = useRef(1);
  const dragState = useRef({ startX: 0, startOffset: 0 });

  useEffect(() => {
    const key = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    let raf;
    const measure = () => {
      const vp = vpRef.current, img = imgRef.current;
      if (vp && img) maxRef.current = Math.max(0, img.offsetWidth - vp.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    const tick = () => {
      if (autoRef.current && !dragging && maxRef.current > 0) {
        setOffset((o) => {
          let next = o + dirRef.current * 0.45;
          if (next >= maxRef.current || next <= 0) dirRef.current *= -1;
          return Math.min(Math.max(next, 0), maxRef.current);
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", measure); };
  }, [dragging]);

  const src = prop.images[prop.pano || 0];
  return (
    <div className="tour-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="tour-frame" dir="ltr">
        <div className="tour-head">
          <div>
            <span className="eyebrow">{t("property.tourEyebrow")}</span>
            <h3>{prop[lang].name}</h3>
          </div>
          <button className="tour-close" aria-label={t("property.close")} onClick={onClose}><Icon name="close" /></button>
        </div>
        <div
          className="tour-viewport"
          ref={vpRef}
          onPointerDown={(e) => {
            setDragging(true);
            autoRef.current = false;
            dragState.current = { startX: e.clientX, startOffset: offset };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            setOffset(Math.min(Math.max(dragState.current.startOffset - (e.clientX - dragState.current.startX) * 1.6, 0), maxRef.current));
          }}
          onPointerUp={() => { setDragging(false); setTimeout(() => (autoRef.current = true), 2200); }}
        >
          <img
            ref={imgRef}
            className="tour-img"
            src={image(src)}
            alt={`${prop[lang].name} — ${t("property.tour")}`}
            draggable="false"
            style={{ transform: `translateX(${-offset}px)` }}
            onLoad={() => {
              const vp = vpRef.current, img = imgRef.current;
              if (vp && img) maxRef.current = Math.max(0, img.offsetWidth - vp.offsetWidth);
            }}
          />
          <div className={`tour-hud ${dragging ? "hide" : ""}`}><Icon name="drag" /> {t("property.tourHud")}</div>
        </div>
        <p className="tour-note">{t("property.tourNote", { addr: `${prop.address}, ${fieldText(locById(prop.locationId), locale)}` })}</p>
      </div>
    </div>
  );
}
