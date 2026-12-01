import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { IMG, RESTAURANT } from "@/data/restaurant";
import { formatClock, formatDate } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { listReservations, type Reservation } from "@/lib/queries";
import { todayISO } from "@/lib/hours";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: t("meta.boardTitle"),
    description: t("meta.boardDescription"),
    robots: { index: false, follow: false },
  };
}

export const dynamic = "force-dynamic";

const STATUS_TONE: Record<string, string> = {
  confirmed: "border-olive/45 bg-olive/12 text-olive",
  pending: "border-brass/50 bg-brass/15 text-[#8a6d1f]",
  seated: "border-terracotta/45 bg-terracotta/12 text-terracotta",
  completed: "border-clay/35 bg-clay/10 text-clay",
  cancelled: "border-[#b3261e]/40 bg-[#b3261e]/10 text-[#8a1c14]",
};

const STATUS_FA: Record<string, string> = {
  confirmed: "تأیید‌شده",
  pending: "در انتظار",
  seated: "روی میز",
  completed: "انجام‌شده",
  cancelled: "لغو‌شده",
};

export default async function ReservationsPage() {
  const { locale, t, list } = await getI18n();
  const headers = list("board.headers");

  let rows: Reservation[] = [];
  let dbError = false;

  try {
    rows = await listReservations(80);
  } catch {
    dbError = true;
  }

  const today = todayISO();
  const upcoming = rows.filter((r) => r.date >= today);
  const seatsToday = rows.filter((r) => r.date === today).reduce((sum, r) => sum + r.partySize, 0);
  const covers = upcoming.reduce((sum, r) => sum + r.partySize, 0);
  const statusLabel = (status: string) => (locale === "fa" ? STATUS_FA[status] ?? status : status);

  const grouped = new Map<string, Reservation[]>();
  for (const row of upcoming) {
    const bucket = grouped.get(row.date) ?? [];
    bucket.push(row);
    grouped.set(row.date, bucket);
  }
  const dates = [...grouped.keys()].sort();

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0 -z-10">
          <img src={IMG.diningRoomWide} alt="" aria-hidden="true" className="h-full w-full object-cover opacity-30" width={1400} height={900} />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/85 to-espresso/70" />
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-14 pt-32 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.72rem] font-bold text-cream/60 transition-colors hover:text-brass"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
              <path d="M19 12H6m5.5-6L6 12l5.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t("board.backHome")}
          </Link>

          <p className="eyebrow mt-8 text-brass">{t("board.eyebrow")}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,5.5vw,3.4rem)] font-light leading-[1.04]">{t("board.title")}</h1>

          <dl className="mt-9 grid gap-4 sm:grid-cols-3">
            {[
              { k: t("board.coversTonight"), v: String(seatsToday) },
              { k: t("board.upcoming"), v: String(upcoming.length) },
              { k: t("board.coversAhead"), v: String(covers) },
            ].map((stat) => (
              <div key={stat.k} className="rounded-2xl border border-cream/12 bg-cream/5 p-5">
                <dt className="eyebrow text-[0.53rem] text-brass">{stat.k}</dt>
                <dd className="mt-2 font-display text-4xl font-medium text-cream">{stat.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-parchment">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          {dbError && (
            <p className="rounded-2xl border border-[#b3261e]/35 bg-[#fdecea] px-5 py-4 text-sm font-semibold text-[#8a1c14]">
              {t("board.dbError")}
            </p>
          )}

          {!dbError && dates.length === 0 && (
            <div className="rounded-[1.75rem] border border-dashed border-clay/40 bg-cream/70 p-14 text-center">
              <p className="font-display text-2xl font-light tracking-tight">{t("board.emptyTitle")}</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/65">{t("board.emptyBody")}</p>
              <Link href="/#reserve" className="btn-primary mt-7">
                {t("board.emptyCta")}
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
                    {formatDate(date, locale)}
                    {date === today && (
                      <span className="ms-3 rounded-full bg-terracotta px-3 py-1 align-middle font-sans text-[0.6rem] font-bold text-cream">
                        {t("visit.today")}
                      </span>
                    )}
                  </h2>
                  <p className="text-sm text-ink/60">
                    {dayRows.length} {dayRows.length === 1 ? t("board.table") : t("board.tables")} · {daySeats}{" "}
                    {t("board.covers")}
                  </p>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-clay/20 bg-cream">
                  <table className="w-full min-w-[46rem] border-collapse text-sm">
                    <thead>
                      <tr className="bg-parchment text-start">
                        {headers.map((h) => (
                          <th key={h} scope="col" className="eyebrow px-4 py-3 text-start text-[0.52rem] text-clay">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {dayRows.map((row) => (
                        <tr key={row.id} className="border-t border-clay/12 transition-colors hover:bg-parchment/50">
                          <td className="whitespace-nowrap px-4 py-3 font-display text-base font-semibold text-terracotta">
                            {formatClock(row.time, locale)}
                          </td>
                          <td className="px-4 py-3">
                            <span className="block font-semibold">{row.name}</span>
                            <span className="mt-0.5 inline-block rounded-full border border-clay/30 px-1.5 py-0.5 text-[0.5rem] font-bold uppercase tracking-wider text-clay">
                              {row.locale === "fa" ? "فارسی" : "EN"}
                            </span>
                          </td>
                          <td className="px-4 py-3">{row.partySize}</td>
                          <td className="px-4 py-3 text-ink/70">
                            <a href={`tel:${row.phone.replace(/\D/g, "")}`} dir="ltr" className="block hover:text-terracotta">
                              {row.phone}
                            </a>
                            <a href={`mailto:${row.email}`} dir="ltr" className="block truncate hover:text-terracotta">
                              {row.email}
                            </a>
                          </td>
                          <td className="max-w-[16rem] px-4 py-3 text-ink/65">
                            {row.occasion && row.occasion !== list("occasions")[0] ? (
                              <span className="block font-semibold text-ink/80">{row.occasion}</span>
                            ) : null}
                            {row.notes ? <span className="block">{row.notes}</span> : <span className="italic">—</span>}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-clay" dir="ltr">
                            {row.code}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.58rem] font-bold ${
                                STATUS_TONE[row.status] ?? "border-clay/30 text-clay"
                              }`}
                            >
                              {statusLabel(row.status)}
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
            {t("brand.name")} · <span dir="ltr">{RESTAURANT.address.full}</span> ·{" "}
            <span dir="ltr">{RESTAURANT.phone}</span>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
