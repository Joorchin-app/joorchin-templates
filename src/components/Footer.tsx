"use client";

import Link from "next/link";

import { FlameMark } from "@/components/SiteHeader";
import { HOURS, HOURS_DISPLAY, RESTAURANT, hoursForDayIndex } from "@/data/restaurant";
import { formatClock } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";

export function Footer() {
  const { t, list, locale } = useI18n();
  const dayNames = list("days.long");
  const footLinks = list("footer.links");
  const badges = list("footer.badges");
  const hrefs = ["/#menu", "/menu", "/#story", "/#reviews", "/#visit", "/#reserve"];
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative isolate overflow-hidden bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-brass/40 bg-ember/12 text-ember">
                <FlameMark className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight">{t("brand.name")}</p>
                <p className="eyebrow text-[0.54rem] text-brass">
                  {t("brand.tagline")} · {t("brand.city")}
                </p>
              </div>
            </div>
            <address className="mt-6 not-italic leading-relaxed text-cream/70">
              {RESTAURANT.address.line1}
              <br />
              {locale === "fa" ? RESTAURANT.address.line2Fa : RESTAURANT.address.line2}
              <br />
              {locale === "fa"
                ? `پورتلند، اورگان ${RESTAURANT.address.zip}`
                : `${RESTAURANT.address.city}, ${RESTAURANT.address.state} ${RESTAURANT.address.zip}`}
            </address>
            <div className="mt-5 space-y-2">
              <a
                href={RESTAURANT.phoneHref}
                dir="ltr"
                className="block font-display text-2xl font-semibold tracking-tight text-cream transition-colors hover:text-brass"
              >
                {RESTAURANT.phone}
              </a>
              <a
                href={`mailto:${RESTAURANT.email}`}
                dir="ltr"
                className="block text-sm text-cream/65 transition-colors hover:text-brass"
              >
                {RESTAURANT.email}
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={RESTAURANT.directionsHref}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-cream/25 px-4 py-2 text-[0.68rem] font-bold text-cream/85 transition-colors hover:border-brass/60 hover:text-brass"
              >
                {t("visit.directions")}
              </a>
              {RESTAURANT.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-cream/25 px-4 py-2 text-[0.68rem] font-bold text-cream/85 transition-colors hover:border-brass/60 hover:text-brass"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-[0.56rem] text-brass">{t("footer.hoursHeading")}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.88rem]">
              {HOURS_DISPLAY.map((index) => {
                const day = hoursForDayIndex(index);
                if (!day) return null;
                return (
                  <li key={index} className="flex items-baseline justify-between gap-3 border-b border-cream/8 pb-2">
                    <span className="text-cream/60">{dayNames[index]}</span>
                    <span className="text-end text-cream/85">
                      {day.closed ? (
                        <span className="text-cream/40">{t("visit.closed")}</span>
                      ) : (
                        day.segments.map((seg, i) => (
                          <span key={i} className="block">
                            {formatClock(seg.open, locale)} – {formatClock(seg.close, locale)}
                          </span>
                        ))
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-cream/45">{t("footer.hoursNote")}</p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-[0.56rem] text-brass">{t("footer.exploreHeading")}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.9rem]">
              {footLinks.map((label, i) => (
                <li key={`${hrefs[i]}-${i}`}>
                  <Link href={hrefs[i]} className="text-cream/70 transition-colors hover:text-brass">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/reservations" className="text-cream/55 transition-colors hover:text-brass">
                  {t("footer.board")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-cream/12 bg-cream/5 p-6">
              <p className="font-display text-xl font-medium leading-snug">{t("footer.cta")}</p>
              <Link href="/#reserve" className="btn-primary mt-5 w-full">
                {t("footer.reserveCta")}
              </Link>
              <a href={RESTAURANT.phoneHref} className="btn-ghost mt-3 w-full !border-cream/25 !text-cream hover:!bg-cream/10">
                <span dir="ltr">{RESTAURANT.phone}</span>
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-[0.64rem] font-bold text-cream/40">
              {badges.map((badge, i) => (
                <span key={badge} className="flex items-center gap-3">
                  {i > 0 && <span className="text-brass">✦</span>}
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/12 pt-7 sm:flex-row">
          <p className="text-xs text-cream/45">{t("footer.rights", { year })}</p>
          <p className="text-xs text-cream/25">
            {RESTAURANT.priceLevel} · {locale === "fa" ? `${RESTAURANT.seats} صندلی` : `${RESTAURANT.seats} seats`} ·{" "}
            {HOURS.length} {locale === "fa" ? "روز" : "days"}
          </p>
        </div>
      </div>
    </footer>
  );
}
