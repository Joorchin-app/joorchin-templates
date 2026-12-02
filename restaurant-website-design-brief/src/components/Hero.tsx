"use client";

import Link from "next/link";

import { IMG } from "@/data/restaurant";
import { imageAlt } from "@/lib/images";
import { useI18n } from "@/i18n/I18nProvider";

export function Hero() {
  const { t, list, items, locale } = useI18n();
  const ticker = list("hero.ticker");
  const facts = items<{ label: string; value: string }>("hero.facts");

  return (
    <section className="grain relative isolate overflow-hidden bg-espresso text-cream">
      <div className="absolute inset-0 -z-10">
        <img
          src={IMG.hero}
          alt={imageAlt("hero")}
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
              {t("hero.eyebrow")}
            </span>
            <span className="hidden h-3 w-px bg-cream/30 sm:block" />
            <span className="hidden sm:inline">{t("brand.since")}</span>
          </p>

          <h1
            className="mt-6 font-display text-[clamp(2.7rem,8.5vw,6rem)] font-light leading-[0.95] animate-rise"
            style={{ animationDelay: "120ms" }}
          >
            {t("hero.titleTop")}
            <br />
            {t("hero.titleMid")}{" "}
            <em className="font-medium italic text-ember">{t("hero.titleEmphasis")}</em>
            {locale === "en" ? "." : ""}
          </h1>

          <p
            className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-cream/78 animate-rise sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {t("hero.intro")}
          </p>

          <div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center animate-rise"
            style={{ animationDelay: "360ms" }}
          >
            <Link href="/#reserve" className="btn-primary w-full !px-8 !py-4 text-base sm:w-auto">
              {t("hero.reserveCta")}
              <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
                <path d="M5 12h13m-5.5-6L19 12l-6.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="/#menu"
              className="btn-ghost w-full !border-cream/35 !px-7 !py-4 !text-base !text-cream hover:!bg-cream/10 sm:w-auto"
            >
              {t("hero.menuCta")}
            </Link>
          </div>

          <dl
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-cream/15 pt-6 animate-rise sm:gap-8"
            style={{ animationDelay: "480ms" }}
          >
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="eyebrow text-[0.56rem] text-brass">{fact.label}</dt>
                <dd className="mt-1.5 font-display text-base font-medium text-cream sm:text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="relative border-t border-cream/12 bg-espresso/80 py-3 backdrop-blur-sm">
        <div className="flex overflow-hidden">
          <div className="flex min-w-max animate-marquee items-center gap-8 pe-8">
            {[...ticker, ...ticker].map((label, i) => (
              <span key={i} className="flex items-center gap-8 text-[0.68rem] font-bold text-cream/60">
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
