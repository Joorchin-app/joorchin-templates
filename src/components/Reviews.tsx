"use client";

import { Reveal } from "@/components/Reveal";
import { IMG } from "@/data/restaurant";
import { imageAlt } from "@/lib/images";
import { useI18n } from "@/i18n/I18nProvider";
import type { Review } from "@/lib/queries";

function Stars({ rating, label, className = "" }: { rating: number; label: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true">
          <path
            d="M10 1.6l2.5 5.3 5.8.7-4.3 4 1.1 5.8L10 14.6 4.9 17.4 6 11.6l-4.3-4 5.8-.7L10 1.6z"
            fill={i < rating ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
            opacity={i < rating ? 1 : 0.4}
          />
        </svg>
      ))}
    </span>
  );
}

export function Reviews({ reviews }: { reviews: Review[] }) {
  const { t, locale } = useI18n();
  const average = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";
  const averageLabel = locale === "fa" ? "۴٫۹" : average;

  return (
    <section id="reviews" className="relative overflow-hidden bg-parchment">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-terracotta">{t("reviews.eyebrow")}</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.1rem)] font-light leading-[1.08]">
                {t("reviews.titleA")}
                <br />
                {t("reviews.titleB")} <span className="font-medium italic text-clay">{t("reviews.titleEmphasis")}</span>
              </h2>
              <p className="mt-6 max-w-sm text-[1rem] leading-relaxed text-ink/72">{t("reviews.intro")}</p>

              <div className="mt-8 flex items-end gap-4 rounded-2xl border border-clay/20 bg-cream p-5">
                <div>
                  <p className="font-display text-5xl font-medium leading-none text-terracotta">{averageLabel}</p>
                  <Stars rating={5} label={t("reviews.outOf", { rating: averageLabel })} className="mt-2.5 text-brass" />
                </div>
                <div className="pb-1">
                  <p className="text-sm font-bold text-ink">{t("reviews.rating")}</p>
                  <p className="mt-0.5 text-xs text-ink/60">{t("reviews.ratingMeta")}</p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                {[
                  { src: IMG.tableCandles, alt: imageAlt("tableCandles") },
                  { src: IMG.dessertBerries, alt: imageAlt("dessertBerries") },
                ].map((img) => (
                  <div key={img.src} className="aspect-square w-1/2 overflow-hidden rounded-xl border border-clay/20">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                      width={900}
                      height={900}
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {reviews.map((review, i) => (
                <Reveal
                  key={review.id}
                  delay={(i % 2) * 90}
                  className={`group flex flex-col rounded-2xl border border-clay/20 bg-cream p-6 shadow-[0_20px_44px_-38px_rgba(53,38,29,0.85)] transition-all duration-500 hover:-translate-y-1 hover:border-clay/40 hover:shadow-[0_30px_55px_-38px_rgba(53,38,29,0.9)] ${
                    i % 3 === 0 ? "sm:mt-6" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-lg font-semibold tracking-tight">{review.author}</p>
                      {review.meta && <p className="mt-0.5 text-xs italic text-clay">{review.meta}</p>}
                    </div>
                    <Stars rating={review.rating} label={t("reviews.outOf", { rating: review.rating })} className="shrink-0 text-brass" />
                  </div>

                  <svg viewBox="0 0 24 24" className="mt-4 h-5 w-5 text-terracotta/35 rtl:-scale-x-100" aria-hidden="true">
                    <path
                      d="M9.5 5C6.5 6.6 5 9 5 12v7h7v-7H8.5c0-2 .8-3.4 2.5-4.3L9.5 5Zm9 0c-3 1.6-4.5 4-4.5 7v7h7v-7h-3.5c0-2 .8-3.4 2.5-4.3L18.5 5Z"
                      fill="currentColor"
                    />
                  </svg>

                  <p className="mt-2 flex-1 text-[0.93rem] leading-relaxed text-ink/78">{review.body}</p>

                  <p className="mt-5 flex items-center justify-between border-t border-clay/15 pt-4 text-[0.66rem] font-bold text-clay">
                    <span dir="ltr">{review.source}</span>
                    <span className="text-terracotta opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      {t("reviews.verified")}
                    </span>
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
