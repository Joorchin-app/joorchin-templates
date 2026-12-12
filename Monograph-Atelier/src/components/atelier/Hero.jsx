import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { isJoorchinConfigured, listModel } from "@/lib/joorchin-sdk";
import { HERO_FRAMES, ARTWORKS } from "@/data/artworks";
import { useArtworks } from "./artworks-context";
import { FALLBACK_IMAGE, handleImageError, resolveArtworkImage, toFaDigits, triggerShutter } from "./artUtils";
import { ATELIER_EASE, shutterSwap } from "./atelierMotion";

export default function Hero() {
  const [frames, setFrames] = useState(HERO_FRAMES);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const cardRef = useRef(null);
  const cursorRef = useRef(null);
  const rafRef = useRef(0);
  const { artworks, openLightbox } = useArtworks();

  useEffect(() => {
    if (!isJoorchinConfigured()) return;
    let active = true;
    listModel("hero_frame", { sort: "created_at", limit: 20 })
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        setFrames(
          rows.map((row, idx) => {
            const code = row.code || `${String(idx + 1).padStart(2, "0")}A`;
            const fallbackFrame = HERO_FRAMES.find((item) => item.code === code);
            return {
              ...row,
              code,
              imageUrl: row.imageUrl || fallbackFrame?.imageUrl || "",
            };
          }),
        );
        setActiveIndex(0);
      })
      .catch(() => {
        /* keep static HERO_FRAMES fallback */
      });
    return () => {
      active = false;
    };
  }, []);

  const safeIndex = activeIndex < frames.length ? activeIndex : 0;
  const frame = frames[safeIndex] || HERO_FRAMES[0];
  const liveArtworks = artworks?.length ? artworks : ARTWORKS;
  const plateArtwork =
    liveArtworks.find((item) => frame.imageUrl && item.imageUrl === frame.imageUrl) ||
    liveArtworks.find((item) => frame.imageKey && item.imageKey === frame.imageKey) ||
    liveArtworks.find((item) => item.frame === frame.code) ||
    liveArtworks[0];

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    function onMove(event) {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        const rect = hero.getBoundingClientRect();
        const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
        const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
        if (bgRef.current) {
          bgRef.current.style.transform = `translate(${-dx}px, ${-dy}px) scale(1.06)`;
        }
        if (cardRef.current) {
          cardRef.current.style.transform = `translate(${dx * 0.75}px, ${dy * 0.75}px)`;
        }
        if (cursorRef.current) {
          cursorRef.current.style.left = `${event.clientX}px`;
          cursorRef.current.style.top = `${event.clientY}px`;
        }
      });
    }

    function onEnter() {
      setCursorVisible(true);
    }
    function onLeave() {
      setCursorVisible(false);
      if (bgRef.current) bgRef.current.style.transform = "translate(0,0) scale(1.06)";
      if (cardRef.current) cardRef.current.style.transform = "translate(0,0)";
    }

    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseenter", onEnter);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseenter", onEnter);
      hero.removeEventListener("mouseleave", onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const selectFrame = useCallback((index) => {
    setActiveIndex((current) => {
      if (index === current) return current;
      triggerShutter();
      return index;
    });
  }, []);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "ArrowLeft") selectFrame((safeIndex + 1) % frames.length);
      if (event.key === "ArrowRight") selectFrame((safeIndex - 1 + frames.length) % frames.length);
    }
    const hero = heroRef.current;
    hero?.addEventListener("keydown", onKey);
    return () => hero?.removeEventListener("keydown", onKey);
  }, [safeIndex, frames.length, selectFrame]);

  return (
    <section id="hero" className="hero" ref={heroRef} tabIndex={-1} aria-label="ویترین اپتیکال آتلیه">
      <div
        id="hero-bg-layer"
        className="hero-bg-layer"
        ref={bgRef}
        style={{ backgroundImage: `url("${resolveArtworkImage(frame)}")` }}
      />
      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <Motion.span
        className="hero-crop tl"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.1, ease: ATELIER_EASE }}
      />
      <Motion.span
        className="hero-crop tr"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.14, ease: ATELIER_EASE }}
      />
      <Motion.span
        className="hero-crop bl"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.18, ease: ATELIER_EASE }}
      />
      <Motion.span
        className="hero-crop br"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.22, ease: ATELIER_EASE }}
      />

      <div id="hero-shutter-flash" className="hero-shutter-flash" aria-hidden="true" />

      <div className="hero-inner">
        <Motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: ATELIER_EASE }}
        >
          <AnimatePresence mode="wait">
            <Motion.div
              key={frame.code}
              initial={shutterSwap.initial}
              animate={shutterSwap.animate}
              exit={shutterSwap.exit}
            >
              <div className="hero-telemetry">
                <span className="telemetry-dot" aria-hidden="true" />
                <span>{frame.camera}</span>
                <span>•</span>
                <span>{frame.lens}</span>
                <span>•</span>
                <span>{frame.exposure}</span>
              </div>

              <div className="hero-frame-counter" aria-live="polite">
                <span>{frame.code}</span>
                <span className="counter-line" aria-hidden="true" />
                <span>
                  {String(safeIndex + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
                </span>
                <span>•</span>
                <span>{frame.location}</span>
              </div>

              <h1
                className="hero-headline"
                dangerouslySetInnerHTML={{ __html: frame.headline.replace("<em>", '<span class="headline-accent">').replace("</em>", "</span>") }}
              />

              <p className="hero-caption">{frame.caption}</p>
            </Motion.div>
          </AnimatePresence>

          <Motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: ATELIER_EASE }}
          >
            <a className="btn-solid" href="#portfolio">
              مشاهده منتخب آثار <span aria-hidden="true">←</span>
            </a>
            <a className="btn-ghost" href="#booking">
              رزرو جلسه عکاسی
            </a>
          </Motion.div>
        </Motion.div>

        <Motion.div
          className="hero-plate-wrap"
          initial={{ opacity: 0, y: 22, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.16, ease: ATELIER_EASE }}
        >
          <div
            id="hero-curatorial-card"
            className="hero-curatorial-card"
            ref={cardRef}
            role="button"
            tabIndex={0}
            aria-label={`مشاهده ${frame.plateTitle} در لایت‌باکس`}
            onClick={() => openLightbox(plateArtwork.id, "all")}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(plateArtwork.id, "all");
              }
            }}
          >
            <AnimatePresence mode="wait">
              <Motion.div
                key={frame.code}
                initial={{ opacity: 0.25, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25, scale: 1.01 }}
                transition={{ duration: 0.28, ease: ATELIER_EASE }}
              >
                <div className="plate-tag">
                  <span>{frame.plateMeta}</span>
                  <span>100% FOCUS</span>
                </div>
                <img
                  className="plate-image"
                  src={resolveArtworkImage(frame)}
                  alt={frame.plateTitle}
                  onError={handleImageError}
                />
                <div className="plate-meta">
                  <span className="plate-title">{frame.plateTitle}</span>
                  <span className="plate-open">[ + ] OPEN PLATE</span>
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </Motion.div>
      </div>

      <Motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45, ease: ATELIER_EASE }}
      >
        SCROLL TO EXPLORE — 001 / {String(liveArtworks.length).padStart(3, "0")}
      </Motion.div>

      <Motion.div
        className="hero-contact-strip"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: ATELIER_EASE }}
      >
        <div className="hero-contact-inner">
          <span className="hero-contact-label">CONTACT SHEET — SELECT FRAME</span>
          <div className="hero-contact-thumbs" id="hero-contact-strip" role="tablist" aria-label="انتخاب فریم">
            {frames.map((item, index) => (
              <button
                key={item._id || item.id || item.code}
                type="button"
                role="tab"
                aria-selected={index === safeIndex}
                className={`hero-thumb ${index === safeIndex ? "is-active" : ""}`}
                onClick={() => selectFrame(index)}
                aria-label={`فریم ${item.code} — ${item.title}`}
              >
                <img src={resolveArtworkImage(item)} alt="" onError={handleImageError} loading="eager" />
                <span className="thumb-code">{item.code}</span>
                {index === safeIndex && (
                  <Motion.span
                    layoutId="hero-thumb-active"
                    className="hero-thumb-indicator"
                    aria-hidden="true"
                    transition={{ duration: 0.28, ease: ATELIER_EASE }}
                  />
                )}
              </button>
            ))}
          </div>
          <span className="hero-contact-label" aria-hidden="true">
            {toFaDigits(safeIndex + 1)} از {toFaDigits(frames.length)}
          </span>
        </div>
      </Motion.div>

      <div
        id="hero-focus-cursor"
        className={`hero-focus-cursor ${cursorVisible ? "is-visible" : ""}`}
        ref={cursorRef}
        aria-hidden="true"
      >
        <span className="focus-bracket">+</span>
        <span>FOCUS</span>
      </div>

      {/* Hidden preloader keeps frame switches instant. */}
      <div style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0 }} aria-hidden="true">
        {frames.map((item) => (
          <img key={item._id || item.code} src={resolveArtworkImage(item)} alt="" onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }} />
        ))}
      </div>
    </section>
  );
}
