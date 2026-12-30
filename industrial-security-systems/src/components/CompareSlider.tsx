import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/utils/cn";
import { clamp } from "@/lib/format";
import { Img } from "./ui";

/**
 * Draggable day/night (ColorVu vs IR) comparison slider.
 * Pointer, touch and keyboard accessible.
 */
export default function CompareSlider({
  base,
  overlay,
  baseLabel = "دید در شب معمولی IR",
  overlayLabel = "دید در شب رنگی ColorVu 4K",
  alt = "مقایسه کیفیت تصویر",
  className,
}: {
  base: string;
  overlay: string;
  baseLabel?: string;
  overlayLabel?: string;
  alt?: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [pos, setPos] = useState(52);
  const [dragging, setDragging] = useState(false);

  const syncWidth = useCallback(() => {
    if (imgRef.current && wrapRef.current) imgRef.current.style.width = `${wrapRef.current.offsetWidth}px`;
  }, []);

  useEffect(() => {
    syncWidth();
    window.addEventListener("resize", syncWidth);
    window.addEventListener("load", syncWidth);
    const t = window.setTimeout(syncWidth, 600);
    return () => {
      window.removeEventListener("resize", syncWidth);
      window.removeEventListener("load", syncWidth);
      window.clearTimeout(t);
    };
  }, [syncWidth]);

  const update = useCallback(
    (clientX: number) => {
      const rect = wrapRef.current?.getBoundingClientRect();
      if (!rect) return;
      setPos(clamp(((clientX - rect.left) / rect.width) * 100, 0, 100));
    },
    [],
  );

  return (
    <div
      ref={wrapRef}
      dir="ltr"
      role="slider"
      tabIndex={0}
      aria-label={alt}
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => clamp(p - 4, 0, 100));
        if (e.key === "ArrowRight") setPos((p) => clamp(p + 4, 0, 100));
      }}
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setDragging(true);
        update(e.clientX);
      }}
      onPointerMove={(e) => dragging && update(e.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={cn(
        "compare-container aspect-[16/10] rounded-2xl border-2 border-white/15 bg-black shadow-2xl focus:outline-none focus-visible:border-brand-yellow",
        className,
      )}
    >
      <Img
        src={base}
        alt={baseLabel}
        eager
        fallbackText="IR NIGHT VISION"
        className="pointer-events-none h-full w-full object-cover brightness-50 contrast-125 grayscale"
      />
      <div className="compare-overlay" style={{ width: `${pos}%` }}>
        <img
          ref={imgRef}
          src={overlay}
          alt={overlayLabel}
          loading="eager"
          draggable={false}
          onLoad={syncWidth}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "https://placehold.co/1000x625/20252B/F2C230?text=COLORVU+4K";
          }}
          className="pointer-events-none h-full max-w-none object-cover brightness-105 saturate-125"
        />
      </div>

      <span className="absolute top-3 left-3 z-10 max-w-[46%] truncate rounded-md bg-brand-yellow px-2 py-0.5 text-[10px] font-black text-brand-graphite shadow sm:px-2.5 sm:py-1 sm:text-[11px]">
        {overlayLabel}
      </span>
      <span className="absolute top-3 right-3 z-10 max-w-[44%] truncate rounded-md border border-white/15 bg-brand-graphite/85 px-2 py-0.5 text-[10px] font-bold text-gray-200 sm:px-2.5 sm:py-1 sm:text-[11px]">
        {baseLabel}
      </span>

      <div className="compare-handle" style={{ left: `${pos}%` }}>
        <div className="compare-knob">
          <MoveHorizontal className="h-5 w-5" strokeWidth={2.5} />
        </div>
      </div>

      <div className="absolute bottom-3 left-3 z-10 font-mono text-[10px] text-gray-300" dir="ltr">
        {String(Math.round(pos)).padStart(2, "0")} / 100
      </div>
    </div>
  );
}
