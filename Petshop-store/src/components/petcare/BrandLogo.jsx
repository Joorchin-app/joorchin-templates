import { PawPrint } from "lucide-react";
import { BRAND } from "@/content/petcare";
import { cn } from "@/lib/utils";

/** Shiraz Paws & Co. editorial brand mark + bilingual title + boutique subtitle. */
export function BrandLogo({ tone = "ink", className }) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5 shrink-0", className)}>
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-lg transition-colors duration-150",
          light
            ? "bg-light-surface-container-lowest text-light-primary"
            : "bg-light-primary text-light-on-primary group-hover:bg-deep-blue",
        )}
      >
        <PawPrint aria-hidden className="size-5" />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-title text-[16px] leading-[22px] font-semibold",
            light ? "text-light-on-primary" : "text-light-on-surface",
          )}
        >
          <span dir="ltr" className="inline-block">
            {BRAND.latin}
          </span>{" "}
          <span className={light ? "text-blush-pink" : "text-light-primary"}>| {BRAND.name}</span>
        </span>
        <span
          className={cn(
            "hidden font-body text-[12px] leading-[18px] sm:block",
            light ? "text-light-primary-container" : "text-light-on-surface-variant",
          )}
        >
          {BRAND.tagline}
        </span>
      </span>
    </span>
  );
}

export default BrandLogo;
