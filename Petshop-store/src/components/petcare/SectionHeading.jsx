import { PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Section title flanked by two golden paw icons (DESIGN.md §2).
 * `tone="light"` is for dark banners.
 */
export function SectionHeading({ title, subtitle, align = "center", tone = "ink", className }) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      <h2
        className={cn(
          "flex items-center gap-3 text-2xl leading-tight font-black sm:text-[30px]",
          light ? "text-white" : "text-ink",
        )}
      >
        <PawPrint aria-hidden className="size-6 shrink-0 -rotate-12 fill-orange text-orange sm:size-7" />
        <span>{title}</span>
        <PawPrint aria-hidden className="size-6 shrink-0 rotate-12 fill-orange text-orange sm:size-7" />
      </h2>
      {subtitle ? (
        <p className={cn("max-w-2xl text-sm leading-7 sm:text-base", light ? "text-white/90" : "text-muted")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
