"use client";

import { Reveal } from "@/components/Reveal";
import { IMG } from "@/data/restaurant";
import { imageAlt } from "@/lib/images";
import { useI18n } from "@/i18n/I18nProvider";

export function Story() {
  const { t, list, items, locale } = useI18n();
  const paras = list("story.paras");
  const timeline = items<{ year: string; title: string; body: string }>("story.timeline");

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
                    alt={imageAlt("hearthChef")}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    width={1000}
                    height={1250}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                </div>
                <figcaption className="absolute -bottom-6 start-6 end-6 rounded-xl border border-brass/40 bg-parchment px-5 py-4 text-ink shadow-[0_28px_50px_-30px_rgba(0,0,0,0.9)] sm:start-8 sm:end-8">
                  <p className="eyebrow text-[0.52rem] text-terracotta">{t("story.chefLabel")}</p>
                  <p className="mt-1 font-display text-lg font-semibold">{t("story.chefName")}</p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-ink/70">{t("story.chefQuote")}</p>
                </figcaption>
              </Reveal>
              <div className="mt-12 grid grid-cols-2 gap-4">
                <Reveal delay={60}>
                  <div className="aspect-square overflow-hidden rounded-2xl border border-cream/12">
                    <img
                      src={IMG.pastaHands}
                      alt={imageAlt("pastaHands")}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      width={1000}
                      height={1000}
                    />
                  </div>
                </Reveal>
                <Reveal delay={120}>
                  <div className="aspect-square overflow-hidden rounded-2xl border border-cream/12">
                    <img
                      src={IMG.charredBread}
                      alt={imageAlt("charredBread")}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      width={1000}
                      height={1000}
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-brass">{t("story.eyebrow")}</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.4rem)] font-light leading-[1.08]">
                {t("story.titleA")}
                <br />
                <span className="font-medium italic text-ember">{t("story.titleB")}</span>
                <br />
                {t("story.titleC")}
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 max-w-2xl space-y-5 text-[1.01rem] leading-relaxed text-cream/75">
                <p>{paras[0]}</p>
                <p>{paras[1]}</p>
                <p className="border-s-2 border-ember/60 ps-5 font-display text-[1.18rem] italic leading-snug text-cream/90">
                  {locale === "fa" ? `«${paras[2]}»` : `“${paras[2]}”`}
                </p>
                <p className="text-[0.72rem] font-bold text-brass">{t("story.quoteBy")}</p>
              </div>
            </Reveal>

            <ol className="mt-12 space-y-1">
              {timeline.map((entry, i) => (
                <Reveal as="li" key={entry.year} delay={i * 70}>
                  <div className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 border-t border-cream/12 py-5 transition-colors hover:border-brass/45">
                    <span className="font-display text-xl font-medium text-ember">{entry.year}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-cream transition-colors group-hover:text-brass">
                        {entry.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[0.93rem] leading-relaxed text-cream/65">{entry.body}</p>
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
