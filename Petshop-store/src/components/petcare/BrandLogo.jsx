import { BRAND } from "@/content/petcare";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils";

/** PetiPaw wordmark: brand logo + Persian name + small Latin caption. */
export function BrandLogo({ tone = "ink", className }) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-2xl border border-cream-300/70 bg-white p-0.5 shadow-card">
        <img
          src={image("petipawLogo")}
          alt=""
          className="size-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("text-xl font-black", light ? "text-white" : "text-ink")}>{BRAND.name}</span>
        <span
          dir="ltr"
          className={cn(
            "mt-1 text-[11px] font-medium tracking-[0.22em] uppercase",
            light ? "text-white/70" : "text-muted",
          )}
        >
          {BRAND.latin}
        </span>
      </span>
    </span>
  );
}

export default BrandLogo;
