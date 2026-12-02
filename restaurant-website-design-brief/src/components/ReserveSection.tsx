"use client";

import { ReservationForm } from "@/components/ReservationForm";
import { Reveal } from "@/components/Reveal";
import { IMG, RESTAURANT } from "@/data/restaurant";
import { imageAlt } from "@/lib/images";
import { useI18n } from "@/i18n/I18nProvider";

export function ReserveSection() {
  const { t, items } = useI18n();
  const faqs = items<{ q: string; a: string }>("reserve.faq");

  return (
    <section id="reserve" className="relative overflow-hidden bg-sand">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(192,90,52,0.35), transparent 42%), radial-gradient(circle at 88% 8%, rgba(201,162,75,0.4), transparent 38%), radial-gradient(circle at 70% 92%, rgba(95,107,74,0.3), transparent 45%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-terracotta">{t("reserve.eyebrow")}</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.4rem)] font-light leading-[1.06] text-espresso">
                {t("reserve.titleA")}
                <br />
                <span className="font-medium italic text-clay">{t("reserve.titleB")}</span>
              </h2>
              <p className="mt-6 max-w-xl text-[1.01rem] leading-relaxed text-ink/72">{t("reserve.intro")}</p>
            </Reveal>

            <div className="mt-9">
              <ReservationForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Reveal delay={60}>
                <div className="relative overflow-hidden rounded-[1.5rem] border border-clay/25">
                  <img
                    src={IMG.freshPasta}
                    alt={imageAlt("freshPasta")}
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                    width={1200}
                    height={800}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="eyebrow text-[0.5rem] text-brass">{t("reserve.goodToKnow")}</p>
                    <p className="mt-1.5 font-display text-lg font-medium leading-snug text-cream">
                      {t("reserve.goodToKnowBody")}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-7 divide-y divide-clay/20 overflow-hidden rounded-[1.5rem] border border-clay/25 bg-cream/70 backdrop-blur-sm">
                  {faqs.map((faq, i) => (
                    <details key={faq.q} className="group" open={i === 0}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-start font-display text-[1rem] font-semibold tracking-tight text-ink transition-colors hover:text-terracotta [&::-webkit-details-marker]:hidden">
                        {faq.q}
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-clay/35 text-clay transition-transform duration-300 group-open:rotate-45">
                          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
                            <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                          </svg>
                        </span>
                      </summary>
                      <p className="px-5 pb-5 text-[0.91rem] leading-relaxed text-ink/72">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={160}>
                <div className="mt-7 flex items-center gap-4 rounded-[1.5rem] border border-clay/25 bg-espresso p-5 text-cream">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-terracotta/20 text-ember">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                      <path
                        d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm text-cream/65">{t("reserve.preferToTalk")}</p>
                    <a
                      href={RESTAURANT.phoneHref}
                      dir="ltr"
                      className="block font-display text-xl font-semibold text-cream transition-colors hover:text-brass"
                    >
                      {RESTAURANT.phone}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
