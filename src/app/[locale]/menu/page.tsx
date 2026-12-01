import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { DietLegend, MenuPreview } from "@/components/MenuPreview";
import { IMG, RESTAURANT } from "@/data/restaurant";
import { DEFAULT_LOCALE, LOCALES, getDict, isLocale, num, tpl, type Locale } from "@/i18n/config";
import { getMenu } from "@/lib/queries";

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
    title: dict.meta.menuTitle,
    description: dict.meta.menuDesc,
    alternates: {
      canonical: `/${locale}/menu`,
      languages: { en: "/en/menu", fa: "/fa/menu" },
    },
  };
}

export default async function MenuPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await localeFrom(params);
  const dict = getDict(locale);
  const { menu } = await getMenu();
  const itemCount = menu.reduce((sum, section) => sum + section.items.length, 0);

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0 -z-10">
          <img
            src={IMG.veggiePizza}
            alt={dict.meta.menuTitle}
            className="h-full w-full object-cover opacity-45"
            width={1600}
            height={700}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/80 to-espresso/60" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-20 lg:pt-40">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-cream/60 transition-colors hover:text-brass"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
              <path d="M19 12H6m5.5-6L6 12l5.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {dict.common.backToRestaurant}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-brass">{dict.menuPage.eyebrow}</p>
              <h1 className="mt-5 font-display text-[clamp(2.2rem,6vw,4.2rem)] font-light leading-[1.1] tracking-[-0.025em]">
                {dict.menuPage.title1}
                <br />
                <span className="font-medium italic text-ember">{dict.menuPage.title2}</span>
              </h1>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-cream/72">
                {tpl(dict.menuPage.intro, { sections: num(menu.length, locale), items: num(itemCount, locale) })}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-cream/15 bg-cream/5 p-5">
                <p className="eyebrow text-[0.55rem] text-brass">{dict.menu.legend}</p>
                <div className="mt-4 [&_li]:text-cream/75">
                  <DietLegend locale={locale} tone="dark" />
                </div>
                <p className="mt-5 border-t border-cream/12 pt-4 text-xs leading-relaxed text-cream/50">
                  {dict.menu.kitchenWarning}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-parchment">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="rounded-[1.75rem] border border-clay/20 bg-cream/80 p-5 shadow-[0_44px_90px_-70px_rgba(53,38,29,0.9)] sm:p-8 lg:p-12">
            <MenuPreview menu={menu} locale={locale} stacked searchable showFilters compact />
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[1.5rem] border border-clay/25 bg-sand/60 p-7 sm:flex-row">
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">{dict.menu.bookCta}</p>
              <p className="mt-1 text-sm text-ink/65">
                {dict.menu.bookSub} · <span className="ltr-inline">{RESTAURANT.phone}</span>
              </p>
            </div>
            <Link href={`/${locale}#reserve`} className="btn-primary w-full sm:w-auto">
              {dict.common.reserveTable}
            </Link>
          </div>
        </div>
      </section>

      <Footer locale={locale} />
    </>
  );
}
