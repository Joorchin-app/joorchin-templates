import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { IMG, RESTAURANT } from "@/data/restaurant";
import { DEFAULT_LOCALE, LOCALES, getDict, isLocale, num, type Locale } from "@/i18n/config";
import { formatClock, prettyDate, todayISO } from "@/lib/hours";
import { listReservations, type Reservation } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

async function localeFrom(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await localeFrom(params);
  const dict = getDict(locale);
  return {
    title: dict.meta.boardTitle,
    description: dict.meta.boardDesc,
    robots: { index: false, follow: false },
  };
}

const STATUS_TONE: Record<string, string> = {
  confirmed: "border-olive/45 bg-olive/12 text-olive",
  pending: "border-brass/50 bg-brass/15 text-[#8a6d1f]",
  seated: "border-terracotta/45 bg-terracotta/12 text-terracotta",
  completed: "border-clay/35 bg-clay/10 text-clay",
  cancelled: "border-[#b3261e]/40 bg-[#b3261e]/10 text-[#8a1c14]",
};

export default async function ReservationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await localeFrom(params);
  const dict = getDict(locale);
  const t = dict.board;

  let rows: Reservation[] = [];
  let dbError: string | null = null;

  try {
    rows = await listReservations(80);
  } catch {
    dbError = t.dbError;
  }

  const today = todayISO();
  const upcoming = rows.filter((r) => r.date >= today);
  const seatsToday = rows.filter((r) => r.date === today).reduce((sum, r) => sum + r.partySize, 0);
  const covers = upcoming.reduce((sum, r) => sum + r.partySize, 0);

  const grouped = new Map<string, Reservation[]>();
  for (const row of upcoming) {
    const list = grouped.get(row.date) ?? [];
    list.push(row);
    grouped.set(row.date, list);
  }
  const dates = [...grouped.keys()].sort();
  const serviceName = (id: string) => dict.reserve.services.find((s) => s.id === id)?.name ?? id;

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0 -z-10">
          <img src={IMG.diningRoomWide} alt="" aria-hidden="true" className="h-full w-full object-cover opacity-30" width={1400} height={900} />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/85 to-espresso/70" />
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-14 pt-32 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-cream/60 transition-colors hover:text-brass"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
              <path d="M19 12H6m5.5-6L6 12l5.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {dict.common.backToRestaurant}
          </Link>

          <p className="eyebrow mt-8 text-brass">{t.eyebrow}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,5.5vw,3.4rem)] font-light leading-[1.1] tracking-[-0.025em]">{t.title}</h1>

          <dl className="mt-9 grid gap-4 sm:grid-cols-3">
            {[
              { k: t.coversTonight, v: String(seatsToday) },
              { k: t.upcoming, v: String(upcoming.length) },
              { k: t.coversAhead, v: String(covers) },
            ].map((stat) => (
              <div key={stat.k} className="rounded-2xl border border-cream/12 bg-cream/5 p-5">
                <dt className="eyebrow text-[0.53rem] text-brass">{stat.k}</dt>
                <dd className="mt-2 font-display text-4xl font-medium text-cream">{num(Number(stat.v), locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-parchment">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          {dbError && (
            <p className="rounded-2xl border border-[#b3261e]/35 bg-[#fdecea] px-5 py-4 text-sm font-semibold text-[#8a1c14]">{dbError}</p>
          )}

          {!dbError && dates.length === 0 && (
            <div className="rounded-[1.75rem] border border-dashed border-clay/40 bg-cream/70 p-14 text-center">
              <p className="font-display text-2xl font-light tracking-tight">{t.emptyTitle}</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/65">{t.emptyBody}</p>
              <Link href={`/${locale}#reserve`} className="btn-primary mt-7">
                {t.emptyCta}
              </Link>
            </div>
          )}

          {dates.map((date) => {
            const dayRows = grouped.get(date) ?? [];
            const daySeats = dayRows.reduce((sum, r) => sum + r.partySize, 0);
            return (
              <div key={date} className="mb-10">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-clay/25 pb-3">
                  <h2 className="font-display text-2xl font-semibold tracking-tight">
                    {prettyDate(date, locale)}
                    {date === today && (
                      <span className="ms-3 rounded-full bg-terracotta px-3 py-1 align-middle font-sans text-[0.6rem] font-bold uppercase tracking-[0.14em] text-cream">
                        {dict.common.today}
                      </span>
                    )}
                  </h2>
                  <p className="text-sm text-ink/60">
                    {t.tables.replace("{n}", num(dayRows.length, locale))} · {t.covers.replace("{n}", num(daySeats, locale))}
                  </p>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-clay/20 bg-cream">
                  <table className="w-full min-w-[48rem] border-collapse text-sm">
                    <thead>
                      <tr className="bg-parchment text-start">
                        {[t.time, t.name, t.party, dict.common.contact, t.occasionNotes, t.code, t.status].map((h) => (
                          <th key={h} scope="col" className="eyebrow px-4 py-3 text-start text-[0.53rem] text-clay">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {dayRows.map((row) => (
                        <tr key={row.id} className="border-t border-clay/12 transition-colors hover:bg-parchment/50">
                          <td className="px-4 py-3 font-display text-base font-semibold tabular-nums text-terracotta">
                            {formatClock(row.time, locale)}
                          </td>
                          <td className="px-4 py-3">
                            <span className="block font-semibold">{row.name}</span>
                            <span className="block text-xs text-clay">{serviceName(row.service)}</span>
                          </td>
                          <td className="px-4 py-3 tabular-nums">{num(row.partySize, locale)}</td>
                          <td className="px-4 py-3 text-ink/70">
                            <a href={`tel:${row.phone.replace(/\D/g, "")}`} className="block hover:text-terracotta">
                              <span className="ltr-inline">{row.phone}</span>
                            </a>
                            <a href={`mailto:${row.email}`} className="block truncate hover:text-terracotta">
                              <span className="ltr-inline">{row.email}</span>
                            </a>
                          </td>
                          <td className="max-w-[16rem] px-4 py-3 text-ink/65">
                            {row.occasion && row.occasion !== dict.reserve.occasions[0] ? (
                              <span className="block font-semibold text-ink/80">{row.occasion}</span>
                            ) : null}
                            {row.notes ? <span className="block">{row.notes}</span> : <span className="italic">—</span>}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-clay">
                            <span className="ltr-inline">{row.code}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`rounded-full border px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] ${
                                STATUS_TONE[row.status] ?? "border-clay/30 text-clay"
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}

          <p className="mt-6 text-center text-xs text-ink/50">
            {dict.common.brand} · <span className="ltr-inline">{RESTAURANT.address.full}</span> ·{" "}
            <span className="ltr-inline">{RESTAURANT.phone}</span>
          </p>
        </div>
      </section>

      <Footer locale={locale} />
    </>
  );
}
