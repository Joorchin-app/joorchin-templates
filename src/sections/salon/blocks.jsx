import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Clock, Quote, Star } from "lucide-react";
import { image } from "@/lib/images";
import { useSalonI18n } from "./i18n.jsx";

export function Arrow({ size = 16 }) {
  const { isRtl } = useSalonI18n();
  return isRtl ? <ArrowLeft size={size} /> : <ArrowRight size={size} />;
}

export function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="salon-eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-semibold text-brand-950 sm:text-4xl">{title}</h2>
      <div className={`salon-divider mt-5 ${center ? "mx-auto" : ""}`} />
      {subtitle && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

export function PageHero({ title, subtitle, imageKey = "hero", eyebrow }) {
  return (
    <section className="relative overflow-hidden">
      <img src={image(imageKey)} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/70 via-brand-900/55 to-brand-950/75" />
      <div className="container-max relative px-4 py-24 text-center text-white sm:px-6 sm:py-32 lg:px-8">
        {eyebrow && <p className="salon-eyebrow !text-gold-300">{eyebrow}</p>}
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">{subtitle}</p>}
      </div>
    </section>
  );
}

export function useServices() {
  const { t } = useSalonI18n();
  const items = t("services.items");
  return Object.entries(items).map(([id, s]) => ({ id, ...s }));
}

export function ServiceCard({ service }) {
  const { t } = useSalonI18n();
  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-brand-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image(service.image)}
          alt={service.name}
          loading="lazy"
          className="salon-card-img h-full w-full object-cover"
        />
        <span className="absolute start-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800 backdrop-blur">
          {t(`services.categories.${service.category}`)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-brand-950">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.desc}</p>
        <div className="mt-5 flex items-center justify-between border-t border-brand-100 pt-4 text-sm">
          <span className="flex items-center gap-1.5 text-neutral-600">
            <Clock size={15} /> {service.duration}
          </span>
          <span className="font-semibold text-gold-700">{service.price}</span>
        </div>
        <Link
          to={`/booking?service=${service.id}`}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-brand-200 py-2.5 text-sm font-semibold text-brand-700 transition hover:border-brand-600 hover:bg-brand-600 hover:text-on-brand"
        >
          {t("common.book")} <Arrow size={15} />
        </Link>
      </div>
    </article>
  );
}

export function Testimonials() {
  const { t } = useSalonI18n();
  const items = Object.values(t("testimonials.items"));
  return (
    <section className="section-padding bg-brand-50/60">
      <div className="container-max">
        <SectionHeading eyebrow="★★★★★" title={t("testimonials.title")} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <figure key={item.name} className="relative rounded-[var(--radius-xl)] bg-white p-8 shadow-sm">
              <Quote className="text-brand-200" size={36} />
              <div className="mt-3 flex gap-0.5 text-gold-500">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 leading-relaxed text-neutral-700">“{item.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand-300 to-gold-300 font-heading text-lg text-white">
                  {item.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-brand-950">{item.name}</span>
                  <span className="block text-xs text-muted">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  const { t } = useSalonI18n();
  return (
    <section className="px-4 sm:px-6 lg:px-8">
      <div className="container-max relative overflow-hidden rounded-[var(--radius-2xl)] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-8 py-16 text-center text-on-brand shadow-md sm:px-16">
        <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-gold-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -start-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <p className="salon-eyebrow !text-gold-100">{t("hero.badge")}</p>
        <h2 className="relative mt-4 text-3xl font-semibold sm:text-4xl">{t("booking.title")}</h2>
        <p className="relative mx-auto mt-4 max-w-xl text-white/85">{t("booking.subtitle")}</p>
        <Link
          to="/booking"
          className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-800 shadow-md transition hover:bg-gold-100"
        >
          {t("hero.ctaBook")} <Arrow />
        </Link>
      </div>
    </section>
  );
}
