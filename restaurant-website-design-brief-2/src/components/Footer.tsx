import { Link } from "@/lib/router";

import { FlameMark } from "@/components/SiteHeader";
import { RESTAURANT_FA } from "@/data/menu.fa";
import { HOURS, RESTAURANT } from "@/data/restaurant";
import { dayLabel, formatClock } from "@/lib/hours";
import { getDict, num, type Locale } from "@/i18n/config";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.footer;
  const year = new Date().getFullYear();

  const address =
    locale === "fa"
      ? [RESTAURANT_FA.addressLine1, RESTAURANT_FA.addressLine2, RESTAURANT_FA.addressFull]
      : [RESTAURANT.address.line1, RESTAURANT.address.line2, `${RESTAURANT.address.city}, ${RESTAURANT.address.state} ${RESTAURANT.address.zip}`];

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
                <p className="font-display text-2xl font-semibold tracking-tight">{dict.common.brand}</p>
                <p className="eyebrow text-[0.55rem] text-brass">
                  {dict.common.tagline} · {dict.common.city}
                </p>
              </div>
            </div>
            <address className="mt-6 not-italic leading-relaxed text-cream/70">
              {address[0]}
              <br />
              {address[1]}
              <br />
              {address[2]}
            </address>
            <div className="mt-5 space-y-2">
              <a
                href={RESTAURANT.phoneHref}
                className="ltr-inline font-display text-2xl font-semibold tracking-tight text-cream transition-colors hover:text-brass"
              >
                {RESTAURANT.phone}
              </a>
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="block text-sm text-cream/65 transition-colors hover:text-brass"
              >
                <span className="ltr-inline">{RESTAURANT.email}</span>
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={RESTAURANT.directionsHref}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-cream/25 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-cream/85 transition-colors hover:border-brass/60 hover:text-brass"
              >
                {dict.common.getDirections}
              </a>
              {RESTAURANT.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-cream/25 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-cream/85 transition-colors hover:border-brass/60 hover:text-brass"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-[0.58rem] text-brass">{dict.common.hours}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.9rem]">
              {HOURS.map((day) => (
                <li key={day.day} className="flex items-baseline justify-between gap-3 border-b border-cream/8 pb-2">
                  <span className="text-cream/60">{dayLabel(day, locale, true)}</span>
                  <span className="text-end tabular-nums text-cream/85">
                    {day.closed ? (
                      <span className="text-cream/40">{dict.common.closed}</span>
                    ) : (
                      day.segments.map((seg, i) => (
                        <span key={i} className="block">
                          {formatClock(seg.open, locale)} – {formatClock(seg.close, locale)}
                        </span>
                      ))
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-cream/45">{dict.visit.hoursNote}</p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-[0.58rem] text-brass">{t.explore}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.92rem]">
              {[
                { href: `/${locale}#menu`, label: t.links.tonightsMenu },
                { href: `/${locale}/menu`, label: t.links.completeMenu },
                { href: `/${locale}#story`, label: t.links.story },
                { href: `/${locale}#reviews`, label: t.links.reviews },
                { href: `/${locale}#visit`, label: t.links.visit },
                { href: `/${locale}#reserve`, label: t.links.reserve },
              ].map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-cream/70 transition-colors hover:text-brass">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-cream/12 bg-cream/5 p-6">
              <p className="font-display text-xl font-medium leading-snug">{t.cta}</p>
              <Link href={`/${locale}#reserve`} className="btn-primary mt-5 w-full">
                {dict.common.reserveTable}
              </Link>
              <a href={RESTAURANT.phoneHref} className="btn-ghost mt-3 w-full !border-cream/25 !text-cream hover:!bg-cream/10">
                {dict.common.call} <span className="ltr-inline">{RESTAURANT.phone}</span>
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-cream/40">
              {t.amenities.map((a, i) => (
                <span key={a} className="flex items-center gap-3">
                  {i > 0 && <span className="text-brass">✦</span>}
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/12 pt-7 sm:flex-row">
          <p className="text-xs text-cream/45">
            {t.rights
              .replace("{year}", num(year, locale))
              .replace("{name}", dict.common.brand)
              .replace("{yearFounded}", num(RESTAURANT.established, locale))}
          </p>
          <div className="flex items-center gap-5 text-xs">
            <Link
              href={`/${locale}/reservations`}
              className="text-cream/40 underline decoration-cream/25 underline-offset-4 transition-colors hover:text-brass"
            >
              {t.boardLink}
            </Link>
            <span className="text-cream/25">
              {RESTAURANT.priceLevel} · {num(RESTAURANT.seats, locale)} {dict.common.seats.replace("{n} ", "")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
