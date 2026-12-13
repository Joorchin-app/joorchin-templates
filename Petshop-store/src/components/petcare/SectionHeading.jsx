import { PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Editorial section title flanked by Powder Blue & Blush Pink paw icons.
 * `tone="light"` is used on Deep Blue / Steel Blue surfaces.
 */
export function SectionHeading({ title, subtitle, align = "center", tone = "ink", className }) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      <h2
        className={cn(
          "font-headline inline-flex items-center gap-2 text-[24px] leading-[30px] font-semibold sm:text-[34px] sm:leading-[40px]",
          light ? "text-light-on-primary" : "text-light-on-surface",
        )}
      >
        <PawPrint
          aria-hidden
          className={cn("size-6 shrink-0", light ? "text-blush-pink" : "text-powder-blue")}
        />
        <span>{title}</span>
        <PawPrint
          aria-hidden
          className={cn("size-6 shrink-0", light ? "text-light-primary-container" : "text-blush-pink")}
        />
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "max-w-2xl font-body text-[14px] leading-[22px]",
            light ? "text-light-primary-container" : "text-light-on-surface-variant",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeading;
