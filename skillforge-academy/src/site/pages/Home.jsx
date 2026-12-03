import { ArrowRight, Award, PlayCircle, Sparkles, Star } from "lucide-react";
import { cn } from "@/site/utils/cn";
import { goToSection } from "@/site/lib/router";
import { bi, useT } from "@/site/lib/i18n";
import { image } from "@/site/lib/images";
import { Avatar, Button, Chip, Container, Highlight, Stars } from "@/site/components/ui";
import { CatalogSection } from "@/site/components/CatalogSection";
import { PathsSection } from "@/site/components/PathsSection";
import { GuaranteeBand, HowItWorks, StatsStrip, Testimonials, WhyUs } from "@/site/components/HomeSections";
const HERO_STUDENTS = [bi("Elena Martinez", "\u0627\u0644\u0646\u0627 \u0645\u0627\u0631\u062A\u06CC\u0646\u0632"), bi("Tom Richards", "\u062A\u0627\u0645 \u0631\u06CC\u0686\u0627\u0631\u062F\u0632"), bi("Aisha Khan", "\u0639\u0627\u06CC\u0634\u0647 \u062E\u0627\u0646"), bi("Daniel Okafor", "\u062F\u0627\u0646\u06CC\u0627\u0644 \u0627\u0648\u06A9\u0627\u0641\u0648\u0631"), bi("Grace Lin", "\u06AF\u0631\u06CC\u0633 \u0644\u06CC\u0646")];
function HomePage() {
  return <>
      <Hero />
      <StatsStrip />
      <HowItWorks />
      <CatalogSection />
      <PathsSection />
      <WhyUs />
      <Testimonials />
      <GuaranteeBand />
    </>;
}
function Sticker({ className, title, sub, icon, tilt, delay }) {
  return <div
    className={cn("anim-float absolute z-10 flex items-center gap-2.5 rounded-2xl border-2 border-ink-100 bg-white px-3.5 py-2.5 shadow-soft", className)}
    style={{ "--r": tilt, animationDelay: delay }}
  >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream">{icon}</span>
      <span>
        <span className="block whitespace-nowrap text-sm font-extrabold leading-tight text-ink-900">{title}</span>
        <span className="block whitespace-nowrap text-xs font-semibold text-ink-400">{sub}</span>
      </span>
    </div>;
}
function Hero() {
  const { t, l } = useT();
  const titleB = t("home.titleB");
  return <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-sun-200/70 blur-3xl" />
        <div className="absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-200/50 blur-3xl" />
        <div className="dots-bg absolute bottom-0 left-0 h-40 w-72 opacity-50 [mask-image:linear-gradient(to_right,black,transparent)]" />
        <div className="dots-sun absolute right-0 top-24 h-40 w-56 opacity-40 [mask-image:linear-gradient(to_left,black,transparent)]" />
      </div>

      <Container className="relative grid grid-cols-1 gap-14 pb-20 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-14">
        <div className="min-w-0">
          <div className="anim-fade-up">
            <Chip tone="sun" icon={<Sparkles size={14} />}>
              {t("home.chip")}
            </Chip>
          </div>
          <h1 className="anim-fade-up anim-delay-1 mt-6 text-5xl font-extrabold leading-[1.05] text-ink-900 sm:text-6xl xl:text-7xl">
            {t("home.titleA")} <Highlight>{t("home.titleH")}</Highlight>
            {titleB ? ` ${titleB}` : ""}
          </h1>
          <p className="anim-fade-up anim-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-500 md:text-xl">{t("home.subtitle")}</p>
          <div className="anim-fade-up anim-delay-3 mt-8 flex flex-wrap gap-4">
            <Button size="lg" to="/courses">
              {t("home.browse")} <ArrowRight size={20} className="rtl:-scale-x-100" />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => goToSection("paths")}>
              {t("home.seePaths")}
            </Button>
          </div>
          <div className="anim-fade-up anim-delay-4 mt-10 flex flex-wrap items-center gap-5">
            <div className="flex -space-x-3">
              {HERO_STUDENTS.map((s) => <Avatar key={s.en} name={l(s)} size={40} ring />)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Stars rating={4.8} size={16} />
                <span className="font-extrabold text-ink-900">{t("home.stat.vRating")}</span>
              </div>
              <p className="text-sm font-semibold text-ink-500">{t("home.from")}</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="anim-fade-up anim-delay-2 relative">
            <div className="absolute inset-x-6 bottom-0 top-8 -rotate-3 rounded-[3rem] bg-sun-200" aria-hidden="true" />
            <div className="absolute inset-x-6 bottom-6 top-0 rotate-2 rounded-[3rem] bg-brand-100" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[3rem] border-[6px] border-white bg-cream shadow-soft">
              <img src={image("hero")} alt={t("home.heroAlt")} className="aspect-square w-full object-cover" />
            </div>
            <Sticker className="start-0 top-6 sm:-start-6" tilt="-6deg" delay="0s" icon={<Star size={16} className="text-sun-400" fill="currentColor" strokeWidth={0} />} title={t("home.stickerRating")} sub={t("home.stickerReviews")} />
            <Sticker className="end-0 top-[42%] sm:-end-4 xl:-end-6" tilt="4deg" delay="1.3s" icon={<Award size={16} className="text-brand-600" />} title={t("home.stickerCert")} sub={t("home.stickerCertSub")} />
            <Sticker className="bottom-6 start-4 sm:-start-4" tilt="-3deg" delay="2.2s" icon={<PlayCircle size={16} className="text-coral-500" />} title={t("home.stickerFirst")} sub={t("home.stickerFirstSub")} />
          </div>
        </div>
      </Container>
    </section>;
}
export {
  HomePage as default
};
