import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Package,
  PawPrint,
  Search,
  Stethoscope,
} from "lucide-react";
import { ABOUT, BRAND } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { SectionHeading } from "./SectionHeading";
import { toFa } from "./format";

const VALUE_ICONS = { search: Search, stethoscope: Stethoscope, package: Package, heart: Heart };

/**
 * درباره ما — brand story, values, a short timeline, FAQ and the anchored
 * legal sections the footer links to (`#terms`, `#privacy`).
 */
export function AboutPage() {
  return (
    <>
      <section aria-label={ABOUT.title} className="hero-warm-bg relative overflow-hidden pb-12 pt-10 sm:pb-16 sm:pt-14">
        <PawPrint
          aria-hidden
          strokeWidth={1.25}
          className="pet-doodle top-10 start-[7%] size-16 -rotate-12 sm:size-24"
        />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-bold text-orange-ink shadow-soft">
              <PawPrint aria-hidden className="size-3.5 fill-orange text-orange" />
              {ABOUT.hero.eyebrow}
            </span>
            <h1 className="mt-4 text-3xl leading-[1.3] font-black text-ink sm:text-4xl lg:text-[44px]">
              {ABOUT.hero.headline}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-8 text-muted sm:text-base">{ABOUT.hero.body}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={ABOUT.cta.primary.href}
                className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-black text-ink shadow-glow transition-transform hover:-translate-y-0.5"
              >
                {ABOUT.cta.primary.label}
                <ArrowLeft aria-hidden className="size-4" />
              </Link>
              <Link
                to={ABOUT.cta.secondary.href}
                className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-white px-6 py-3 text-sm font-bold text-ink transition-colors hover:border-orange hover:text-orange-ink"
              >
                {ABOUT.cta.secondary.label}
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-cream-200 shadow-card">
              <PetImage
                src={ABOUT.hero.image}
                alt={ABOUT.hero.imageAlt}
                eager
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 start-5 rounded-2xl border border-cream-300 bg-white px-4 py-2.5 shadow-soft">
              <span className="block text-xs font-bold text-muted">فروشگاه تخصصی</span>
              <span className="block text-sm font-black text-ink">{BRAND.name}</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="پتی‌پا در یک نگاه" className="py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {ABOUT.stats.map((stat) => (
            <div
              key={stat.id}
              className="rounded-3xl border border-cream-300 bg-cream-50 p-5 text-center shadow-soft"
            >
              <span className="block text-2xl font-black text-sage">{stat.value}</span>
              <span className="mt-1 block text-xs leading-6 text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="ارزش‌های ما" className="pb-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="چرا پتی‌پا؟"
            subtitle="چهار تصمیمی که همه‌چیز را در فروشگاه ما تعیین می‌کند."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {ABOUT.values.map((value) => {
              const Icon = VALUE_ICONS[value.icon] || Heart;
              return (
                <article
                  key={value.id}
                  className="flex gap-4 rounded-3xl border border-cream-300 bg-white p-5 shadow-soft"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-orange-light text-orange-ink">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-black text-ink">{value.title}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-muted">{value.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-label="مسیر ما" className="pb-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] bg-sage p-6 text-white sm:p-10">
            <SectionHeading title="مسیر ما" subtitle="سه ایستگاه کوتاه در ساختن پتی‌پا." tone="light" />
            <ol className="mt-8 grid gap-5 sm:grid-cols-3">
              {ABOUT.story.map((step, index) => (
                <li key={step.id} className="rounded-3xl bg-white/10 p-5">
                  <span className="grid size-9 place-items-center rounded-full bg-white text-sm font-black text-sage-dark">
                    {toFa(index + 1)}
                  </span>
                  <h3 className="mt-3 text-base font-black">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-white/90">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-faq" className="pb-12 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 id="about-faq" className="text-2xl font-black text-ink sm:text-[28px]">
            پرسش‌های پرتکرار
          </h2>
          <div className="mt-5 grid gap-3">
            {ABOUT.faq.map((row) => (
              <details
                key={row.question}
                className="group rounded-2xl border border-cream-300 bg-cream-50 p-4 open:shadow-soft"
              >
                <summary className="cursor-pointer list-none text-sm font-black text-ink marker:hidden">
                  <span className="flex items-center justify-between gap-3">
                    {row.question}
                    <span
                      aria-hidden
                      className="grid size-6 shrink-0 place-items-center rounded-full bg-orange-light text-orange-ink transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{row.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="قوانین و حریم خصوصی" className="pb-14">
        <div className="mx-auto grid max-w-5xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <article id="terms" className="scroll-mt-28 rounded-3xl border border-cream-300 bg-white p-6">
            <h2 className="text-lg font-black text-ink">{ABOUT.legal.termsTitle}</h2>
            <ul className="mt-3 grid gap-2.5">
              {ABOUT.legal.terms.map((row) => (
                <li key={row} className="flex items-start gap-2 text-sm leading-7 text-muted">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" />
                  {row}
                </li>
              ))}
            </ul>
          </article>

          <article id="privacy" className="scroll-mt-28 rounded-3xl border border-cream-300 bg-white p-6">
            <h2 className="text-lg font-black text-ink">{ABOUT.legal.privacyTitle}</h2>
            <ul className="mt-3 grid gap-2.5">
              {ABOUT.legal.privacy.map((row) => (
                <li key={row} className="flex items-start gap-2 text-sm leading-7 text-muted">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sage" />
                  {row}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
