import { PawPrint } from "lucide-react";
import { BRAND } from "@/content/petcare";
import { cn } from "@/lib/utils";

/** PetCare wordmark: paw badge + Persian name + small Latin caption. */
export function BrandLogo({ tone = "ink", className }) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid size-10 place-items-center rounded-2xl bg-orange text-ink shadow-card">
        <PawPrint aria-hidden className="size-5 fill-current" />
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
