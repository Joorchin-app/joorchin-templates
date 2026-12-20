import { image } from "@/lib/images";
import { DOT_BRAND } from "@/data/dotGym";

export function DotLogo({ showPersianDivider = true, size = "md", compact = false }) {
  const badgeClass =
    size === "sm"
      ? "h-10 w-10 rounded-md"
      : size === "lg"
        ? "h-12 w-12 rounded-lg"
        : "h-10 w-10 rounded-md";

  return (
    <span className="inline-flex items-center gap-3">
      <span className={`dg-logo-badge relative shrink-0 overflow-hidden ${badgeClass}`}>
        <img
          src={image("dot-logo")}
          alt="لوگوی باشگاه بدنسازی دات"
          className="dg-logo-badge-img h-full w-full"
        />
      </span>

      <span className="flex flex-col items-start leading-none" dir="ltr">
        <span className="font-latin text-[22px] font-extrabold tracking-[0.04em] text-dark-on-surface flex items-center gap-1 leading-none">
          {DOT_BRAND.englishName}
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-neon-yellow"
            aria-hidden="true"
          />
        </span>
        <span className="font-latin text-[11px] font-bold tracking-[0.14em] text-dark-orange-text uppercase mt-0.5 leading-none">
          {DOT_BRAND.subtitle}
        </span>
      </span>

      {showPersianDivider && !compact ? (
        <>
          <span className="hidden sm:inline-block h-6 w-px bg-dark-outline-variant" aria-hidden="true" />
          <span className="hidden sm:inline-block font-label text-[13px] font-semibold text-dark-on-surface-variant">
            {DOT_BRAND.persianShort}
          </span>
        </>
      ) : null}
    </span>
  );
}

export default DotLogo;
