/**
 * Danjeh Home UI kit — small editorial building blocks shared by the pages:
 * page meta (Persian SEO), sample badges, section heads, a full-screen
 * lightbox, an interactive before/after comparison and the consultation
 * context that lets any page (or the header / mobile button) open the form.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MoveHorizontal, X } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { img, text } from "@/site/shared";

/* ------------------------------------------------------------------ SEO */

function setMeta(attr, key, value) {
  if (typeof document === "undefined" || !value) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

/** Sets the document title, description and Open Graph tags for a page. */
export function usePageMeta(title, description, imageUrl) {
  useEffect(() => {
    if (!title) return;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:locale", document.documentElement.lang === "en" ? "en_US" : "fa_IR");
    if (imageUrl) setMeta("property", "og:image", new URL(imageUrl, window.location.href).href);
  }, [title, description, imageUrl]);
}

/* ------------------------------------------------------------------ bits */

export function SampleBadge({ show = true, className = "" }) {
  const { t } = useLang();
  if (!show) return null;
  return <span className={`dj-sample ${className}`}>{t("common.sampleBadge")}</span>;
}

export function SectionHead({ eyebrow, title, lead, align = "start", as = "h2", children }) {
  // `as` arrives as a lowercase prop; the element alias stays uppercase so
  // JSX renders it as a component/element of the caller's choosing.
  const H = as;
  return (
    <header className={`dj-head ${align === "center" ? "dj-head-center" : ""}`} data-reveal>
      {eyebrow ? <span className="dj-eyebrow">{eyebrow}</span> : null}
      <H className="dj-h2">{title}</H>
      {lead ? <p className="dj-lead">{lead}</p> : null}
      {children}
    </header>
  );
}

/* ------------------------------------------------------------------ lightbox */

/**
 * Full-screen image lightbox. `images` are asset keys/URLs; `index` is the
 * open image or null. Keyboard: Esc closes, arrow keys navigate (RTL-aware).
 */
export function Lightbox({ images, index, onClose, onIndex, alt = "" }) {
  const { t, dir } = useLang();
  const closeRef = useRef(null);
  const open = index !== null && index !== undefined && images?.length > 0;
  const total = images?.length || 0;
  const go = useCallback((step) => onIndex((i) => (i + step + total) % total), [onIndex, total]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(dir === "rtl" ? -1 : 1);
      if (e.key === "ArrowLeft") go(dir === "rtl" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus?.();
    };
  }, [open, onClose, go, dir]);

  if (!open) return null;
  const Prev = dir === "rtl" ? ChevronRight : ChevronLeft;
  const Next = dir === "rtl" ? ChevronLeft : ChevronRight;
  return (
    <div className="dj-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <figure className="dj-lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <img src={img(images[index])} alt={alt} />
        <figcaption>{t("common.photoOf", { n: index + 1, total })}</figcaption>
      </figure>
      <button ref={closeRef} type="button" className="dj-lightbox-close" onClick={onClose} aria-label={t("common.close")}>
        <X className="h-5 w-5" />
      </button>
      {total > 1 ? (
        <>
          <button type="button" className="dj-lightbox-nav dj-lightbox-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label={t("common.prev")}>
            <Prev className="h-6 w-6" />
          </button>
          <button type="button" className="dj-lightbox-nav dj-lightbox-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label={t("common.next")}>
            <Next className="h-6 w-6" />
          </button>
        </>
      ) : null}
    </div>
  );
}

/** A grid of images that opens a shared lightbox. */
export function Gallery({ images, alt, className = "dj-gallery" }) {
  const { t } = useLang();
  const [index, setIndex] = useState(null);
  if (!images?.length) return null;
  return (
    <>
      <div className={className}>
        {images.map((key, i) => (
          <button
            type="button"
            key={`${key}-${i}`}
            className="dj-gallery-item"
            onClick={() => setIndex(i)}
            aria-label={`${t("common.viewLarge")} — ${t("common.photoOf", { n: i + 1, total: images.length })}`}
            data-reveal
          >
            <img src={img(key, { width: 1200 })} alt={alt} loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndex={setIndex} alt={alt} />
    </>
  );
}

/* ------------------------------------------------------------------ before / after */

/** Interactive before/after comparison: drag the handle or use the arrow keys. */
export function BeforeAfter({ before, after, alt }) {
  const { t, dir } = useLang();
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const fromPointer = (clientX) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    let pct = ((clientX - r.left) / r.width) * 100;
    if (dir === "rtl") pct = 100 - pct;
    setPos(Math.max(0, Math.min(100, pct)));
  };

  // "after" fills the frame; "before" is clipped from the inline-start edge.
  const clip = dir === "rtl" ? `inset(0 0 0 ${100 - pos}%)` : `inset(0 ${100 - pos}% 0 0)`;
  return (
    <div
      ref={ref}
      className="dj-ba"
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); fromPointer(e.clientX); }}
      onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
    >
      <img src={img(after)} alt={`${alt} — ${t("project.after")}`} draggable="false" />
      <img src={img(before)} alt={`${alt} — ${t("project.before")}`} draggable="false" className="dj-ba-before" style={{ clipPath: clip }} />
      <span className="dj-ba-label dj-ba-label-before">{t("project.before")}</span>
      <span className="dj-ba-label dj-ba-label-after">{t("project.after")}</span>
      <span className="dj-ba-handle" style={{ insetInlineStart: `${pos}%` }} aria-hidden="true">
        <MoveHorizontal className="h-4 w-4" />
      </span>
      <input
        type="range"
        min="0"
        max="100"
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        className="dj-ba-range"
        aria-label={t("project.compare")}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ consult context */

const ConsultContext = createContext({ open: () => {} });

/** Provides `open(defaults)` for the consultation modal rendered by the layout. */
export function ConsultProvider({ children, render }) {
  const [state, setState] = useState({ open: false, defaults: {} });
  const open = useCallback((defaults = {}) => setState({ open: true, defaults }), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  return (
    <ConsultContext.Provider value={{ open }}>
      {children}
      {render({ open: state.open, defaults: state.defaults, onClose: close })}
    </ConsultContext.Provider>
  );
}

export const useConsult = () => useContext(ConsultContext);

/** Text helper re-export for convenience inside JSX-heavy pages. */
export { text };
