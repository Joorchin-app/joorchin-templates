/**
 * Danjeh Home — home page.
 * Hero → studio introduction → selected projects (asymmetric magazine grid)
 * → architectural services → design-to-execution timeline → exclusive
 * curtains → Instagram gallery → final consultation CTA.
 */
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { img, text } from "@/site/shared";
import { useCurtains, useInstagramPosts, useProjects, useServices, useStudio } from "@/site/content";
import { SectionHead, useConsult, usePageMeta } from "@/components/danjeh/kit";
import { FinalCta, ProjectCard, Timeline, useArrows } from "@/components/danjeh/sections";

function Hero() {
  const { t } = useLang();
  const { Forward } = useArrows();
  return (
    <section className="dj-hero" aria-labelledby="dj-hero-title">
      <div className="dj-hero-media">
        <img src={img("hero", { width: 2000 })} alt="" aria-hidden="true" data-parallax="0.08" fetchPriority="high" />
      </div>
      <div className="dj-container dj-hero-inner">
        <span className="dj-eyebrow dj-eyebrow-light">{t("hero.eyebrow")}</span>
        <h1 id="dj-hero-title" className="dj-hero-title">{t("hero.title")}</h1>
        <p className="dj-hero-sub">{t("hero.subtitle")}</p>
        <div className="dj-actions">
          <Link to="/projects" className="dj-btn dj-btn-light">
            {t("hero.ctaProjects")} <Forward className="h-4 w-4" />
          </Link>
          <Link to="/contact" className="dj-btn dj-btn-outline-light">{t("hero.ctaStart")}</Link>
        </div>
      </div>
      <span className="dj-hero-scroll" aria-hidden="true">{t("hero.scroll")}</span>
    </section>
  );
}

