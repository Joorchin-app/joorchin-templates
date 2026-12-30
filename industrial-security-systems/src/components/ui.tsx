import type { CSSProperties, ElementType, ReactNode } from "react";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import { cn } from "@/utils/cn";
import { isLtrTechnical } from "@/lib/format";
import { useCountUp, useInView } from "@/lib/motion";

/* ---------------------------------- Img ---------------------------------- */

export function Img({
  src,
  alt,
  className,
  fallbackText = "ایمن صنعت",
  eager = false,
  ...rest
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  eager?: boolean;
} & Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "className">) {
  const [failed, setFailed] = useState(false);
  const resolved = failed
    ? `https://placehold.co/900x600/20252B/F2C230?text=${encodeURIComponent(fallbackText)}`
    : src;
  return (
    <img
      src={resolved}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}

/* --------------------------------- Reveal -------------------------------- */

export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  variant = "fade",
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  variant?: "fade" | "mask" | "line";
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const base = variant === "fade" ? "reveal" : variant === "mask" ? "reveal-mask" : "line-mask";
  return (
    <Tag
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={cn(base, inView && "is-visible", className)}
    >
      {children}
    </Tag>
  );
}

/** Heading split into masked lines that slide up on scroll. */
export function MaskedHeading({
  lines,
  className,
  as: Tag = "h2",
  accentIndex,
  accentClass = "text-brand-yellow",
  immediate = false,
}: {
  lines: (string | ReactNode)[];
  className?: string;
  as?: ElementType;
  accentIndex?: number;
  accentClass?: string;
  immediate?: boolean;
}) {
  const { ref, inView } = useInView<HTMLHeadingElement>();
  const visible = immediate || inView;
  return (
    <Tag ref={ref} className={cn("line-mask", visible && "is-visible", className)}>
      {lines.map((line, i) => (
        <span key={i}>
          <span
            style={immediate ? undefined : ({ "--reveal-delay": `${i * 110}ms` } as CSSProperties)}
            className={i === accentIndex ? accentClass : undefined}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------ Section header --------------------------- */

export function SectionKicker({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em]",
        tone === "dark" ? "text-brand-steel" : "text-brand-yellow",
      )}
    >
      <span className={cn("h-px w-7", tone === "dark" ? "bg-brand-steel/60" : "bg-brand-yellow/60")} />
      {children}
    </div>
  );
}

/* --------------------------------- Chips --------------------------------- */

export function Chip({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" | "yellow" }) {
  const ltr = typeof children === "string" && isLtrTechnical(children);
  return (
    <span
      dir={ltr ? "ltr" : undefined}
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold",
        tone === "light" && "bg-brand-light text-brand-graphite",
        tone === "dark" && "bg-brand-graphite/85 text-white border border-white/15 backdrop-blur",
        tone === "yellow" && "bg-brand-yellow text-brand-graphite font-black",
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------------- Buttons -------------------------------- */

export function ActionLink({
  children,
  onClick,
  href,
  to,
  variant = "yellow",
  className,
  icon = true,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  to?: string;
  variant?: "yellow" | "ghost" | "graphite" | "outline";
  className?: string;
  icon?: boolean;
}) {
  const styles = cn(
    "group/btn inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out active:scale-[0.97] sm:min-h-0",
    variant === "yellow" && "bg-brand-yellow text-brand-graphite hover:bg-brand-yellow-hover shadow-sm hover:-translate-y-0.5",
    variant === "graphite" && "bg-brand-graphite text-brand-yellow hover:bg-brand-surface",
    variant === "ghost" &&
      "bg-brand-surface/80 text-white border border-brand-steel/60 hover:border-brand-yellow hover:bg-brand-surface",
    variant === "outline" && "border border-gray-300 text-brand-graphite hover:border-brand-yellow hover:bg-brand-light",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-200 ease-out group-hover/btn:-translate-x-1" aria-hidden="true">
          <ArrowLeft className="h-4 w-4" />
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={styles}>
        {inner}
      </a>
    );
  }
  if (to) {
    return (
      <RouterLink to={to} className={styles}>
        {inner}
      </RouterLink>
    );
  }
  return (
    <button type="button" onClick={onClick} className={styles}>
      {inner}
    </button>
  );
}

export function GhostLink({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-graphite transition-colors hover:text-brand-yellow-hover"
    >
      <span className="link-underline">{children}</span>
      <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
    </button>
  );
}

/* ------------------------------ Count-up stat ---------------------------- */

export function CounterStat({ value, suffix, className }: { value: number; suffix?: string; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });
  const current = useCountUp(value, inView);
  const display = current.toLocaleString("en-US").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
  const plus = suffix?.startsWith("+");
  return (
    <div ref={ref} className={cn("tnum", className)}>
      {plus ? "+" : ""}
      {display}
      {plus ? suffix!.slice(1) : suffix ?? ""}
    </div>
  );
}

/* -------------------------------- Marquee -------------------------------- */

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="ticker-track flex w-max items-center gap-10">
        {doubled.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 font-mono text-sm font-bold tracking-[0.24em]">
            {item}
            <span className="h-1.5 w-1.5 rotate-45 bg-brand-yellow/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* --------------------------- Blueprint corner marks ---------------------- */

export function CornerMarks({ className }: { className?: string }) {
  return (
    <>
      <span className={cn("pointer-events-none absolute top-24 right-6 font-mono text-lg text-brand-steel/40 select-none", className)}>+</span>
      <span className={cn("pointer-events-none absolute top-24 left-6 font-mono text-lg text-brand-steel/40 select-none", className)}>+</span>
      <span className={cn("pointer-events-none absolute bottom-6 right-6 font-mono text-lg text-brand-steel/40 select-none", className)}>+</span>
      <span className={cn("pointer-events-none absolute bottom-6 left-6 font-mono text-lg text-brand-steel/40 select-none", className)}>+</span>
    </>
  );
}

/* --------------------------- Page hero (sub pages) ----------------------- */

export function PageHero({
  index,
  kicker,
  title,
  lead,
  bullets,
  image,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  lead: string;
  bullets?: { k: string; v: string }[];
  image: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  return (
    <section ref={ref} className="bg-arch-grid relative overflow-hidden pt-24 pb-14 text-white lg:pt-28 lg:pb-20">
      <div className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-brand-yellow/10 blur-3xl" />
      <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <CornerMarks />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-yellow">
            <span className="rounded border border-brand-yellow/40 px-1.5 py-0.5">{index}</span>
            <span className={cn("transition-all duration-700", inView ? "opacity-100" : "translate-y-1 opacity-0")}>{kicker}</span>
          </div>
          <MaskedHeading
            lines={Array.isArray(title) ? title : [title]}
            className="mt-4 text-3xl leading-[1.25] font-black sm:text-4xl lg:text-[46px]"
          />
          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">{lead}</p>
          {bullets && (
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-4">
              {bullets.map((b) => (
                <div key={b.k}>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-brand-steel uppercase">{b.k}</dt>
                  <dd className="mt-1 text-sm font-bold text-brand-yellow">{b.v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-deep">
            <Img src={image} alt={kicker} className="ken-burns h-64 w-full object-cover sm:h-80" fallbackText="IMEN SAN'AT" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite via-brand-graphite/25 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-1/3">
              <div className="scan-sweep h-6 w-full bg-gradient-to-b from-brand-yellow/45 to-transparent" />
            </div>
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between font-mono text-[10px] text-gray-200">
              <span className="flex items-center gap-1.5">
                <span className="rec-blink h-2 w-2 rounded-full bg-red-500" /> REC · LIVE
              </span>
              <span dir="ltr">CH-01 / 3840×2160</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
