import { useEffect, useState, type ButtonHTMLAttributes, type MouseEventHandler, type ReactNode } from "react";
import { BarChart3, ChevronDown, Code2, Hammer, PenTool, Star } from "lucide-react";
import { cn } from "@/utils/cn";
import { Link, parseHash } from "@/lib/router";
import { fmt, useT } from "@/lib/i18n";
import type { PathId } from "@/data/courses";

/* ---------------- Button ---------------- */
export type ButtonVariant = "primary" | "secondary" | "sun" | "ghost" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

/* Coloured pills use dark ink text for contrast (white on bright teal is only ~2.6:1). */
const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-brand-500 text-ink-900 hover:bg-brand-400 btn-3d-brand",
  secondary:
    "bg-white text-ink-900 border-2 border-ink-200 hover:border-brand-400 hover:text-brand-700 shadow-[0_3px_0_0_var(--color-ink-200)] active:translate-y-[2px] active:shadow-[0_1px_0_0_var(--color-ink-200)]",
  sun: "bg-sun-300 text-ink-900 hover:bg-sun-400 btn-3d-sun",
  ghost: "bg-transparent text-brand-700 hover:bg-brand-50",
  dark: "bg-ink-900 text-white hover:bg-ink-700 btn-3d-dark",
};
const SIZE: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm gap-1.5",
  md: "h-12 px-6 text-base gap-2",
  lg: "h-14 px-8 text-lg gap-2.5",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  full?: boolean;
  children: ReactNode;
}

export function Button({ variant = "primary", size = "md", to, full = false, className, children, type = "button", onClick, ...rest }: ButtonProps) {
  const classes = cn(
    "inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-full font-extrabold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200 disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT[variant],
    SIZE[size],
    full && "w-full",
    className,
  );
  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick as unknown as MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

/* ---------------- Chip ---------------- */
export type ChipTone = "brand" | "sun" | "ink" | "coral" | "white" | "dark";
const CHIP: Record<ChipTone, string> = {
  brand: "bg-brand-100 text-brand-800",
  sun: "bg-sun-200 text-ink-900",
  ink: "bg-ink-100 text-ink-700",
  coral: "bg-coral-100 text-coral-700",
  white: "bg-white text-ink-700 border border-ink-200",
  dark: "bg-ink-900 text-white",
};

export function Chip({ tone = "brand", className, children, icon }: { tone?: ChipTone; className?: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold", CHIP[tone], className)}>
      {icon}
      {children}
    </span>
  );
}

/* ---------------- Filter chip (toggle) ---------------- */
export function FilterChip({ active, onClick, children, icon }: { active: boolean; onClick: () => void; children: ReactNode; icon?: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 text-sm font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200",
        active
          ? "border-brand-500 bg-brand-500 text-ink-900 shadow-[0_3px_0_0_var(--color-brand-700)]"
          : "border-ink-200 bg-white text-ink-700 hover:border-brand-300 hover:text-brand-700",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

/* ---------------- Stars ---------------- */
export function Stars({ rating, size = 16, className }: { rating: number; size?: number; className?: string }) {
  const { t } = useT();
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} role="img" aria-label={fmt(t("a11y.stars"), { rating: rating.toFixed(1) })}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <Star size={size} className="absolute inset-0 text-ink-200" fill="currentColor" strokeWidth={0} />
            {/* anchored to the inline start, so the fill grows right-to-left in Persian */}
            <span className="absolute inset-y-0 start-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star size={size} className="text-sun-400" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        );
      })}
    </span>
  );
}

/* ---------------- Avatar ---------------- */
const AVATAR_TONES = ["bg-brand-500 text-ink-900", "bg-sun-300 text-ink-900", "bg-coral-500 text-white", "bg-brand-800 text-white", "bg-ink-900 text-sun-200"];

/** Initials avatar. Persian shows a single letter; two isolated letters read as a word there. */
export function Avatar({ name, size = 40, className, ring = false }: { name: string; size?: number; className?: string; ring?: boolean }) {
  const { isFa } = useT();
  const clean = name.replace(/^(Dr\.|دکتر)\s*/, "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const initials = isFa ? (words[0]?.[0] ?? "") : words.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");
  let h = 0;
  for (const c of clean) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const tone = AVATAR_TONES[h % AVATAR_TONES.length];
  return (
    <span
      className={cn("inline-flex shrink-0 select-none items-center justify-center rounded-full font-extrabold leading-none", tone, ring && "ring-4 ring-white", className)}
      style={{ width: size, height: size, fontSize: Math.round(size * (isFa ? 0.42 : 0.36)) }}
      aria-label={name}
    >
      {initials}
    </span>
  );
}

