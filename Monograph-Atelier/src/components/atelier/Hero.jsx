import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_FRAMES, ARTWORKS } from "@/data/artworks";
import { useArtworks } from "./ArtworksContext";
import { FALLBACK_IMAGE, handleImageError, resolveArtworkImage, resolveImageKey, toFaDigits } from "./artUtils";

function triggerShutter() {
  const flash = document.getElementById("hero-shutter-flash");
  if (!flash) return;
  flash.classList.remove("shutter-triggered");
  // force reflow so the animation can re-trigger
  void flash.offsetWidth;
  flash.classList.add("shutter-triggered");
}

export { triggerShutter };

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const cardRef = useRef(null);
  const cursorRef = useRef(null);
  const rafRef = useRef(0);
  const { openLightbox } = useArtworks();

  const frame = HERO_FRAMES[activeIndex];
  const plateArtwork =
    ARTWORKS.find((item) => item.imageKey === frame.imageKey) ||
    ARTWORKS.find((item) => item.frame === frame.code) ||
    ARTWORKS[0];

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
      if (event.key === "ArrowLeft") selectFrame((activeIndex + 1) % HERO_FRAMES.length);
      if (event.key === "ArrowRight") selectFrame((activeIndex - 1 + HERO_FRAMES.length) % HERO_FRAMES.length);
    }
    const hero = heroRef.current;
    hero?.addEventListener("keydown", onKey);
    return () => hero?.removeEventListener("keydown", onKey);
  }, [activeIndex, selectFrame]);

  return (
    <section id="hero" className="hero" ref={heroRef} tabIndex={-1} aria-label="ویترین اپتیکال آتلیه">
      <div
        id="hero-bg-layer"
        className="hero-bg-layer"
        ref={bgRef}
        style={{ backgroundImage: `url("${resolveImageKey(frame.imageKey)}")` }}
      />
      <div className="hero-grid-overlay" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <span className="hero-crop tl" aria-hidden="true" />
      <span className="hero-crop tr" aria-hidden="true" />
      <span className="hero-crop bl" aria-hidden="true" />
      <span className="hero-crop br" aria-hidden="true" />

      <div id="hero-shutter-flash" className="hero-shutter-flash" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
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
              {String(activeIndex + 1).padStart(2, "0")} / {String(HERO_FRAMES.length).padStart(2, "0")}
            </span>
            <span>•</span>
            <span>{frame.location}</span>
          </div>

          <h1
            className="hero-headline"
            dangerouslySetInnerHTML={{ __html: frame.headline.replace("<em>", '<span class="headline-accent">').replace("</em>", "</span>") }}
          />

          <p className="hero-caption">{frame.caption}</p>

          <div className="hero-ctas">
            <a className="btn-solid" href="#portfolio">
              مشاهده منتخب آثار <span aria-hidden="true">←</span>
            </a>
            <a className="btn-ghost" href="#booking">
              رزرو جلسه عکاسی
            </a>
          </div>
        </div>

        <div className="hero-plate-wrap">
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
            <div className="plate-tag">
              <span>{frame.plateMeta}</span>
              <span>100% FOCUS</span>
            </div>
            <img
              className="plate-image"
              src={resolveArtworkImage(plateArtwork)}
              alt={frame.plateTitle}
              onError={handleImageError}
            />
            <div className="plate-meta">
              <span className="plate-title">{frame.plateTitle}</span>
              <span className="plate-open">[ + ] OPEN PLATE</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        SCROLL TO EXPLORE — 001 / {String(ARTWORKS.length).padStart(3, "0")}
      </div>

      <div className="hero-contact-strip">
        <div className="hero-contact-inner">
          <span className="hero-contact-label">CONTACT SHEET — SELECT FRAME</span>
          <div className="hero-contact-thumbs" id="hero-contact-strip" role="tablist" aria-label="انتخاب فریم">
            {HERO_FRAMES.map((item, index) => (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className={`hero-thumb ${index === activeIndex ? "is-active" : ""}`}
                onClick={() => selectFrame(index)}
                aria-label={`فریم ${item.code} — ${item.title}`}
              >
                <img src={resolveImageKey(item.imageKey)} alt="" onError={handleImageError} loading="eager" />
                <span className="thumb-code">{item.code}</span>
              </button>
            ))}
          </div>
          <span className="hero-contact-label" aria-hidden="true">
            {toFaDigits(activeIndex + 1)} از {toFaDigits(HERO_FRAMES.length)}
          </span>
        </div>
      </div>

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
        {HERO_FRAMES.map((item) => (
          <img key={item.code} src={resolveImageKey(item.imageKey)} alt="" onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }} />
        ))}
      </div>
    </section>
  );
}
