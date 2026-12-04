import { useCallback, useEffect, useMemo, useState } from "react";
import { useArtworks } from "./ArtworksContext";
import { handleImageError, resolveArtworkImage } from "./artUtils";

export default function Lightbox() {
  const { lightbox, closeLightbox, artworks, filtered } = useArtworks();
  const [zoomed, setZoomed] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const list = lightbox.context === "all" ? artworks : filtered;
  const activeList = list.length ? list : artworks;

  useEffect(() => {
    if (lightbox.open) {
      setCurrentId(lightbox.id);
      setZoomed(false);
    }
  }, [lightbox.open, lightbox.id]);

  const index = useMemo(
    () => Math.max(0, activeList.findIndex((item) => item.id === currentId)),
    [activeList, currentId],
  );
  const artwork = activeList[index] || activeList[0];

  const step = useCallback(
    (direction) => {
      if (!activeList.length) return;
      setZoomed(false);
      setCurrentId((id) => {
        const current = activeList.findIndex((item) => item.id === id);
        const base = current === -1 ? 0 : current;
        const next = (base + direction + activeList.length) % activeList.length;
        return activeList[next].id;
      });
    },
    [activeList],
  );

  useEffect(() => {
    if (!lightbox.open) return;
    function onKey(event) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") step(1);
      if (event.key === "ArrowRight") step(-1);
      if (event.key === " ") {
        event.preventDefault();
        setZoomed((value) => !value);
      }
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [lightbox.open, closeLightbox, step]);

  if (!artwork) return null;

  return (
    <div
      id="museum-lightbox"
      className={`lightbox ${lightbox.open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`لایت‌باکس ${artwork.title}`}
      aria-hidden={!lightbox.open}
    >
      <div className="lightbox-top">
        <span className="lb-frame">
          FRAME {artwork.frame} — {String(index + 1).padStart(2, "0")} / {String(activeList.length).padStart(2, "0")}
        </span>
        <div className="lb-actions">
          <button type="button" className="lb-btn" onClick={() => setZoomed((value) => !value)}>
            {zoomed ? "− ZOOM OUT" : "+ ZOOM 1.65×"}
          </button>
          <button type="button" className="lb-btn" onClick={closeLightbox} aria-label="بستن">
            ESC ×
          </button>
        </div>
      </div>

      <div className="lightbox-stage">
        <button type="button" className="lb-nav prev" onClick={() => step(-1)} aria-label="اثر قبلی">
          ‹
        </button>
        <img
          key={artwork.id}
          src={resolveArtworkImage(artwork)}
          alt={artwork.title}
          className={zoomed ? "is-zoomed" : ""}
          onClick={() => setZoomed((value) => !value)}
          onError={handleImageError}
          draggable="false"
        />
        <button type="button" className="lb-nav next" onClick={() => step(1)} aria-label="اثر بعدی">
          ›
        </button>
      </div>

      <div className="lightbox-bottom">
        <div>
          <h3 className="lb-title">{artwork.title}</h3>
          <p className="lb-note">{artwork.note}</p>
        </div>
        <div className="lightbox-exif">
          <div className="exif-cell">
            <div className="exif-key">CAMERA</div>
            <div className="exif-val">{artwork.camera}</div>
          </div>
          <div className="exif-cell">
            <div className="exif-key">LENS</div>
            <div className="exif-val">{artwork.lens}</div>
          </div>
          <div className="exif-cell">
            <div className="exif-key">EXPOSURE</div>
            <div className="exif-val">{artwork.exposure}</div>
          </div>
          <div className="exif-cell">
            <div className="exif-key">YEAR / LOC</div>
            <div className="exif-val">
              {artwork.year} · {artwork.location}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
