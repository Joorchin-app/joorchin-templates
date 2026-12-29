import type { CategoryKey } from "@/data/catalog";

/* Hand-drawn blueprint glyphs mirrored from the reference landing page. */

const base = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  className: "h-12 w-12",
} as const;

export function BulletGlyph() {
  return (
    <svg {...base}>
      <rect x="14" y="20" width="32" height="16" rx="3" fill="#FFFFFF" />
      <path d="M46 23l8-2v14l-8-2" fill="#20252B" />
      <path d="M22 36v10h-8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="42" cy="28" r="2.5" fill="#F2C230" stroke="none" />
    </svg>
  );
}

export function DomeGlyph() {
  return (
    <svg {...base}>
      <path d="M12 24h40" strokeLinecap="round" />
      <path d="M16 24c0 11 7.2 20 16 20s16-9 16-20" fill="#FFFFFF" />
      <circle cx="32" cy="33" r="6" fill="#20252B" />
      <circle cx="32" cy="33" r="2.2" fill="#F2C230" stroke="none" />
    </svg>
  );
}

export function PtzGlyph() {
  return (
    <svg {...base}>
      <path d="M32 10v10" strokeLinecap="round" />
      <rect x="22" y="18" width="20" height="8" rx="2" fill="#FFFFFF" />
      <circle cx="32" cy="38" r="13" fill="#20252B" />
      <circle cx="32" cy="38" r="5" fill="#FFFFFF" stroke="none" />
      <circle cx="32" cy="38" r="2.2" fill="#F2C230" stroke="none" />
    </svg>
  );
}

export function IpGlyph() {
  return (
    <svg {...base}>
      <rect x="14" y="22" width="36" height="18" rx="4" fill="#FFFFFF" />
      <circle cx="26" cy="31" r="5" fill="#20252B" />
      <circle cx="26" cy="31" r="2" fill="#F2C230" stroke="none" />
      <path d="M38 28h6M38 34h6" strokeLinecap="round" />
      <path d="M26 14c4-3 8-3 12 0" stroke="#F2C230" strokeLinecap="round" />
    </svg>
  );
}

export function RecorderGlyph() {
  return (
    <svg {...base}>
      <rect x="10" y="24" width="44" height="18" rx="3" fill="#20252B" />
      <circle cx="18" cy="33" r="2.2" fill="#F2C230" stroke="none" />
      <rect x="25" y="31" width="12" height="4" rx="1" fill="#697681" stroke="none" />
      <path d="M43 33h5" stroke="#FFFFFF" strokeLinecap="round" />
    </svg>
  );
}

export function AccessoryGlyph() {
  return (
    <svg {...base}>
      <circle cx="24" cy="32" r="10" fill="#FFFFFF" />
      <circle cx="24" cy="32" r="4" fill="#F2C230" stroke="none" />
      <rect x="38" y="22" width="14" height="20" rx="2" fill="#FFFFFF" />
      <path d="M42 28h6M42 34h6" strokeLinecap="round" />
    </svg>
  );
}

export const CATEGORY_GLYPHS: Record<CategoryKey, () => React.ReactElement> = {
  bullet: BulletGlyph,
  dome: DomeGlyph,
  ptz: PtzGlyph,
  ip: IpGlyph,
  dvr: RecorderGlyph,
  accessory: AccessoryGlyph,
};

export function Logo({ size = 44, tone = "graphite" }: { size?: number; tone?: "graphite" | "surface" }) {
  return (
    <span
      style={{ width: size, height: size }}
      className={
        tone === "graphite"
          ? "flex shrink-0 items-center justify-center rounded-xl bg-brand-graphite shadow-sm transition-colors group-hover:bg-brand-surface"
          : "flex shrink-0 items-center justify-center rounded-xl border border-white/10 bg-brand-surface"
      }
    >
      <svg className="text-brand-yellow" style={{ width: size * 0.64, height: size * 0.64 }} viewBox="0 0 24 24" fill="none" strokeWidth={2}>
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2.5L4 6v5.5c0 5.1 3.4 9.8 8 11 4.6-1.2 8-5.9 8-11V6l-8-3.5z"
        />
        <circle cx="12" cy="11.5" r="3" fill="#F2C230" stroke="none" />
        <circle cx="12" cy="11.5" r="1.2" fill={tone === "graphite" ? "#20252B" : "#20252B"} stroke="none" />
      </svg>
    </span>
  );
}
