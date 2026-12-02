import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";

export const CAT_STYLE = {
  HIIT: { text: "text-blaze", bg: "bg-blaze", chip: "border-blaze/40 text-blaze" },
  Yoga: { text: "text-volt", bg: "bg-volt", chip: "border-volt/40 text-volt" },
  Strength: { text: "text-white", bg: "bg-white", chip: "border-white/40 text-white" },
};

export function Container({ className, children }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Slanted action button. Arrows mirror automatically in Persian (RTL). */
export function Button({ variant = "blaze", size = "md", arrow = false, shine = false, className, children, type = "button", ...rest }) {
  return (
    <button
      type={type}
      className={cn(
        "group/button relative inline-flex -skew-x-12 select-none items-center justify-center overflow-hidden font-cond font-bold uppercase tracking-[0.12em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-60",
        size === "sm" && "h-10 px-5 text-sm",
        size === "md" && "h-12 px-7 text-base",
        size === "lg" && "h-14 px-8 text-lg sm:h-16 sm:px-10 sm:text-xl",
        variant === "blaze" && "bg-blaze text-black hover:bg-white hover:shadow-[0_0_44px_-4px_rgba(255,95,31,0.8)]",
        variant === "volt" && "bg-volt text-black hover:bg-white hover:shadow-[0_0_44px_-4px_rgba(204,255,0,0.65)]",
        variant === "outline" && "border-2 border-white/25 text-white hover:border-volt hover:text-volt",
        className,
      )}
      {...rest}
    >
      <span className="relative z-10 inline-flex skew-x-12 items-center gap-2.5">
        {children}
        {arrow && (
          <ArrowRight
            className="size-5 transition-transform duration-300 group-hover/button:translate-x-1 rtl:-scale-x-100 rtl:group-hover/button:-translate-x-1"
            strokeWidth={2.5}
            aria-hidden
          />
        )}
      </span>
      {shine && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 start-0 w-1/4 animate-shine bg-gradient-to-r from-transparent via-white/55 to-transparent"
        />
      )}
    </button>
  );
}

export function SectionHeading({ index, eyebrow, bgWord, title, description, align = "start", className }) {
  const center = align === "center";
  return (
    <div className={cn("relative max-w-2xl", center && "mx-auto text-center", className)}>
      {bgWord && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -top-12 select-none whitespace-nowrap font-display text-[7.5rem] uppercase leading-none text-outline-faint sm:-top-20 sm:text-[11rem] lg:text-[13rem]",
            center ? "left-1/2 -translate-x-1/2" : "-start-2",
          )}
        >
          {bgWord}
        </span>
      )}
      <p className={cn("relative flex items-center gap-3 font-cond text-sm font-bold uppercase tracking-[0.32em] text-volt", center && "justify-center")}>
        <span className="text-blaze">{index}</span>
        <span className="h-0.5 w-8 -skew-x-12 bg-volt" />
        {eyebrow}
      </p>
      <h2 className="relative mt-4 font-display text-[2.85rem] uppercase leading-[0.92] sm:text-6xl lg:text-7xl">{title}</h2>
      {description && (
        <p className={cn("relative mt-5 text-base leading-relaxed text-white/60 sm:text-lg", center && "mx-auto max-w-xl")}>{description}</p>
      )}
    </div>
  );
}

/** Diagonal section divider. `fill` is the colour of the section it blends into. */
export function Slant({ fill, accent, position = "bottom", flip = false, className }) {
  const bottom = position === "bottom";
  const points = bottom
    ? flip
      ? "0,0 100,100 0,100"
      : "0,100 100,0 100,100"
    : flip
      ? "0,0 100,0 100,100"
      : "0,0 100,0 0,100";
  const [x1, y1, x2, y2] = flip ? [0, 0, 100, 100] : [0, 100, 100, 0];
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 z-[2] h-14 w-full sm:h-20 lg:h-28", bottom ? "-bottom-px" : "-top-px", className)}
    >
      <polygon points={points} fill={fill} />
      {accent && (
        <>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeOpacity={0.22} strokeWidth={12} vectorEffect="non-scaling-stroke" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
        </>
      )}
    </svg>
  );
}

/** Renders **bold** segments from locale strings. */
export function RichText({ text, className }) {
  const parts = String(text ?? "").split(/\*\*(.+?)\*\*/g);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-white">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}

export function CategoryTag({ category, label, className }) {
  return (
    <span className={cn("inline-flex -skew-x-12 px-2.5 py-1 font-cond text-xs font-extrabold uppercase tracking-[0.2em] text-black", CAT_STYLE[category].bg, className)}>
      <span className="skew-x-12">{label ?? category}</span>
    </span>
  );
}

const METER_COLORS = ["bg-volt", "bg-ember", "bg-blaze"];
const METER_HEIGHTS = ["h-2", "h-3", "h-4"];

export function LevelMeter({ level, showLabel = true, className }) {
  const { t } = useCopy();
  const name = t(`levels.${level}`);
  return (
    <span className={cn("inline-flex items-center gap-2", className)} title={name}>
      <span className="flex items-end gap-[3px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className={cn("w-1.5 -skew-x-12", METER_HEIGHTS[i], i < level ? METER_COLORS[i] : "bg-white/15")} />
        ))}
      </span>
      {showLabel ? (
        <span className="font-cond text-xs font-bold uppercase tracking-[0.14em] text-white/80">{name}</span>
      ) : (
        <span className="sr-only">{name}</span>
      )}
    </span>
  );
}

export function Spots({ spots, capacity, className }) {
  const { t, num } = useCopy();
  const full = spots === 0;
  const low = !full && spots <= 3;
  const pct = ((capacity - spots) / capacity) * 100;
  const label = full ? t("schedule.full") : low ? t("schedule.low", { n: num(spots) }) : t("schedule.spots", { n: num(spots) });
  return (
    <div className={cn("w-32", className)}>
      <p className={cn("whitespace-nowrap font-cond text-xs font-bold uppercase tracking-[0.14em]", full ? "text-white/40" : low ? "text-blaze" : "text-volt")}>
        {label}
      </p>
      <div className="mt-1.5 h-1 w-full bg-white/10">
        <div className={cn("h-full", full ? "bg-white/30" : low ? "bg-blaze" : "bg-volt")} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function ToggleGroup({ label, options, value, onChange, size = "md" }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "-skew-x-12 border font-cond font-bold uppercase tracking-[0.14em] transition-colors duration-200",
              size === "md" ? "px-4 py-2 text-sm" : "px-3 py-1.5 text-xs",
              active ? "border-white bg-white text-black" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
            )}
          >
            <span className="inline-flex skew-x-12 items-center gap-2">
              {o.label}
              {o.count !== undefined && <span className={cn("text-[11px]", active ? "text-black/50" : "text-white/35")}>{o.count}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
