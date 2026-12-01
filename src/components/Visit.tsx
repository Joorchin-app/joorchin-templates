"use client";

import { useEffect, useState } from "react";

import { MapArt } from "@/components/MapArt";
import { Reveal } from "@/components/Reveal";
import { HOURS_DISPLAY, RESTAURANT, hoursForDayIndex } from "@/data/restaurant";
import { formatClock } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
};

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function OpenStatus() {
  const now = useNow();
  const { t, list, locale } = useI18n();
  if (!now) return <span className="block h-4 w-40 animate-pulse rounded bg-cream/10" />;

  const entry = hoursForDayIndex(now.getDay());
  const minutes = now.getHours() * 60 + now.getMinutes();
  const current = entry?.segments.find((s) => minutes >= toMinutes(s.open) && minutes < toMinutes(s.close));
  const longDays = list("days.long");

  let label = t("visit.status.closedNow");
  if (current) {
    label = t("visit.status.openNow", { time: formatClock(current.close, locale) });
  } else if (entry && !entry.closed) {
    const next = entry.segments.find((s) => minutes < toMinutes(s.open));
    if (next) label = t("visit.status.opensToday", { time: formatClock(next.open, locale) });
  }
  if (!current && !entry?.segments.some((s) => minutes < toMinutes(s.open))) {
    for (let i = 1; i <= 7; i += 1) {
      const idx = (now.getDay() + i) % 7;
      const day = hoursForDayIndex(idx);
      if (day && !day.closed && day.segments.length) {
        label = t("visit.status.opensLater", {
          day: i === 1 ? t("visit.status.tomorrow") : longDays[idx],
          time: formatClock(day.segments[0].open, locale),
        });
        break;
      }
    }
  }

  return (
    <span className="flex items-center gap-2 text-[0.76rem] font-bold">
      <span className={`relative grid h-2 w-2 place-items-center ${current ? "text-ember" : "text-cream/40"}`}>
        {current && <span className="absolute h-2 w-2 animate-pulse-ring rounded-full bg-ember" />}
        <span className={`h-2 w-2 rounded-full ${current ? "bg-ember" : "bg-cream/40"}`} />
      </span>
      <span className={current ? "text-cream" : "text-cream/55"}>{label}</span>
    </span>
  );
}

