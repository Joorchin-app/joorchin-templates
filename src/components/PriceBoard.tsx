import { fa, faNum } from "@/lib/format";

export type PriceItem = { name: string; price: number; unit: string };

/**
 * تختهٔ قیمت بازار — برچسب‌های مینایی روی تختهٔ سبز تیره
 * که مثل تابلوی پشت ویترین، آرام از راست به چپ حرکت می‌کنند.
 */
export default function PriceBoard({ items }: { items: PriceItem[] }) {
  if (items.length === 0) return null;
  const doubled = [...items, ...items];

  return (
    <section
      aria-label="قیمت روز بازار"
      className="paper-grain relative overflow-hidden border-b-4 border-pine bg-pine-900 py-5 text-kraft"
    >
      <div className="dots absolute inset-0 opacity-40" />

      <div className="relative mx-auto flex max-w-[1400px] items-center gap-4 px-4">
        <div className="hidden shrink-0 -rotate-2 items-center gap-2 border-2 border-kraft bg-persimmon px-4 py-2.5 shadow-[5px_5px_0_rgba(0,0,0,.4)] sm:flex">
          <span className="block h-2.5 w-2.5 rounded-full bg-white" />
          <span className="whitespace-nowrap font-display text-xl text-white">
            قیمت روز بازار
          </span>
        </div>

        <div className="marquee-wrap relative flex-1 overflow-hidden">
          <div className="marquee-track marquee-fast">
            {doubled.map((it, i) => (
              <span
                key={`${it.name}-${i}`}
                className="flex items-baseline gap-2 whitespace-nowrap border border-kraft/30 bg-pine/70 px-3.5 py-1.5"
              >
                <span className="text-[0.8rem] text-kraft/80">{it.name}</span>
                <span className="font-display text-2xl leading-none text-persimmon tabular-nums">
                  {faNum(it.price)}
                </span>
                <span className="text-[0.65rem] text-sage-2">
                  تومان / {it.unit}
                </span>
                <span className="text-persimmon/70">★</span>
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-l from-pine-900 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-r from-pine-900 to-transparent" />
        </div>

        <span className="hidden shrink-0 border-l border-kraft/25 pl-4 text-[0.7rem] tracking-widest text-sage-2 lg:block">
          {fa(new Date().getHours()).padStart(2, "0")}:
          {fa(String(new Date().getMinutes()).padStart(2, "0"))}
        </span>
      </div>
    </section>
  );
}