function Intro() {
  const { t, tArray } = useLang();
  const { Forward } = useArrows();
  return (
    <section className="dj-section" aria-labelledby="dj-intro-title">
      <div className="dj-container dj-intro">
        <div className="dj-intro-media" data-reveal>
          <div className="dj-intro-main"><img src={img("intro-main", { width: 1400 })} alt={t("intro.title")} loading="lazy" /></div>
          <div className="dj-intro-small"><img src={img("drawing-plan", { width: 800 })} alt={t("project.drawings")} loading="lazy" /></div>
        </div>
        <div className="dj-intro-text" data-reveal>
          <span className="dj-eyebrow">{t("intro.eyebrow")}</span>
          <h2 id="dj-intro-title" className="dj-h2">{t("intro.title")}</h2>
          <p className="dj-lead">{t("intro.lead")}</p>
          <ol className="dj-intro-points">
            {tArray("intro.points").map((p, i) => (
              <li key={i}>
                <span className="dj-num">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{p.title}</h3><p>{p.desc}</p></div>
              </li>
            ))}
          </ol>
          <Link to="/about" className="dj-link">{t("intro.more")} <Forward className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  const { t } = useLang();
  const { Forward } = useArrows();
  const { items } = useProjects();
  const featured = (items.filter((p) => p.featured).length ? items.filter((p) => p.featured) : items).slice(0, 4);
  const sizes = ["is-wide", "is-tall", "", "is-wide-end"];
  return (
    <section className="dj-section dj-section-cream" aria-labelledby="dj-featured-title">
      <div className="dj-container">
        <div className="dj-head-row">
          <SectionHead eyebrow={t("featured.eyebrow")} title={<span id="dj-featured-title">{t("featured.title")}</span>} />
          <Link to="/projects" className="dj-link">{t("featured.viewAll")} <Forward className="h-4 w-4" /></Link>
        </div>
        <div className="dj-magazine">
          {featured.map((p, i) => <ProjectCard key={p.id} project={p} size={sizes[i % sizes.length]} />)}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const { locale, t } = useLang();
  const { Forward } = useArrows();
  const { open } = useConsult();
  const { items } = useServices();
  return (
    <section className="dj-section" aria-labelledby="dj-services-title">
      <div className="dj-container dj-services">
        <div className="dj-services-aside">
          <SectionHead eyebrow={t("services.eyebrow")} title={<span id="dj-services-title">{t("services.title")}</span>} lead={t("services.lead")} />
          <Link to="/services" className="dj-link">{t("services.viewAll")} <Forward className="h-4 w-4" /></Link>
        </div>
        <ol className="dj-service-list">
          {items.map((s, i) => (
            <li key={s.id} className="dj-service-row" data-reveal>
              <span className="dj-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="dj-service-body">
                <h3>{text(s.title, locale)}</h3>
                <p>{text(s.summary, locale)}</p>
              </div>
              <button type="button" className="dj-service-cta" onClick={() => open({ type: text(s.title, locale), services: [text(s.title, "fa")] })}>
                {t("services.request")}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Curtains() {
  const { locale, t, tArray } = useLang();
  const { Forward } = useArrows();
  const { items } = useCurtains();
  const tiles = items.slice(0, 3);
  return (
    <section className="dj-section dj-curtains-band" aria-labelledby="dj-curtains-title">
      <div className="dj-container dj-curtains-home">
        <div className="dj-curtains-text" data-reveal>
          <span className="dj-eyebrow dj-eyebrow-light">{t("curtainsHome.eyebrow")}</span>
          <h2 id="dj-curtains-title" className="dj-h2">{t("curtainsHome.title")}</h2>
          <p className="dj-lead">{t("curtainsHome.lead")}</p>
          <ul className="dj-curtains-features">
            {tArray("curtainsHome.features").map((f) => <li key={f}>{f}</li>)}
          </ul>
          <Link to="/curtains" className="dj-btn dj-btn-light">{t("curtainsHome.cta")} <Forward className="h-4 w-4" /></Link>
        </div>
        <div className="dj-curtains-mosaic">
          <div className="dj-curtains-hero" data-reveal>
            <img src={img("curtain-blackout", { width: 1200 })} alt={t("curtainsHome.title")} loading="lazy" data-parallax="0.06" />
          </div>
          {tiles.map((c) => (
            <Link key={c.id} to={`/curtain/${c.id}`} className="dj-curtains-tile" data-reveal>
              <img src={img(c.image, { width: 700 })} alt={text(c.name, locale)} loading="lazy" />
              <span>{text(c.name, locale)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstagramGallery() {
  const { locale, t } = useLang();
  const { Out } = useArrows();
  const studio = useStudio();
  const { items } = useInstagramPosts();
  return (
    <section className="dj-section" aria-labelledby="dj-ig-title">
      <div className="dj-container">
        <div className="dj-head-row">
          <SectionHead eyebrow={t("instagram.eyebrow")} title={<span id="dj-ig-title">{t("instagram.title")}</span>} lead={t("instagram.lead")} />
          {studio.instagramUrl ? (
            <a href={studio.instagramUrl} target="_blank" rel="noreferrer" className="dj-btn dj-btn-primary">
              <Instagram className="h-4 w-4" /> {t("instagram.follow")}
            </a>
          ) : null}
        </div>
        {studio.instagramUrl ? (
          <a href={studio.instagramUrl} target="_blank" rel="noreferrer" className="dj-ig-handle" dir="ltr">@{studio.instagramHandle}</a>
        ) : null}
        <div className="dj-ig">
          {items.slice(0, 6).map((post, i) => (
            <a
              key={i}
              href={post.url || studio.instagramUrl || undefined}
              target="_blank"
              rel="noreferrer"
              className="dj-ig-tile"
              aria-label={`${text(post.caption, locale)} — ${t("instagram.open")}`}
              data-reveal
            >
              <img src={img(post.image, { width: 600 })} alt="" loading="lazy" />
              <span className="dj-ig-cap"><Out className="h-4 w-4" /> {text(post.caption, locale)}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Site() {
  const { t } = useLang();
  usePageMeta(t("seo.home"), t("seo.homeDesc"), img("hero"));
  return (
    <>
      <Hero />
      <Intro />
      <Featured />
      <Services />
      <Timeline />
      <Curtains />
      <InstagramGallery />
      <FinalCta />
    </>
  );
}
