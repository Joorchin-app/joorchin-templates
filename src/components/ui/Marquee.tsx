import { cn } from "@/utils/cn";

interface MarqueeProps {
  tone: "neon" | "lime";
  items: string[];
  className?: string;
}

/** Tilted, endlessly scrolling ticker. The list is rendered twice for a seamless loop. */
export function Marquee({ tone, items, className }: MarqueeProps) {
  return (
    <div className={cn("relative z-10 w-full overflow-hidden py-5", className)} aria-hidden>
      <div
        className={cn(
          "w-full origin-center -rotate-1 scale-x-[1.04] overflow-hidden py-3",
          tone === "neon" ? "bg-neon text-ink" : "bg-lime text-ink"
        )}
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {items.map((item) => (
                <span key={item} className="display flex items-center gap-6 pl-6 text-2xl tracking-wide md:gap-10 md:pl-10 md:text-4xl">
                  {item}
                  <span className="block h-2 w-2 rotate-45 bg-ink/70 md:h-3 md:w-3" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