export function Visit() {
  const now = useNow();
  const { t, list, locale } = useI18n();
  const todayIndex = now?.getDay() ?? -1;
  const dayNames = list("days.long");
  const segmentLabel = (kind?: "brunch" | "dinner") =>
    kind === "brunch" ? t("days.brunch") : kind === "dinner" ? t("days.dinner") : "";

  return (
    <section id="visit" className="relative overflow-hidden bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-brass">{t("visit.eyebrow")}</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.1rem)] font-light leading-[1.08]">
                {t("visit.titleA")}
                <br />
                <span className="font-medium italic text-ember">{t("visit.titleB")}</span>
              </h2>

              <div className="mt-7 rounded-2xl border border-cream/12 bg-cream/5 p-5">
                <OpenStatus />
                <p className="mt-3 text-[0.9rem] leading-relaxed text-cream/65">{t("visit.bookingNote")}</p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-9 overflow-hidden rounded-2xl border border-cream/12">
                <table className="w-full border-collapse text-[0.9rem]">
                  <caption className="sr-only">{t("visit.hoursCaption")}</caption>
                  <thead>
                    <tr className="bg-cream/8 text-start">
                      <th scope="col" className="eyebrow px-5 py-3 text-start text-[0.54rem] text-brass">
                        {t("visit.day")}
                      </th>
                      <th scope="col" className="eyebrow px-5 py-3 text-end text-[0.54rem] text-brass">
                        {t("visit.hours")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {HOURS_DISPLAY.map((index) => {
                      const day = hoursForDayIndex(index);
                      if (!day) return null;
                      const isToday = index === todayIndex;
                      return (
                        <tr
                          key={index}
                          className={`border-t border-cream/10 transition-colors ${
                            isToday ? "bg-ember/12" : "hover:bg-cream/5"
                          }`}
                        >
                          <th scope="row" className="px-5 py-3 text-start font-semibold">
                            <span className="flex items-center gap-2">
                              {dayNames[index]}
                              {isToday && (
                                <span className="rounded-full bg-ember px-2 py-0.5 text-[0.53rem] font-bold text-espresso">
                                  {t("visit.today")}
                                </span>
                              )}
                            </span>
                          </th>
                          <td className="px-5 py-3 text-end text-cream/80">
                            {day.closed ? (
                              <span className="text-cream/45">{t("visit.closed")}</span>
                            ) : (
                              <span>
                                {day.segments.map((seg, i) => (
                                  <span key={i} className="block">
                                    {day.segments.length > 1 && (
                                      <span className="me-1.5 text-[0.58rem] font-bold text-brass">
                                        {segmentLabel(seg.kind)}
                                      </span>
                                    )}
                                    {formatClock(seg.open, locale)} – {formatClock(seg.close, locale)}
                                  </span>
                                ))}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <dl className="mt-9 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-cream/12 p-5">
                  <dt className="eyebrow text-[0.53rem] text-brass">{t("visit.addressLabel")}</dt>
                  <dd className="mt-2 font-display text-base font-semibold leading-snug">
                    {RESTAURANT.address.line1}
                    <br />
                    <span className="text-[0.9rem] font-normal text-cream/70">
                      {locale === "fa" ? RESTAURANT.address.line2Fa : RESTAURANT.address.line2},{" "}
                      {locale === "fa" ? "پورتلند، اورگان" : `${RESTAURANT.address.city}, ${RESTAURANT.address.state}`}{" "}
                      {RESTAURANT.address.zip}
                    </span>
                  </dd>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={RESTAURANT.directionsHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-full bg-terracotta px-4 py-2 text-[0.68rem] font-bold text-cream transition-colors hover:bg-ember"
                    >
                      {t("visit.directions")}
                    </a>
                    <a
                      href={RESTAURANT.mapsHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-full border border-cream/25 px-4 py-2 text-[0.68rem] font-bold text-cream/85 transition-colors hover:border-brass/60 hover:text-brass"
                    >
                      {t("visit.openMaps")}
                    </a>
                  </dd>
                </div>

                <div className="rounded-2xl border border-cream/12 p-5">
                  <dt className="eyebrow text-[0.53rem] text-brass">{t("visit.contactLabel")}</dt>
                  <dd className="mt-2">
                    <a
                      href={RESTAURANT.phoneHref}
                      dir="ltr"
                      className="block font-display text-xl font-semibold tracking-tight text-cream transition-colors hover:text-ember"
                    >
                      {RESTAURANT.phone}
                    </a>
                    <a
                      href={`mailto:${RESTAURANT.email}`}
                      dir="ltr"
                      className="mt-1.5 block text-[0.88rem] text-cream/70 underline decoration-cream/25 underline-offset-4 transition-colors hover:text-brass"
                    >
                      {RESTAURANT.email}
                    </a>
                  </dd>
                  <dd className="mt-3 text-[0.8rem] leading-relaxed text-cream/55">{t("visit.callsAnswered")}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="flex gap-3 rounded-2xl border border-cream/12 p-5">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brass" fill="none" aria-hidden="true">
                    <path d="M4 20V7a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v13M3 20h13M13 11h4.5a2 2 0 0 1 2 2v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M6.5 9h4M6.5 12.5h4M6.5 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <div>
                    <p className="text-sm font-bold">{t("visit.parkingTitle")}</p>
                    <p className="mt-1 text-[0.83rem] leading-relaxed text-cream/62">
                      {locale === "fa" ? RESTAURANT.parkingFa : RESTAURANT.parking}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 rounded-2xl border border-cream/12 p-5">
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brass" fill="none" aria-hidden="true">
                    <rect x="4" y="3.5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M4 10h16M8 21l1.5-3.5M16 21l-1.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <circle cx="8.5" cy="13.5" r="1" fill="currentColor" />
                    <circle cx="15.5" cy="13.5" r="1" fill="currentColor" />
                  </svg>
                  <div>
                    <p className="text-sm font-bold">{t("visit.transitTitle")}</p>
                    <p className="mt-1 text-[0.83rem] leading-relaxed text-cream/62">
                      {locale === "fa" ? RESTAURANT.transitFa : RESTAURANT.transit}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <div className="lg:sticky lg:top-24">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <p className="eyebrow text-brass">{t("visit.mapEyebrow")}</p>
                  <p className="text-xs italic text-cream/55">
                    {t("visit.crossStreet", { street: RESTAURANT.crossStreet })}
                  </p>
                </div>
                <MapArt />
                <p className="mt-4 text-center text-[0.7rem] text-cream/40">{t("visit.mapNote")}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
