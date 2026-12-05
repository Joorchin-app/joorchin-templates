import { useMemo } from "react";
import { ArrowLeft, Headphones, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { IMAGES, PROMO, TRUST_CARDS } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { endOfToday, useCountdown } from "./hooks";
import { padFa } from "./format";

const TRUST_ICONS = { truck: Truck, shield: ShieldCheck, headset: Headphones };

/**
 * Two-column section: 3 stacked white trust cards + solid Deep Blue 50% promo banner
 * (no gradients) with a live countdown timer.
 */
export function PromoBanner({ onCta }) {
  const deadline = useMemo(() => endOfToday(), []);
  const { hours, minutes, seconds } = useCountdown(deadline);
  const tiles = [
    { id: "seconds", label: "ثانیه", value: seconds, highlight: true },
    { id: "minutes", label: "دقیقه", value: minutes, highlight: false },
    { id: "hours", label: "ساعت", value: hours, highlight: false },
  ];

  return (
    <section aria-label="پیشنهاد ویژه و تضمین‌ها" className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          {TRUST_CARDS.map((card, idx) => {
            const Icon = TRUST_ICONS[card.icon] || ShieldCheck;
            const isPink = idx === 1;
            return (
              <div
                key={card.id}
                className="flex flex-1 items-center gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 transition-colors duration-150 hover:border-powder-blue sm:p-5"
              >
                <span
                  className={
                    isPink
                      ? "flex size-12 shrink-0 items-center justify-center rounded-lg bg-light-secondary-container text-light-on-secondary-container"
                      : "flex size-12 shrink-0 items-center justify-center rounded-lg bg-light-primary-container text-light-on-primary-container"
                  }
                >
                  <Icon aria-hidden className="size-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative flex min-h-[280px] items-center overflow-hidden rounded-xl border border-light-outline-variant bg-deep-blue text-light-on-primary lg:col-span-8">
          <PetImage
            src={IMAGES.promo}
            alt={PROMO.imageAlt}
            className="absolute inset-0 size-full object-cover object-left opacity-35"
          />
          <div aria-hidden className="absolute inset-0 bg-deep-blue/70" />

          <div className="relative z-10 flex max-w-lg flex-col items-start gap-4 p-6 sm:p-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container px-3 py-1 font-label text-[12px] leading-[16px] font-semibold text-light-on-secondary-container">
              <Sparkles aria-hidden className="size-3.5" />
              <span>{PROMO.badge}</span>
            </span>

            <h2 className="font-display text-[28px] leading-[34px] font-semibold tracking-[-0.25px] text-light-on-primary sm:text-[40px] sm:leading-[46px] sm:tracking-[-0.5px]">
              تخفیف ویژه <span className="text-blush-pink">تا ۵۰٪</span>
            </h2>

            <p className="font-body text-[14px] leading-[22px] text-light-primary-container">{PROMO.subtitle}</p>

            <div
              className="flex items-center gap-2 pt-1 tabular-nums"
              role="timer"
              aria-label="زمان باقی‌مانده تا پایان پیشنهاد"
            >
              {tiles.map((tile, idx) => (
                <div key={tile.id} className="flex items-center gap-2">
                  <div className="min-w-14 rounded-lg bg-light-surface-container-lowest px-3 py-2 text-center text-light-on-surface">
                    <span
                      className={
                        tile.highlight
                          ? "block font-title text-[16px] leading-[22px] font-semibold text-light-secondary"
                          : "block font-title text-[16px] leading-[22px] font-semibold text-light-on-surface"
                      }
                    >
                      {padFa(tile.value)}
                    </span>
                    <span className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                      {tile.label}
                    </span>
                  </div>
                  {idx < tiles.length - 1 ? (
                    <span aria-hidden className="font-title text-[16px] font-semibold text-light-on-primary">
                      :
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href="#best-sellers"
                onClick={onCta}
                className="inline-flex items-center gap-2 rounded-lg bg-light-surface-container-lowest px-6 py-2.5 font-label text-[14px] leading-[20px] font-semibold text-light-on-surface transition-colors duration-150 hover:bg-light-secondary-container whitespace-nowrap"
              >
                <span>{PROMO.cta}</span>
                <ArrowLeft aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
