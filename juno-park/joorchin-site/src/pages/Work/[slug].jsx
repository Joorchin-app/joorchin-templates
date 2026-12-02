import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SeoHead from "@/seo/SeoHead";
import { image } from "@/lib/images";
import { quoteMarks, useSite } from "@/components/site/locale";
import { Reveal } from "@/components/site/Reveal";
import { ActionButton, NumberedLabel, Pill } from "@/components/site/ui";
import { useGoToSection } from "@/components/site/nav";
import { cn } from "@/lib/utils";

const OUTLINE = ["challenge", "process", "results"];
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Lets text sit comfortably on both light and dark project backdrops. */
function isDark(hex) {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  if (Number.isNaN(value)) return false;
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 120;
}

const delay = (ms) => ({ "--delay": `${ms}ms` });

/** Case study at /work/:slug — challenge, process and results, with previous/next navigation. */
export default function CaseStudy() {
  const { slug } = useParams();
  const { c, locale } = useSite();
  const goToSection = useGoToSection();
  const index = c.projects.findIndex((project) => project.slug === slug);
  const project = index >= 0 ? c.projects[index] : null;
  const [qo, qc] = quoteMarks(locale);
  const fa = locale === "fa";
  const two = (n) => (fa ? String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]) : String(n).padStart(2, "0"));

  if (!project) {
    return (
      <article className="site-container flex min-h-[80vh] flex-col items-start justify-center pb-20 pt-40">
        <SeoHead title={`${c.caseStudy.notFoundTitle} — ${c.meta.name}`} description={c.caseStudy.notFoundBody} />
        <NumberedLabel index={fa ? "۴۰۴" : "404"}>{c.caseStudy.eyebrow}</NumberedLabel>
        <h1 className="site-section-title mt-6 text-ink">{c.caseStudy.notFoundTitle}</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">{c.caseStudy.notFoundBody}</p>
        <ActionButton to="/" size="lg" className="mt-9" icon={<ArrowRight className="rtl:-scale-x-100" />}>
          {c.caseStudy.notFoundCta}
        </ActionButton>
      </article>
    );
  }

  const previous = c.projects[(index - 1 + c.projects.length) % c.projects.length];
  const next = c.projects[(index + 1) % c.projects.length];
  const sideBySide = project.orientation === "portrait" && Boolean(project.detailKey);
  const tintStyle = { backgroundColor: project.tint };
  const coverStyle = project.coverPosition ? { objectPosition: project.coverPosition } : undefined;
  const briefOnDark = isDark(project.tint);
  const proseClass = "site-prose";
  const labelClass = "eyebrow flex items-center gap-3 text-stone";
  const facts = [
    { label: c.caseStudy.client, value: project.client },
    { label: c.caseStudy.year, value: project.year },
    { label: c.caseStudy.role, value: project.role },
  ];
  const moreProjects = [
    { item: previous, label: c.caseStudy.previous, Icon: ArrowLeft, first: true },
    { item: next, label: c.caseStudy.next, Icon: ArrowRight, first: false },
  ];

  return (
    <article className="site-container pb-24 pt-28 lg:pb-36 lg:pt-40">
      <SeoHead title={`${project.title} — ${c.meta.name}`} description={project.summary} />

      <Link to="/" state={{ scrollTo: "work" }} className="fade-in group inline-flex items-center gap-2 rounded-full text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-ink">
        <ArrowLeft size={18} className="transition-transform duration-200 ease-out group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1" />
        {c.nav.allWork}
      </Link>

      <header className="fade-in mt-8 grid gap-x-8 gap-y-7 lg:mt-12 lg:grid-cols-12" style={delay(80)}>
        <div className="lg:col-span-10">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-stone">
            <span className="tabular-nums">
              {c.caseStudy.eyebrow} {two(index + 1)}
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-ink/30" />
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,6.5rem)] font-normal leading-[0.96] tracking-[-0.03em] text-balance text-ink rtl:tracking-normal rtl:leading-[1.15]">{project.title}</h1>
        </div>
        <p className="max-w-3xl text-xl leading-relaxed text-ink-soft text-pretty lg:col-span-10 lg:text-2xl lg:leading-relaxed">{project.summary}</p>
      </header>

      <div className="fade-in mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-6" style={delay(200)}>
        {sideBySide ? (
          <>
            <figure className="overflow-hidden rounded-sm lg:col-span-8" style={tintStyle}>
              <img src={image(project.detailKey, { width: 1400, format: "webp" })} alt={project.detailAlt} className="aspect-[4/3] w-full object-cover" />
            </figure>
            <figure className="relative overflow-hidden rounded-sm lg:col-span-4" style={tintStyle}>
              <img
                src={image(project.coverKey, { width: 900, format: "webp" })}
                alt={project.coverAlt}
                className="aspect-[4/5] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
              />
            </figure>
          </>
        ) : (
          <figure className="overflow-hidden rounded-sm lg:col-span-12" style={tintStyle}>
            <img src={image(project.coverKey, { width: 1600, format: "webp" })} alt={project.coverAlt} className="aspect-[4/3] w-full object-cover md:aspect-[16/9]" style={coverStyle} />
          </figure>
        )}
      </div>

      <div className="mt-16 grid gap-x-8 gap-y-14 lg:mt-24 lg:grid-cols-12 lg:gap-x-16">
        <aside className="lg:col-span-4">
          <div className="grid gap-10 lg:sticky lg:top-28">
            <dl className="border-t border-line">
              {facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-4">
                  <dt className="eyebrow text-stone">{fact.label}</dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-ink">{fact.value}</dd>
                </div>
              ))}
              <div className="border-b border-line py-4">
                <dt className="eyebrow text-stone">{c.caseStudy.services}</dt>
                <dd className="mt-2.5">
                  <ul className="flex flex-wrap gap-2">
                    {project.services.map((service) => (
                      <li key={service}>
                        <Pill>{service}</Pill>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <nav aria-label={c.nav.onThisPage} className="hidden lg:block">
              <p className="eyebrow text-stone">{c.nav.onThisPage}</p>
              <ol className="mt-4 grid gap-1">
                {OUTLINE.map((id, i) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                      className="flex w-full items-center gap-3 rounded-md py-1.5 text-start text-base text-ink-soft transition-colors duration-200 hover:text-ink"
                    >
                      <span className="w-5 text-sm tabular-nums text-clay-deep">{two(i + 1)}</span>
                      {c.caseStudy[id]}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </aside>

        <div className="grid gap-20 lg:col-span-8 lg:gap-28">
          {/* ------------------------------ Challenge ------------------------------ */}
          <section id="challenge" aria-labelledby="challenge-title">
            <Reveal>
              <p className={labelClass}>
                <span className="tabular-nums">{two(1)}</span>
                <span aria-hidden="true" className="h-px w-10 bg-ink/30" />
                <span id="challenge-title">{c.caseStudy.challenge}</span>
              </p>
              <div className="mt-8 grid gap-6">
                {project.challenge.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className={proseClass}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <figure className={cn("mt-12 rounded-sm p-7 sm:p-10", briefOnDark ? "text-paper" : "text-ink")} style={tintStyle}>
                <blockquote className="font-display text-2xl italic leading-snug tracking-[-0.01em] text-pretty sm:text-[2rem] sm:leading-[1.2] rtl:tracking-normal rtl:leading-[1.5]">
                  {qo}
                  {project.brief}
                  {qc}
                </blockquote>
                <figcaption className={cn("mt-5 text-sm", briefOnDark ? "text-paper/75" : "text-ink-soft")}>{c.caseStudy.briefCaption}</figcaption>
              </figure>
            </Reveal>
          </section>

          {/* ------------------------------ Process ------------------------------ */}
          <section id="process" aria-labelledby="process-title">
            <Reveal>
              <p className={labelClass}>
                <span className="tabular-nums">{two(2)}</span>
                <span aria-hidden="true" className="h-px w-10 bg-ink/30" />
                <span id="process-title">{c.caseStudy.process}</span>
              </p>
            </Reveal>

            <ol className="mt-8">
              {project.process.map((step, stepIndex) => (
                <li key={step.title} className="border-t border-line">
                  <Reveal className="grid gap-x-8 gap-y-3 py-9 md:grid-cols-12">
                    <div className="flex items-baseline gap-4 md:col-span-5">
                      <span className="font-display text-lg tabular-nums text-clay-deep">{two(stepIndex + 1)}</span>
                      <h3 className="font-display text-2xl leading-tight tracking-[-0.015em] text-ink sm:text-[1.75rem] rtl:tracking-normal rtl:leading-snug">{step.title}</h3>
                    </div>
                    <p className={cn(proseClass, "md:col-span-7")}>{step.body}</p>
                  </Reveal>

                  {stepIndex === 1 && project.detailKey && !sideBySide ? (
                    <Reveal tag="figure" className="pb-10">
                      <div className="overflow-hidden rounded-sm" style={tintStyle}>
                        <img src={image(project.detailKey, { width: 1400, format: "webp" })} alt={project.detailAlt} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
                      </div>
                      <figcaption className="mt-3 text-sm leading-relaxed text-stone">{project.detailCaption}</figcaption>
                    </Reveal>
                  ) : null}
                </li>
              ))}
              <li aria-hidden="true" className="border-t border-line" />
            </ol>

            <Reveal className="mt-10 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
              <div className="bg-paper p-6 sm:p-8">
                <p className="eyebrow text-stone">{c.caseStudy.palette}</p>
                <ul className="mt-5 grid grid-cols-5 gap-2">
                  {project.system.palette.map((colour) => (
                    <li key={colour}>
                      <div className="aspect-square rounded-sm border border-ink/10" style={{ backgroundColor: colour }} />
                      <span className="mt-2 block text-xs tabular-nums text-stone" dir="ltr">
                        {colour}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-paper p-6 sm:p-8">
                <p className="eyebrow text-stone">{c.caseStudy.typography}</p>
                <p className="mt-5 font-display text-3xl leading-[1.15] tracking-[-0.015em] text-balance text-ink rtl:tracking-normal rtl:leading-snug">{project.system.specimen}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{project.system.type}</p>
              </div>
              <div className="bg-paper p-6 sm:col-span-2 sm:p-8">
                <p className="eyebrow text-stone">{c.caseStudy.deliverables}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.system.deliverables.map((item) => (
                    <li key={item}>
                      <Pill>{item}</Pill>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </section>

          {/* ------------------------------ Results ------------------------------ */}
          <section id="results" aria-labelledby="results-title">
            <Reveal>
              <p className={labelClass}>
                <span className="tabular-nums">{two(3)}</span>
                <span aria-hidden="true" className="h-px w-10 bg-ink/30" />
                <span id="results-title">{c.caseStudy.results}</span>
              </p>

              <dl className="mt-8 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
                {project.results.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col bg-paper p-6 sm:p-8">
                    <dt className="order-2 mt-3 text-sm leading-relaxed text-stone">{stat.label}</dt>
                    <dd className="order-1 font-display text-5xl leading-none tracking-[-0.03em] tabular-nums text-ink sm:text-6xl rtl:tracking-normal rtl:leading-[1.2]">
                      <bdi>{stat.value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 grid gap-5">
                {project.results.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className={proseClass}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal tag="figure" delay={80} className="mt-14 border-s-2 border-clay ps-6 sm:ps-8">
              <blockquote className="font-display text-2xl leading-snug tracking-[-0.01em] text-pretty text-ink sm:text-[2rem] sm:leading-[1.25] rtl:tracking-normal rtl:leading-[1.5]">
                {qo}
                {project.results.quote.text}
                {qc}
              </blockquote>
              <figcaption className="mt-5 text-sm text-stone">
                <span className="font-medium text-ink">{project.results.quote.name}</span> · {project.results.quote.role}
              </figcaption>
            </Reveal>

            <Reveal className="mt-14 flex flex-col gap-6 rounded-2xl bg-cream p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <p className="max-w-sm font-display text-2xl leading-snug tracking-[-0.01em] text-ink rtl:tracking-normal rtl:leading-snug">{c.caseStudy.similar}</p>
              <ActionButton size="lg" onClick={() => goToSection("contact")} icon={<ArrowRight className="rtl:-scale-x-100" />}>
                {c.caseStudy.startConversation}
              </ActionButton>
            </Reveal>
          </section>
        </div>
      </div>

      <nav aria-label={c.caseStudy.eyebrow} className="mt-20 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:mt-28 md:grid-cols-2">
        {moreProjects.map(({ item, label, Icon, first }) => (
          <Link key={label} to={`/work/${item.slug}`} className="group flex items-center justify-between gap-6 bg-paper p-6 transition-colors duration-300 hover:bg-cream sm:p-8">
            <span>
              <span className={cn("eyebrow inline-flex items-center gap-2 text-stone")}>
                {first ? <Icon size={16} className="transition-transform duration-200 ease-out group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1" /> : null}
                {label}
                {first ? null : <Icon size={16} className="transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />}
              </span>
              <span className="mt-5 block font-display text-3xl leading-tight tracking-[-0.02em] text-ink rtl:tracking-normal">{item.title}</span>
              <span className="mt-1.5 block text-sm text-stone">
                {item.category} · {item.year}
              </span>
            </span>
            <span className="hidden h-24 w-28 shrink-0 overflow-hidden rounded-sm sm:block" style={{ backgroundColor: item.tint }}>
              <img
                src={image(item.coverKey, { width: 400, format: "webp" })}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
