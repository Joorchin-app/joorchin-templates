import { Link } from "react-router-dom";
import { Sparkles, ShieldCheck, Leaf, Languages } from "lucide-react";
import { image } from "@/lib/images";
import SalonLayout from "@/sections/salon/Layout.jsx";
import { useSalonI18n } from "@/sections/salon/i18n.jsx";
import { Arrow, CtaBand, SectionHeading, ServiceCard, Testimonials, useServices } from "@/sections/salon/blocks.jsx";

const WHY_ICONS = { expert: Sparkles, clean: ShieldCheck, products: Leaf, bilingual: Languages };
const FEATURED = ["haircut", "facial", "manicure", "makeup", "massage", "brows"];

function Hero() {
  const { t } = useSalonI18n();
  return (
    <section className="salon-blush-bg relative -mt-20 overflow-hidden pt-20">
      <div className="container-max grid items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-white/70 px-4 py-1.5 text-xs font-semibold text-gold-700">
            <Sparkles size={14} /> {t("hero.badge")}
          </span>
          <p className="salon-eyebrow mt-6">{t("hero.eyebrow")}</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.1] text-brand-950 sm:text-6xl">{t("hero.title")}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t("hero.subtitle")}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-on-brand shadow-md transition hover:bg-brand-700"
            >
              {t("hero.ctaBook")} <Arrow />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-brand-300 bg-white/70 px-7 py-3.5 font-semibold text-brand-800 transition hover:border-brand-600"
            >
              {t("hero.ctaServices")}
            </Link>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n}>
                <dt className="font-heading text-3xl font-semibold text-brand-700">{t(`hero.stat${n}Value`)}</dt>
                <dd className="mt-1 text-xs text-muted">{t(`hero.stat${n}Label`)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-brand-200 to-gold-100 opacity-70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] rounded-ss-[8rem] shadow-md">
            <img src={image("hero")} alt={t("brand.name")} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 start-6 hidden rounded-2xl bg-white/95 p-4 shadow-md backdrop-blur sm:flex sm:items-center sm:gap-3">
            <img src={image("srv-facial")} alt="" className="h-14 w-14 rounded-xl object-cover" />
            <div>
              <p className="text-sm font-semibold text-brand-950">{t("services.items.facial.name")}</p>
              <p className="text-xs text-gold-700">{t("services.items.facial.price")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Intro() {
  const { t } = useSalonI18n();
  return (
    <section className="section-padding">
      <div className="container-max grid items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <img src={image("about")} alt="" className="aspect-[3/4] w-full rounded-[var(--radius-xl)] object-cover shadow-md" />
          <img src={image("gallery-1")} alt="" className="mt-12 aspect-[3/4] w-full rounded-[var(--radius-xl)] object-cover shadow-md" />
        </div>
        <div>
          <SectionHeading eyebrow={t("brand.tagline")} title={t("intro.title")} center={false} />
          <p className="mt-6 text-lg leading-relaxed text-muted">{t("intro.text")}</p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900">
            {t("common.readMore")} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedServices() {
  const { t } = useSalonI18n();
  const services = useServices().filter((s) => FEATURED.includes(s.id));
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <SectionHeading eyebrow={t("hero.eyebrow")} title={t("services.title")} subtitle={t("services.subtitle")} />
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-brand-300 px-7 py-3 font-semibold text-brand-800 transition hover:bg-brand-50"
          >
            {t("services.all")} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const { t } = useSalonI18n();
  const items = t("why.items");
  return (
    <section className="section-padding">
      <div className="container-max">
        <SectionHeading title={t("why.title")} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(items).map(([key, item]) => {
            const Icon = WHY_ICONS[key] || Sparkles;
            return (
              <div key={key} className="rounded-[var(--radius-xl)] border border-brand-100 bg-white p-7 text-center shadow-sm">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-100 to-gold-100 text-brand-700">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-brand-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SalonLayout>
      <Hero />
      <Intro />
      <FeaturedServices />
      <Why />
      <Testimonials />
      <div className="pt-24">
        <CtaBand />
      </div>
    </SalonLayout>
  );
}
