import { ArrowLeft, Bone, Heart, PawPrint, Star, Truck } from "lucide-react";
import { HERO, IMAGES } from "@/content/petcare";
import { PetImage } from "./PetImage";

const BADGE_ICONS = {
  star: Star,
  truck: Truck,
};

/**
 * Hero section (DESIGN.md §4.2): warm radial aura, line-art doodles, the
 * "سلام دوست پشمالو!" headline, a pill CTA and the side image with two
 * floating trust badges.
 */
export function Hero() {
  return (
    <section id="hero" className="hero-warm-bg relative overflow-hidden pt-8 pb-24 sm:pt-12 sm:pb-28 lg:pt-16 lg:pb-36">
      {/* Line-art doodles */}
      <Heart aria-hidden strokeWidth={1.25} className="pet-doodle top-10 start-[6%] size-16 -rotate-12 sm:size-20" />
      <PawPrint aria-hidden strokeWidth={1.25} className="pet-doodle bottom-20 start-[40%] size-12 rotate-12 sm:size-14" />
      <Bone aria-hidden strokeWidth={1.25} className="pet-doodle top-16 end-[5%] size-16 rotate-12 sm:size-24" />
      <PawPrint aria-hidden strokeWidth={1.25} className="pet-doodle bottom-28 end-[42%] hidden size-10 -rotate-6 sm:block" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white/85 px-4 py-1.5 text-xs font-bold text-sage shadow-soft sm:text-sm">
              <PawPrint aria-hidden className="size-4 fill-orange text-orange" />
              {HERO.eyebrow}
            </span>

            <h1 className="mt-5 text-[36px] leading-[1.2] font-black text-ink sm:text-[48px] lg:text-[60px]">
              {HERO.headline}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-8 text-muted sm:text-base lg:text-lg">{HERO.subtitle}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#best-sellers"
                className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-base font-black text-ink shadow-glow transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-orange-dark"
              >
                <span>{HERO.primaryCta}</span>
                <ArrowLeft aria-hidden className="size-5" />
              </a>
              <a
                href="#finder"
                className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white px-6 py-3.5 text-base font-bold text-ink transition-colors hover:border-orange hover:text-orange-ink"
              >
                {HERO.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div aria-hidden className="absolute -inset-6 rounded-[3rem] bg-orange-light/70 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-white shadow-card">
                <PetImage
                  src={IMAGES.hero}
                  alt={HERO.imageAlt}
                  eager
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {HERO.badges.map((badge, index) => {
                const Icon = BADGE_ICONS[badge.icon] || Star;
                const position =
                  index === 0
                    ? "-top-4 -start-3 sm:-top-5 sm:-start-6"
                    : "-bottom-5 -end-3 sm:-bottom-6 sm:-end-6";
                return (
                  <div
                    key={badge.id}
                    className={`absolute ${position} flex items-center gap-3 rounded-2xl border border-cream-300 bg-white px-3.5 py-2.5 shadow-soft`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-light text-orange-ink">
                      <Icon aria-hidden className={badge.icon === "star" ? "size-5 fill-orange text-orange" : "size-5"} />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm font-black text-ink">{badge.value}</span>
                      <span className="mt-0.5 text-xs text-muted">{badge.label}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
