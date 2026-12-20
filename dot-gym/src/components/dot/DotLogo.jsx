import { image } from "@/lib/images";
import { DOT_BRAND } from "@/data/dotGym";

export function DotLogo({ showPersianDivider = true, size = "md", compact = false }) {
  const badgeClass =
    size === "sm"
      ? "h-10 w-10 rounded-lg"
      : size === "lg"
        ? "h-12 w-12 rounded-xl"
        : "h-11 w-11 rounded-lg";

  return (
    <span className="inline-flex items-center gap-3">
      <span className={`dg-logo-badge relative shrink-0 overflow-hidden ${badgeClass}`}>
        <img
          src={image("dot-logo")}
          alt="لوگوی باشگاه بانوان دات"
          className="dg-logo-badge-img h-full w-full"
        />
      </span>

      <span className="flex flex-col items-start leading-none" dir="ltr">
        <span className="font-editorial text-[24px] font-bold tracking-[0.04em] text-on-surface flex items-center gap-1.5 leading-none">
          {DOT_BRAND.englishName}
          <span
            className="inline-block h-2 w-2 rounded-full bg-primary"
            aria-hidden="true"
          />
        </span>
        <span className="font-editorial text-[11px] font-semibold tracking-[0.2em] text-champagne uppercase mt-0.5 leading-none">
          {DOT_BRAND.subtitle}
        </span>
      </span>

      {showPersianDivider && !compact ? (
        <>
          <span className="hidden sm:inline-block h-6 w-px bg-outline-variant" aria-hidden="true" />
          <span className="hidden sm:inline-block font-label text-[13px] font-semibold text-on-surface-variant">
            {DOT_BRAND.persianName}
          </span>
        </>
      ) : null}
    </span>
  );
}

export default DotLogo;
