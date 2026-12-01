import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { DietLegend, MenuPreview } from "@/components/MenuPreview";
import { IMG, RESTAURANT } from "@/data/restaurant";
import { imageAlt } from "@/lib/images";
import { getI18n } from "@/i18n/server";
import { getMenu } from "@/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: t("meta.menuTitle"),
    description: t("meta.menuDescription"),
  };
}

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const { locale, t } = await getI18n();
  const { menu } = await getMenu(locale);
  const itemCount = menu.reduce((sum, section) => sum + section.items.length, 0);

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0 -z-10">
          <img
            src={IMG.veggiePizza}
            alt={imageAlt("veggiePizza")}
            className="h-full w-full object-cover opacity-45"
            width={1600}
            height={700}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/80 to-espresso/60" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-20 lg:pt-40">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.72rem] font-bold text-cream/60 transition-colors hover:text-brass"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
              <path d="M19 12H6m5.5-6L6 12l5.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t("nav.back")}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-brass">{t("menu.page.eyebrow")}</p>
              <h1 className="mt-5 font-display text-[clamp(2.3rem,6.5vw,4.4rem)] font-light leading-[1]">
                {t("menu.page.titleA")}
                <br />
                <span className="font-medium italic text-ember">{t("menu.page.titleB")}</span>
              </h1>
              <p className="mt-6 max-w-xl text-[1.01rem] leading-relaxed text-cream/72">
                {t("menu.page.intro", { sections: menu.length, items: itemCount })}
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-cream/15 bg-cream/5 p-5">
                <p className="eyebrow text-[0.55rem] text-brass">{t("menu.dietaryKey")}</p>
                <div className="mt-4">
                  <DietLegend tone="dark" />
                </div>
                <p className="mt-5 border-t border-cream/12 pt-4 text-xs leading-relaxed text-cream/50">
                  {t("menu.chefNote")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-parchment">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="rounded-[1.75rem] border border-clay/20 bg-cream/80 p-5 shadow-[0_44px_90px_-70px_rgba(53,38,29,0.9)] sm:p-8 lg:p-12">
            <MenuPreview menu={menu} stacked searchable showFilters compact />
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-[1.5rem] border border-clay/25 bg-sand/60 p-7 sm:flex-row">
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">{t("menu.page.ctaTitle")}</p>
              <p className="mt-1 text-sm text-ink/65">
                {t("menu.page.ctaBody", { phone: `\u2066${RESTAURANT.phone}\u2069` })}
              </p>
            </div>
            <Link href="/#reserve" className="btn-primary w-full sm:w-auto">
              {t("menu.page.ctaButton")}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