/* ---------------- Path icon ---------------- */
export function PathIcon({ id, size = 16, className }: { id: PathId; size?: number; className?: string }) {
  const Icon = id === "web" ? Code2 : id === "data" ? BarChart3 : PenTool;
  return <Icon size={size} className={className} />;
}

/* ---------------- Layout helpers ---------------- */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Card({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <div id={id} className={cn("rounded-3xl border-2 border-ink-100 bg-white shadow-card", className)}>
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center", className }: { eyebrow?: string; title: ReactNode; subtitle?: ReactNode; align?: "center" | "left"; className?: string }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Chip tone="brand" className="mb-4">
          {eyebrow}
        </Chip>
      )}
      <h2 className="text-3xl font-extrabold leading-tight text-ink-900 md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-ink-500">{subtitle}</p>}
    </div>
  );
}

export function Highlight({ children }: { children: ReactNode }) {
  return <span className="marker">{children}</span>;
}

/* ---------------- Price ---------------- */
export function PriceTag({ price, original, size = "md", className }: { price: number; original?: number; size?: "md" | "lg"; className?: string }) {
  const { money } = useT();
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className={cn("tabular whitespace-nowrap font-extrabold text-brand-700", size === "lg" ? "text-4xl" : "text-xl")}>{money(price)}</span>
      {original !== undefined && original > price && (
        <span className={cn("tabular whitespace-nowrap text-ink-400 line-through", size === "lg" ? "text-lg" : "text-sm")}>{money(original)}</span>
      )}
    </span>
  );
}

/* ---------------- Progress bar ---------------- */
export function Progress({ value, tone = "brand", height = 10, className }: { value: number; tone?: "brand" | "sun" | "coral"; height?: number; className?: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setWidth(Math.max(0, Math.min(100, value))));
    return () => cancelAnimationFrame(id);
  }, [value]);
  const bar = tone === "brand" ? "bg-brand-500" : tone === "sun" ? "bg-sun-400" : "bg-coral-500";
  return (
    <div className={cn("w-full overflow-hidden rounded-full bg-ink-100", className)} style={{ height }} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn("h-full rounded-full transition-[width] duration-1000 ease-out", bar)} style={{ width: `${width}%` }} />
    </div>
  );
}

/* ---------------- Accordion ---------------- */
export interface AccordionItem {
  id: string;
  title: string;
  meta?: ReactNode;
  content: string;
}

export function Accordion({ items, defaultOpen = [], className }: { items: AccordionItem[]; defaultOpen?: string[]; className?: string }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(defaultOpen));
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  return (
    <div className={cn("divide-y-2 divide-ink-100 overflow-hidden rounded-3xl border-2 border-ink-100 bg-white shadow-card", className)}>
      {items.map((item) => {
        const isOpen = open.has(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-start transition-colors hover:bg-brand-50/70 sm:px-6"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-ink-900">{item.title}</span>
                {item.meta && <span className="mt-0.5 block text-sm text-ink-400">{item.meta}</span>}
              </span>
              <ChevronDown size={20} className={cn("shrink-0 text-ink-400 transition-transform duration-300", isOpen && "rotate-180 text-brand-600")} />
            </button>
            <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <div className="px-5 pb-5 leading-relaxed text-ink-700 sm:px-6">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Logo ---------------- */
/** The wordmark stays in Latin script in both languages. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link
      to="/"
      className={cn("inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200", className)}
      aria-label="SkillForge Academy"
      onClick={() => {
        if (parseHash().path === "/") window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-ink-900 shadow-[0_3px_0_0_var(--color-brand-700)]">
        <Hammer size={20} />
        <span className="absolute -end-1 -top-1 h-3.5 w-3.5 rounded-full bg-sun-300 ring-2 ring-cream" />
      </span>
      {!compact && (
        <span className="whitespace-nowrap text-xl font-extrabold tracking-tight text-ink-900">
          SkillForge <span className="text-brand-700">Academy</span>
        </span>
      )}
    </Link>
  );
}

/* ---------------- Money-back guarantee badge ---------------- */
export function GuaranteeBadge({ size = 96, className }: { size?: number; className?: string }) {
  const { t } = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={cn("shrink-0", className)} aria-label={t("a11y.guarantee")} role="img">
      <circle cx="50" cy="50" r="47" fill="#FCD34D" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#F5A524" strokeWidth="3" strokeDasharray="3 6" strokeLinecap="round" />
      <circle cx="50" cy="50" r="37" fill="#FFFCF5" />
      <path d="M50 24 L71 32 V49 C71 62 61 72 50 77 C39 72 29 62 29 49 V32 Z" fill="#14B39A" />
      <path d="M50 24 L71 32 V49 C71 62 61 72 50 77 Z" fill="#0E907C" />
      <path d="M41 50 L47 56 L60 42" fill="none" stroke="#16322D" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
