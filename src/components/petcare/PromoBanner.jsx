import { useMemo } from "react";
import { ArrowLeft, Headphones, ShieldCheck, Truck } from "lucide-react";
import { IMAGES, PROMO, TRUST_CARDS } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { endOfToday, useCountdown } from "./hooks";
import { padFa } from "./format";

const TRUST_ICONS = { truck: Truck, shield: ShieldCheck, headset: Headphones };

/**
 * Three stacked trust cards beside the forest-green 50% offer banner with a
 * live countdown that runs until the end of the day (DESIGN.md §4.4).
 */
export function PromoBanner({ onCta }) {
  const deadline = useMemo(() => endOfToday(), []);
  const { hours, minutes, seconds } = useCountdown(deadline);
  const tiles = [
    { id: "hours", label: "ساعت", value: hours },
    { id: "minutes", label: "دقیقه", value: minutes },
    { id: "seconds", label: "ثانیه", value: seconds },
  ];

  return (
    <section aria-label="پیشنهاد ویژه و تضمین‌ها" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-5">
            {TRUST_CARDS.map((card) => {
              const Icon = TRUST_ICONS[card.icon] || ShieldCheck;
              return (
                <div
                  key={card.id}
                  className="flex flex-1 items-center gap-4 rounded-3xl border border-cream-300 bg-white p-4 shadow-soft sm:p-5"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-orange-light text-orange-ink">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-black text-ink">{card.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{card.description}</span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-[2.5rem] bg-forest text-white">
              <PetImage src={IMAGES.promo} alt={PROMO.imageAlt} className="absolute inset-0 size-full object-cover opacity-50" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-l from-forest via-forest/85 to-forest/35" />

              <div className="relative flex h-full flex-col items-start gap-5 p-6 sm:p-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-orange px-4 py-1.5 text-xs font-black text-ink sm:text-sm">
                  {PROMO.badge}
                </span>

                <div>
                  <h2 className="text-3xl leading-tight font-black sm:text-4xl lg:text-[42px]">{PROMO.headline}</h2>
                  <p className="mt-2 max-w-md text-sm leading-7 text-white/85 sm:text-base">{PROMO.subtitle}</p>
                </div>

                <div className="flex items-center gap-2 sm:gap-3" role="timer" aria-label="زمان باقی‌مانده تا پایان پیشنهاد">
                  {tiles.map((tile) => (
                    <div
                      key={tile.id}
                      className="flex min-w-16 flex-col items-center rounded-2xl border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-sm sm:min-w-20 sm:px-4 sm:py-3"
                    >
                      <span className="text-2xl leading-none font-black tabular-nums sm:text-3xl">{padFa(tile.value)}</span>
                      <span className="mt-1.5 text-[11px] font-medium text-white/75 sm:text-xs">{tile.label}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#best-sellers"
                  onClick={onCta}
                  className="mt-auto inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-black text-ink shadow-glow transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-orange-dark sm:text-base"
                >
                  <span>{PROMO.cta}</span>
                  <ArrowLeft aria-hidden className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
