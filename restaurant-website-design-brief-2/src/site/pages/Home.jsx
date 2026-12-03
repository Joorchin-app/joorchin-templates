import { getDict, num } from "@/site/i18n/config";
import { getMenu, getReviews } from "@/site/lib/data";
import { Footer } from "@/site/components/Footer";
import { Hero } from "@/site/components/Hero";
import { MenuPreview } from "@/site/components/MenuPreview";
import { Reveal } from "@/site/components/Reveal";
import { ReserveSection } from "@/site/components/ReserveSection";
import { Reviews } from "@/site/components/Reviews";
import { Story } from "@/site/components/Story";
import { Visit } from "@/site/components/Visit";
import { Welcome } from "@/site/components/Welcome";
import { IMG } from "@/site/data/restaurant";
function HomePage({ locale }) {
  const dict = getDict(locale);
  const menu = getMenu(locale);
  const reviews = getReviews();
  return <>
      <Hero locale={locale} />
      <Welcome locale={locale} />

      <section id="menu" className="relative scroll-mt-20 overflow-hidden bg-parchment">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-terracotta">{dict.menu.eyebrow}</p>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,4.6vw,3.2rem)] font-light leading-[1.16] tracking-[-0.02em]">
                  {dict.menu.title[0]}
                  <br />
                  <span className="font-medium italic text-clay">{dict.menu.title[1]}</span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <div className="flex items-start gap-4 rounded-2xl border border-clay/25 bg-cream p-5">
                  <img
    src={IMG.grillPlatter}
    alt={dict.menu.title[1]}
    className="h-24 w-24 shrink-0 rounded-xl object-cover"
    loading="lazy"
    width={400}
    height={400}
  />
                  <div>
                    <p className="text-[0.94rem] leading-relaxed text-ink/75">{dict.menu.note}</p>
                    <p className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-clay">
                      {dict.menu.priceNote} · {num(menu.reduce((sum, s) => sum + s.items.length, 0), locale)}{" "}
                      {locale === "fa" ? "\u063A\u0630\u0627" : "dishes"}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-12 rounded-[1.75rem] border border-clay/20 bg-cream/70 p-5 sm:p-8 lg:p-10">
            <MenuPreview menu={menu} locale={locale} />
          </div>
        </div>
      </section>

      <Story locale={locale} />
      <Reviews reviews={reviews} locale={locale} />
      <Visit locale={locale} />
      <ReserveSection locale={locale} />
      <Footer locale={locale} />
    </>;
}
export {
  HomePage
};
