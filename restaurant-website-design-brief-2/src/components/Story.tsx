import { IMG } from "@/data/restaurant";
import { Reveal } from "@/components/Reveal";
import { getDict, type Locale } from "@/i18n/config";

export function Story({ locale }: { locale: Locale }) {
  const t = getDict(locale).story;

  return (
    <section id="story" className="grain relative isolate overflow-hidden bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-cream/12">
                  <img
                    src={IMG.hearthChef}
                    alt={t.chefName}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    width={1000}
                    height={1250}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                </div>
                <figcaption className="absolute -bottom-6 inset-x-6 rounded-xl border border-brass/40 bg-parchment px-5 py-4 text-ink shadow-[0_28px_50px_-30px_rgba(0,0,0,0.9)] sm:inset-x-8">
                  <p className="eyebrow text-[0.52rem] text-terracotta">{t.chefLabel}</p>
                  <p className="mt-1 font-display text-lg font-semibold">{t.chefName}</p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-ink/70">{t.chefQuote}</p>
                </figcaption>
              </Reveal>
              <div className="mt-12 grid grid-cols-2 gap-4">
                <Reveal delay={60}>
                  <div className="aspect-square overflow-hidden rounded-2xl border border-cream/12">
                    <img src={IMG.pastaHands} alt={t.timeline[1].title} className="h-full w-full object-cover" loading="lazy" width={1000} height={1000} />
                  </div>
                </Reveal>
                <Reveal delay={120}>
                  <div className="aspect-square overflow-hidden rounded-2xl border border-cream/12">
                    <img src={IMG.charredBread} alt={t.timeline[0].title} className="h-full w-full object-cover" loading="lazy" width={1000} height={1000} />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-brass">{t.eyebrow}</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] font-light leading-[1.18] tracking-[-0.02em]">
                {t.title[0]}
                <br />
                <span className="font-medium italic text-ember">{t.title[1]}</span>{" "}
                {t.title[2]}
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 max-w-2xl space-y-5 text-[1.02rem] leading-relaxed text-cream/75">
                <p>{t.p1}</p>
                <p>{t.p2}</p>
                <p className="border-s-2 border-ember/60 ps-5 font-display text-[1.15rem] leading-relaxed text-cream/90">
                  {t.quote}
                </p>
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-brass">{t.quoteBy}</p>
              </div>
            </Reveal>

            <ol className="mt-12 space-y-1">
              {t.timeline.map((entry, i) => (
                <Reveal as="li" key={entry.year} delay={i * 70}>
                  <div className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 border-t border-cream/12 py-5 transition-colors hover:border-brass/45">
                    <span className="font-display text-xl font-medium text-ember tabular-nums">{entry.year}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-cream transition-colors group-hover:text-brass">
                        {entry.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[0.94rem] leading-relaxed text-cream/65">{entry.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
