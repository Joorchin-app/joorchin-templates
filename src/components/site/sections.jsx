import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Clock, Download, MapPin } from "lucide-react";
import { image } from "@/lib/images";
import { Reveal } from "./Reveal";
import { ActionButton, Headline, NumberedLabel, Pill, SectionHeading, SocialIcon, delay } from "./ui";
import { quoteMarks, useSite } from "./locale";
import { useGoToSection } from "./nav";
import { useResumeDownload } from "@/lib/resume";
import { ContactForm } from "./ContactForm";
import { cn } from "@/lib/utils";

const socialIconFor = (href) =>
  href.includes("instagram") ? "instagram" : href.includes("linkedin") ? "linkedin" : href.includes("dribbble") ? "dribbble" : "github";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export function Hero() {
  const { c } = useSite();
  const goToSection = useGoToSection();
  const [, download] = useResumeDownload();
  const featured = c.projects[0];
  // Prefer the supporting shot so the hero doesn't repeat the first card in the work grid.
  const visualKey = featured?.detailKey || featured?.coverKey;
  const visualAlt = featured?.detailKey ? featured.detailAlt : featured?.coverAlt;

  return (
    <section aria-labelledby="hero-title" className="pt-28 sm:pt-32">
      <div className="site-container grid items-end gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow fade-in flex flex-wrap items-center gap-x-3 gap-y-1 text-stone">
            <span className="sm:hidden">{c.meta.roleShort}</span>
            <span className="hidden sm:inline">{c.meta.role}</span>
            <span aria-hidden="true" className="h-px w-8 bg-ink/30" />
            <span className="sm:hidden">{c.meta.locationShort}</span>
            <span className="hidden sm:inline">{c.meta.location}</span>
          </p>

          <h1 id="hero-title" className="site-hero-title mt-7 font-display text-ink">
            <Headline lines={c.hero.headline} />
          </h1>

          <p className="fade-in mt-10 max-w-xl text-lg leading-relaxed text-ink-soft text-pretty sm:text-xl sm:leading-relaxed" style={delay(750)}>
            {c.hero.intro}
          </p>

          <div className="fade-in mt-9 flex flex-wrap items-center gap-x-4 gap-y-3" style={delay(900)}>
            <ActionButton size="lg" onClick={() => goToSection("work")} icon={<ArrowDown />} iconPosition="right" className="w-full sm:w-auto">
              {c.hero.viewWork}
            </ActionButton>
            <ActionButton size="lg" variant="secondary" onClick={download} icon={<Download />} iconPosition="left" className="w-full sm:w-auto">
              {c.hero.downloadResume}
            </ActionButton>
          </div>

          <p className="fade-in mt-7 flex items-center gap-2.5 text-sm text-ink-soft" style={delay(1050)}>
            <span aria-hidden="true" className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-moss-light" />
            <span>
              <span className="font-medium text-ink">{c.hero.available}</span> {c.meta.availability}
            </span>
          </p>
        </div>

        {featured ? (
          <div className="fade-in lg:col-span-5" style={delay(450)}>
            <Link to={`/work/${featured.slug}`} className="group block rounded-sm" aria-label={`${featured.title}, ${featured.category}. ${c.hero.openCaseStudy}`}>
              <div className="relative overflow-hidden rounded-sm" style={{ backgroundColor: featured.tint }}>
                <img
                  src={image(visualKey, { width: 1200, format: "webp" })}
                  alt={visualAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] sm:aspect-[16/10] lg:aspect-square"
                />
                <span className="eyebrow absolute start-4 top-4 rounded-full bg-paper px-3 py-1.5 text-ink">{c.nav.latestProject}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 end-4 flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink transition-colors duration-300 group-hover:bg-clay group-hover:text-paper"
                >
                  <ArrowUpRight className="rtl:-scale-x-100" />
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <span className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink rtl:tracking-normal">{featured.title}</span>
                <span className="shrink-0 text-sm tabular-nums text-stone">{featured.year}</span>
              </div>
              <p className="mt-1 text-base leading-relaxed text-ink-soft">{featured.summary}</p>
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Selected work                                                       */
/* ------------------------------------------------------------------ */
function coverAspect(project) {
  if (project.orientation === "portrait") return "aspect-[4/5]";
  if (project.span === 5) return "aspect-[4/3] lg:aspect-[4/5]";
  return "aspect-[4/3]";
}

function ProjectCard({ project, index }) {
  const { c } = useSite();
  const number = c.meta.locale === "fa" ? ["۰۱", "۰۲", "۰۳", "۰۴", "۰۵", "۰۶"][index] ?? `۰${index + 1}` : String(index + 1).padStart(2, "0");
  return (
    <Reveal tag="li" delay={(index % 2) * 120} className={cn("md:col-span-2", project.span === 7 ? "lg:col-span-7" : "lg:col-span-5", project.offset && "lg:mt-24")}>
      <Link to={`/work/${project.slug}`} className="group block rounded-sm" aria-label={`${project.title} — ${project.category}, ${project.year}. ${c.work.openCaseStudy}`}>
        <div className="relative overflow-hidden rounded-sm" style={{ backgroundColor: project.tint }}>
          <img
            src={image(project.coverKey, { width: 1200, format: "webp" })}
            alt={project.coverAlt}
            loading="lazy"
            decoding="async"
            className={cn("w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]", coverAspect(project))}
            style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
          />
          <span
            aria-hidden="true"
            className="absolute end-4 top-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            <ArrowUpRight className="rtl:-scale-x-100" />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3 text-stone">
              <span className="tabular-nums">{number}</span>
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-ink/25" />
              <span className="text-balance">{project.category}</span>
            </p>
            <h3 className="mt-2.5 font-display text-[1.75rem] leading-[1.1] tracking-[-0.015em] text-ink rtl:tracking-normal">{project.title}</h3>
            <p className="mt-2 max-w-md text-base leading-relaxed text-ink-soft">{project.summary}</p>
          </div>
          <span className="shrink-0 pt-0.5 text-sm tabular-nums text-stone">{project.year}</span>
        </div>
      </Link>
    </Reveal>
  );
}

export function SelectedWork() {
  const { c } = useSite();
  const [, download] = useResumeDownload();
  return (
    <section id="work" aria-labelledby="work-title" className="pb-24 pt-24 lg:pb-36 lg:pt-36">
      <div className="site-container">
        <SectionHeading
          index={c.work.index}
          eyebrow={c.work.eyebrow}
          titleId="work-title"
          title={c.work.title}
          accent={c.work.titleAccent}
          description={c.work.description}
        />
        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-20 lg:mt-20 lg:grid-cols-12">
          {c.projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </ul>
        <Reveal className="mt-16 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-24">
          <p className="max-w-md font-display text-2xl leading-snug tracking-[-0.01em] text-ink rtl:tracking-normal">{c.work.more}</p>
          <ActionButton variant="secondary" icon={<Download />} iconPosition="left" onClick={download}>
            {c.hero.downloadResume}
          </ActionButton>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */
export function About() {
  const { c } = useSite();
  const a = c.about;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream py-24 lg:py-36">
      <div className="site-container grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-x-16">
        <Reveal className="lg:col-span-5">
          <figure>
            <div className="overflow-hidden rounded-sm bg-sand">
              <img src={image("portrait", { width: 1000, format: "webp" })} alt={a.portraitAlt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
            </div>
            <figcaption className="mt-3 text-xs leading-relaxed text-stone">{a.portraitCaption}</figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <NumberedLabel index={a.index}>{a.eyebrow}</NumberedLabel>
            <h2 id="about-title" className="site-section-title mt-5 text-ink">
              {a.title} <em className="text-clay">{a.titleAccent}</em>
            </h2>
            <div className="mt-8 grid max-w-[62ch] gap-6 text-lg leading-relaxed text-ink-soft text-pretty">
              {a.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <blockquote className="mt-10 max-w-xl border-s-2 border-clay ps-6 font-display text-2xl italic leading-snug tracking-[-0.01em] text-ink sm:text-[1.75rem] rtl:tracking-normal rtl:leading-snug">
              “{a.quote}”
            </blockquote>

            <dl className="mt-10 grid gap-x-8 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
              {a.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="eyebrow text-stone">{fact.label}</dt>
                  <dd className="mt-1.5 text-base text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <Reveal className="site-container mt-20 lg:mt-28">
        <div className="border-t border-line pt-10">
          <p className="eyebrow text-stone">{a.clientsLabel}</p>
          <ul className="mt-7 flex flex-wrap items-baseline gap-x-10 gap-y-5 font-display text-2xl leading-none text-ink sm:gap-x-14 sm:text-[1.75rem]" dir="ltr">
            {a.clients.map((client) => (
              <li
                key={client.name}
                className={cn(
                  client.style === "italic" && "font-light italic",
                  client.style === "bold" && "font-semibold tracking-[-0.02em]",
                  client.style === "regular" && "text-xl tracking-[0.16em] sm:text-2xl"
                )}
              >
                {client.name}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export function Services() {
  const { c } = useSite();
  const s = c.services;
  const fa = c.meta.locale === "fa";
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 lg:py-36">
      <div className="site-container">
        <SectionHeading index={s.index} eyebrow={s.eyebrow} titleId="services-title" title={s.title} accent={s.titleAccent} description={s.description} />

        <Reveal tag="ul" className="mt-14 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {s.items.map((service, index) => (
            <li key={service.title} className="flex flex-col bg-paper p-6 transition-colors duration-300 hover:bg-paper-raised lg:p-8">
              <span className="font-display text-base tabular-nums text-clay-deep">{fa ? `۰${index + 1}` : `0${index + 1}`}</span>
              <h3 className="mt-12 font-display text-[1.75rem] leading-[1.12] tracking-[-0.015em] text-ink lg:min-h-[3.92rem] rtl:tracking-normal rtl:leading-snug">{service.title}</h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-ink-soft">{service.description}</p>
              <ul className="mt-8 grid gap-2.5 border-t border-line pt-6 text-sm text-ink">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-clay" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </Reveal>

        <div className="mt-20 grid gap-x-8 gap-y-12 border-t border-line pt-12 lg:mt-28 lg:grid-cols-12 lg:pt-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-stone">{s.processEyebrow}</p>
            <h3 className="mt-4 font-display text-3xl leading-[1.1] tracking-[-0.02em] text-ink rtl:tracking-normal rtl:leading-snug">{s.processTitle}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">{s.processBody}</p>
          </Reveal>

          <Reveal tag="ol" delay={120} className="grid gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {s.steps.map((step, index) => (
              <li key={step.title} className="border-t border-ink pt-5">
                <p className="eyebrow tabular-nums text-stone">
                  {fa ? `۰${index + 1} · ${step.duration}` : `${String(index + 1).padStart(2, "0")} · ${step.duration}`}
                </p>
                <h4 className="mt-3 font-display text-2xl leading-tight tracking-[-0.015em] text-ink rtl:tracking-normal">{step.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-16 flex flex-col gap-5 border-t border-line pt-10 lg:mt-24 lg:flex-row lg:items-start lg:gap-10">
          <p className="eyebrow shrink-0 pt-2.5 text-stone lg:w-48">{s.skillsLabel}</p>
          <ul className="flex flex-wrap gap-2">
            {s.skills.map((skill) => (
              <li key={skill}>
                <Pill className="px-3.5 py-2 text-sm">{skill}</Pill>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */
export function Testimonials() {
  const { c, locale } = useSite();
  const t = c.testimonials;
  const [qo, qc] = quoteMarks(locale);
  const mark = locale === "fa" ? "«" : "“";
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-ink py-24 text-paper lg:py-36">
      <div className="site-container">
        <SectionHeading tone="dark" index={t.index} eyebrow={t.eyebrow} titleId="testimonials-title" title={t.title} accent={t.titleAccent} description={t.description} />

        <ul className="mt-14 grid gap-px bg-line-dark lg:mt-20 lg:grid-cols-2">
          {t.items.map((item, index) => (
            <Reveal tag="li" key={item.name} delay={(index % 2) * 120} className="bg-ink p-7 sm:p-10 lg:p-12">
              <figure className="flex h-full flex-col">
                <span aria-hidden="true" className="font-display text-7xl leading-[0.7] text-clay-light">
                  {mark}
                </span>
                <blockquote className="mt-6 flex-1 font-display text-2xl leading-[1.3] tracking-[-0.01em] text-paper text-pretty sm:text-[1.75rem] rtl:tracking-normal rtl:leading-[1.5]">
                  {qo}
                  {item.quote}
                  {qc}
                </blockquote>
                <figcaption className="mt-10 flex items-end justify-between gap-6 border-t border-line-dark pt-6">
                  <span>
                    <span className="block font-medium text-paper">{item.name}</span>
                    <span className="mt-1 block text-sm text-mist">{item.role}</span>
                  </span>
                  <Link
                    to={`/work/${item.projectSlug}`}
                    className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-clay-light transition-colors duration-200 hover:text-paper"
                    aria-label={`${item.projectTitle} — ${c.caseStudy.eyebrow}`}
                  >
                    {item.projectTitle}
                    <ArrowUpRight size={16} className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */
export function Contact() {
  const { c } = useSite();
  const k = c.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 lg:py-36">
      <div className="site-container grid gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-x-16">
        <Reveal className="lg:col-span-5">
          <NumberedLabel index={k.index}>{k.eyebrow}</NumberedLabel>
          <h2 id="contact-title" className="site-section-title mt-5 text-ink">
            {k.title} <em className="text-clay">{k.titleAccent}</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft text-pretty">{k.body}</p>

          <a href={`mailto:${c.meta.email}`} className="group mt-10 inline-flex items-center gap-3 font-display text-2xl leading-tight tracking-[-0.01em] text-ink sm:text-[1.75rem]">
            <span dir="ltr" className="underline decoration-line decoration-2 underline-offset-8 transition-colors duration-200 group-hover:decoration-clay">
              {c.meta.email}
            </span>
            <ArrowUpRight className="shrink-0 text-clay transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          </a>

          <dl className="mt-10 grid max-w-md gap-x-6 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 shrink-0 text-clay-deep" />
              <div>
                <dt className="eyebrow text-stone">{k.studioLabel}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-ink">
                  {k.studioValue.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 shrink-0 text-clay-deep" />
              <div>
                <dt className="eyebrow text-stone">{k.hoursLabel}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-ink">
                  {k.hoursValue.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-10">
            <p className="eyebrow text-stone">{k.elsewhere}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {k.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${social.name}, ${social.handle} (${k.opensInNewTab})`}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-paper-raised px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    <SocialIcon name={socialIconFor(social.href)} width={18} height={18} />
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
