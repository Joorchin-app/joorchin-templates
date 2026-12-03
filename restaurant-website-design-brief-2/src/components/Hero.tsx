import { Link } from "@/lib/router";

import { IMG, RESTAURANT } from "@/data/restaurant";
import { getDict, num, type Locale } from "@/i18n/config";

export function Hero({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.hero;

  return (
    <section className="grain relative isolate overflow-hidden bg-espresso text-cream">
      <div className="absolute inset-0 -z-10">
        <img
          src={IMG.hero}
          alt={dict.meta.ogAlt}
          className="h-full w-full animate-kenburns object-cover"
          width={1600}
          height={1000}
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/25 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/70" />
        <div
          className="absolute inset-x-0 bottom-0 h-64 animate-flicker bg-[radial-gradient(60%_100%_at_50%_100%,rgba(216,112,63,0.35),transparent_70%)]"
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-14 pt-32 sm:px-6 lg:justify-center lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-brass animate-rise">
            <span className="inline-flex items-center gap-2">
              <span className="relative grid h-2 w-2 place-items-center">
                <span className="absolute h-2 w-2 animate-pulse-ring rounded-full bg-ember" />
                <span className="h-2 w-2 rounded-full bg-ember" />
              </span>
              {t.eyebrow}
            </span>
            <span className="hidden h-3 w-px bg-cream/30 sm:block" />
            <span className="hidden sm:inline">
              {t.established.replace("{year}", locale === "fa" ? num(RESTAURANT.established, "fa") : String(RESTAURANT.established))}
            </span>
          </p>

          <h1
            className="mt-6 font-display text-[clamp(2.5rem,7.5vw,5.6rem)] font-light leading-[1.05] tracking-[-0.03em] animate-rise"
            style={{ animationDelay: "120ms" }}
          >
            {t.title1}
            <br />
            {t.title2} <em className="font-medium italic text-ember">{t.titleAccent}</em>.
          </h1>

          <p
            className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-cream/78 animate-rise sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {t.intro}
          </p>

          <div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center animate-rise"
            style={{ animationDelay: "360ms" }}
          >
            <Link href={`/${locale}#reserve`} className="btn-primary w-full !px-8 !py-4 text-base sm:w-auto">
              {dict.common.reserveTable}
              <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
                <path d="M5 12h13m-5.5-6L19 12l-6.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href={`/${locale}#menu`}
              className="btn-ghost w-full !border-cream/35 !px-7 !py-4 !text-base !text-cream hover:!bg-cream/10 sm:w-auto"
            >
              {dict.common.viewMenu}
            </Link>
          </div>

          <dl
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-cream/15 pt-6 animate-rise sm:gap-8"
            style={{ animationDelay: "480ms" }}
          >
            {t.facts.map((fact) => (
              <div key={fact.k}>
                <dt className="eyebrow text-[0.58rem] text-brass">{fact.k}</dt>
                <dd className="mt-1.5 font-display text-base font-medium text-cream sm:text-lg">{fact.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="relative border-t border-cream/12 bg-espresso/80 py-3 backdrop-blur-sm">
        <div className="flex overflow-hidden" dir="ltr">
          <div className="flex min-w-max animate-marquee items-center gap-8 pe-8">
            {[...t.ticker, ...t.ticker].map((label, i) => (
              <span key={i} className="flex items-center gap-8 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-cream/60" dir="auto">
                {label}
                <span className="text-ember">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
