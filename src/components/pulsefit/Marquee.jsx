import { Sparkle } from "./icons.jsx";
import { useSite } from "@/lib/pulsefit/data.js";
import { cn } from "@/lib/pulsefit/cn.js";

function Track({ items, reverse }) {
  const words = [...items, ...items];
  const half = (key) => (
    <div key={key} aria-hidden={key === "b" || undefined} className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-2xl tracking-wide sm:text-[2rem]">{w}</span>
          <Sparkle className="size-4 sm:size-5" />
        </span>
      ))}
    </div>
  );
  return <div className={cn("flex w-max", reverse ? "animate-marquee-rev" : "animate-marquee")}>{[half("a"), half("b")]}</div>;
}

export function Marquee() {
  const { t } = useSite();
  return (
    <section aria-hidden className="relative z-20 h-36 overflow-hidden bg-gradient-to-b from-ink-950 to-ink-900 sm:h-44">
      <div className="absolute -inset-x-10 top-1/2 -translate-y-1/2 rotate-[3deg] bg-blaze py-2.5 text-black sm:py-3">
        <Track items={t.marquee.bottom} reverse />
      </div>
      <div className="absolute -inset-x-10 top-1/2 -translate-y-1/2 -rotate-[2.5deg] bg-volt py-2.5 text-black shadow-[0_18px_50px_-12px_rgba(0,0,0,0.9)] sm:py-3">
        <Track items={t.marquee.top} />
      </div>
    </section>
  );
}
