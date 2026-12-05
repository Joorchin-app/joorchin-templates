import { ArrowLeft, BadgeCheck, Rocket, ShieldCheck, Truck } from "lucide-react";
import { HERO, IMAGES } from "@/content/petcare";
import { PetImage } from "./PetImage";

const BADGE_ICONS = {
  shield: ShieldCheck,
  truck: Truck,
  rocket: Rocket,
};

/**
 * Soft Editorial Hero section: solid cool neutral surface (#F3F6FA),
 * 1px outline-variant bottom border, Lora editorial display headline,
 * crisp 8px buttons, and framed image with two editorial trust cards.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-light-outline-variant bg-light-surface-container-low pt-10 pb-20 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-4 text-start lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-light-secondary-container px-3.5 py-1.5 font-label text-[12px] leading-[16px] font-semibold text-light-on-secondary-container">
              <BadgeCheck aria-hidden className="size-4 shrink-0" />
              <span>{HERO.eyebrow}</span>
            </span>

            <h1 className="font-display text-[32px] leading-[38px] font-semibold tracking-[-0.5px] text-light-on-surface text-balance sm:text-[52px] sm:leading-[58px] sm:tracking-[-0.75px]">
              {HERO.headline}
            </h1>

            <p className="max-w-prose font-body text-[16px] leading-[26px] text-light-on-surface-variant text-pretty">
              {HERO.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#best-sellers"
                className="inline-flex items-center gap-2 rounded-lg bg-light-primary px-6 py-2.5 font-label text-[14px] leading-[20px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue whitespace-nowrap"
              >
                <span>{HERO.primaryCta}</span>
                <ArrowLeft aria-hidden className="size-4" />
              </a>
              <a
                href="#finder"
                className="inline-flex items-center gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-label text-[14px] leading-[20px] font-semibold text-light-primary transition-colors duration-150 hover:bg-light-surface-container whitespace-nowrap"
              >
                <span>{HERO.secondaryCta}</span>
              </a>
            </div>

            {HERO.stats?.length ? (
              <div className="flex flex-wrap items-center gap-6 pt-3 text-light-on-surface-variant">
                {HERO.stats.map((stat) => (
                  <div key={stat.id} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className={
                        stat.color === "success"
                          ? "size-2.5 rounded-full bg-success"
                          : "size-2.5 rounded-full bg-powder-blue"
                      }
                    />
                    <span className="font-body text-[14px] leading-[22px] tabular-nums">{stat.text}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-2">
              <PetImage
                src={IMAGES.hero}
                alt={HERO.imageAlt}
                eager
                fetchPriority="high"
                className="h-[310px] w-full rounded-lg object-cover sm:h-[390px]"
              />
            </div>

            {HERO.badges.map((badge, index) => {
              const Icon = BADGE_ICONS[badge.icon] || ShieldCheck;
              const isFirst = index === 0;
              return (
                <div
                  key={badge.id}
                  className={
                    isFirst
                      ? "hidden items-center gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 sm:absolute sm:-top-4 sm:start-4 sm:flex"
                      : "hidden items-center gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 sm:absolute sm:end-4 sm:bottom-4 sm:flex"
                  }
                >
                  <span
                    className={
                      isFirst
                        ? "flex size-9 shrink-0 items-center justify-center rounded-lg bg-light-primary-container text-light-on-primary-container"
                        : "flex size-9 shrink-0 items-center justify-center rounded-lg bg-light-secondary-container text-light-on-secondary-container"
                    }
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <p className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
                      {badge.value}
                    </p>
                    <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                      {badge.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
