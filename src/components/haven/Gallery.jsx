import { useEffect, useState } from "react";
import { image } from "@/lib/images";
import { useLang } from "@/lib/haven-i18n";
import Icon from "./Icon";

/** Property photo gallery with thumbnails + fullscreen lightbox. */
export default function Gallery({ prop }) {
  const { locale, t } = useLang();
  const [idx, setIdx] = useState(0);
  const [lbOpen, setLbOpen] = useState(false);
  const total = prop.images.length;

  useEffect(() => {
    if (!lbOpen) return;
    const key = (e) => {
      if (e.key === "Escape") setLbOpen(false);
      if (e.key === "ArrowLeft") setIdx((v) => (v - 1 + total) % total);
      if (e.key === "ArrowRight") setIdx((v) => (v + 1) % total);
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [lbOpen, total]);

  return (
    <section className="prop-gallery" aria-label={t("property.about")}>
      <div
        className="gallery-main"
        title={t("property.viewFullscreen")}
        onClick={(e) => { if (!e.target.closest(".g-arrow")) setLbOpen(true); }}
      >
        <img
          src={image(prop.images[idx])}
          alt={t("property.photo", { n: idx + 1, total })}
        />
        <button className="g-arrow prev" aria-label={t("property.prev")}
          onClick={(e) => { e.stopPropagation(); setIdx((v) => (v - 1 + total) % total); }}>
          <Icon name="chevL" />
        </button>
        <button className="g-arrow next" aria-label={t("property.next")}
          onClick={(e) => { e.stopPropagation(); setIdx((v) => (v + 1) % total); }}>
          <Icon name="chevR" />
        </button>
        <span className="g-counter"><bdi>{idx + 1} / {total}</bdi></span>
        <span className="g-expand"><Icon name="expand" /> {t("property.viewFullscreen")}</span>
      </div>
      <div className="gallery-thumbs">
        {prop.images.map((key, i) => (
          <button key={key} type="button" className={i === idx ? "on" : ""} aria-label={t("property.photo", { n: i + 1, total })}
            onClick={() => setIdx(i)}>
            <img src={image(key)} alt="" loading="lazy" />
          </button>
        ))}
      </div>

      {lbOpen ? (
        <div className="lightbox" onClick={(e) => { if (e.target === e.currentTarget) setLbOpen(false); }}>
          <span className="lb-counter"><bdi>{idx + 1} / {total}</bdi></span>
          <button className="lb-close" aria-label={t("property.close")} onClick={() => setLbOpen(false)}><Icon name="close" /></button>
          <button className="g-arrow prev" aria-label={t("property.prev")} onClick={() => setIdx((v) => (v - 1 + total) % total)}><Icon name="chevL" /></button>
          <img src={image(prop.images[idx])} alt={t("property.photo", { n: idx + 1, total })} />
          <button className="g-arrow next" aria-label={t("property.next")} onClick={() => setIdx((v) => (v + 1) % total)}><Icon name="chevR" /></button>
        </div>
      ) : null}
    </section>
  );
}
