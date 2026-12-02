import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuPreview } from "@/components/MenuPreview";
import { Reveal } from "@/components/Reveal";
import { ReserveSection } from "@/components/ReserveSection";
import { Reviews } from "@/components/Reviews";
import { Story } from "@/components/Story";
import { Visit } from "@/components/Visit";
import { Welcome } from "@/components/Welcome";
import { IMG } from "@/data/restaurant";
import { imageAlt } from "@/lib/images";
import { getI18n } from "@/i18n/server";
import { getMenu, getReviews } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { locale, t } = await getI18n();
  const [{ menu }, reviews] = await Promise.all([getMenu(locale), getReviews(locale)]);

  return (
    <>
      <Hero />
      <Welcome />

      <section id="menu" className="relative scroll-mt-20 overflow-hidden bg-parchment">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-terracotta">{t("menu.eyebrow")}</p>
                <h2 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.4rem)] font-light leading-[1.07]">
                  {t("menu.titleA")}
                  <br />
                  <span className="font-medium italic text-clay">{t("menu.titleB")}</span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <div className="flex items-start gap-4 rounded-2xl border border-clay/25 bg-cream p-5">
                  <img
                    src={IMG.grillPlatter}
                    alt={imageAlt("grillPlatter")}
                    className="h-24 w-24 shrink-0 rounded-xl object-cover"
                    loading="lazy"
                    width={400}
                    height={400}
                  />
                  <p className="text-[0.93rem] leading-relaxed text-ink/75">{t("menu.note")}</p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-12 rounded-[1.75rem] border border-clay/20 bg-cream/70 p-5 sm:p-8 lg:p-10">
            <MenuPreview menu={menu} />
          </div>
        </div>
      </section>

      <Story />
      <Reviews reviews={reviews} />
      <Visit />
      <ReserveSection />
      <Footer />
    </>
  );
}
