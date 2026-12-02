"use client";

import { Reveal } from "@/components/Reveal";
import { IMG } from "@/data/restaurant";
import { imageAlt } from "@/lib/images";
import { useI18n } from "@/i18n/I18nProvider";

const PILLAR_ICONS = [
  <svg key="fire" viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
    <path
      d="M16 4c2.6 4.4 6.5 7 6.5 12.2A6.5 6.5 0 0 1 16 22.7a6.5 6.5 0 0 1-6.5-6.5c0-2.7 1.3-4.6 2.9-6.1.3 1.9 1.3 3.1 2.6 3.5C15.2 9.9 15 7.2 16 4Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M7 27h18M10 30h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
  </svg>,
  <svg key="bread" viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
    <path d="M6 13c0-3.9 4.5-6 10-6s10 2.1 10 6c0 1.6-.9 2.7-2 3.4V25a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-8.6C6.9 15.7 6 14.6 6 13Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 12.5v3M16 12v3.5M20 12.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".6" />
  </svg>,
  <svg key="farm" viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
    <path d="M16 28V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M16 17c0-4.4 3.1-7.5 8-7.5 0 4.4-3.1 7.5-8 7.5ZM16 12.5C16 8 12.9 5 8 5c0 4.5 3.1 7.5 8 7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M16 28H9M16 23h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
  </svg>,
];

export function Welcome() {
  const { t, items } = useI18n();
  const stats = items<{ value: string; label: string }>("welcome.stats");
  const pillars = items<{ title: string; body: string }>("welcome.pillars");

  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-terracotta">{t("welcome.eyebrow")}</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.3rem)] font-light leading-[1.08]">
                {t("welcome.titleA")}
                <br />
                {t("welcome.titleB")}
                <br />
                <span className="font-medium italic text-clay">{t("welcome.titleEmphasis")}</span>
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <p className="mt-8 max-w-xl text-[1.03rem] leading-relaxed text-ink/80">{t("welcome.body1")}</p>
              <p className="mt-5 max-w-xl text-[1.03rem] leading-relaxed text-ink/80">{t("welcome.body2")}</p>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                {stats.map((stat, i) => (
                  <div key={stat.label} className="flex items-center gap-8">
                    {i > 0 && <div className="h-10 w-px bg-clay/25" aria-hidden="true" />}
                    <div>
                      <p className="font-display text-4xl font-medium text-terracotta">{stat.value}</p>
                      <p className="eyebrow mt-1 text-[0.56rem] text-clay">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={80} className="relative">
              <div className="relative ms-auto aspect-[4/5] w-[86%] overflow-hidden rounded-t-[14rem] rounded-b-[2rem] border border-clay/20 bg-sand shadow-[0_40px_80px_-50px_rgba(53,38,29,0.75)] sm:w-[74%]">
                <img
                  src={IMG.diningRoom}
                  alt={imageAlt("diningRoom")}
                  className="h-full w-full object-cover transition-transform duration-[1.4s] hover:scale-[1.04]"
                  loading="lazy"
                  width={1200}
                  height={1500}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 font-display text-lg italic text-cream">
                  {t("welcome.imageQuote")}
                </p>
              </div>
              <div className="absolute start-0 bottom-10 w-[46%] overflow-hidden rounded-2xl border-4 border-cream shadow-[0_24px_50px_-28px_rgba(53,38,29,0.8)]">
                <img
                  src={IMG.intimateTable}
                  alt={imageAlt("intimateTable")}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  width={1200}
                  height={900}
                />
              </div>
              <div className="absolute end-0 top-6 hidden -rotate-6 rounded-xl border border-brass/50 bg-parchment px-4 py-3 text-center shadow-lg sm:block rtl:rotate-6">
                <p className="eyebrow text-[0.5rem] text-clay">{t("welcome.woodLabel")}</p>
                <p className="mt-1 font-display text-sm font-semibold text-terracotta">{t("welcome.woodValue")}</p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-clay/20 bg-clay/20 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 90} className="group bg-cream p-7 transition-colors hover:bg-parchment sm:p-9">
              <span className="inline-grid h-14 w-14 place-items-center rounded-full bg-terracotta/10 text-terracotta transition-all duration-500 group-hover:bg-terracotta group-hover:text-cream group-hover:rotate-6">
                {PILLAR_ICONS[i]}
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{pillar.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/72">{pillar.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
