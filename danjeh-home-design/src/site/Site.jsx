/**
 * Danjeh Home — home page.
 * Hero, studio intro, featured portfolio, services, execution timeline,
 * bespoke curtain preview, Instagram showcase and a consultation CTA.
 * All imagery goes through the image() helper (declared assets only).
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Instagram,
  MessageCircle,
  MapPin,
  ScrollText,
} from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { text, img } from "@/site/shared";
import {
  PROJECTS,
  CURTAINS,
  SERVICES,
  TIMELINE,
  INSTAGRAM_POSTS,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  STUDIO_ADDRESS,
  PROJECT_FILTERS,
} from "@/site/data";
import config from "@/site/config.json";
import ConsultModal from "@/components/danjeh/ConsultModal";

function Hero() {
  const { t } = useLang();
  const [consultOpen, setConsultOpen] = useState(false);
  return (
    <section className="danjeh-hero">
      <img className="danjeh-hero-img" src={img("hero")} alt="" aria-hidden="true" />
      <div className="container danjeh-hero-inner">
        <span className="danjeh-eyebrow">
          <MapPin className="h-3.5 w-3.5" />
          {t("hero.eyebrow")}
        </span>
        <h1>
          {t("hero.titleA")} <span className="em">{t("hero.titleEm")}</span>{" "}
          {t("hero.titleB")}
        </h1>
        <p className="danjeh-hero-sub">{t("hero.subtitle")}</p>
        <div className="danjeh-hero-actions">
          <Link to="/projects" className="btn btn-ghost">
            {t("hero.ctaProjects")} <ArrowRight className="h-4 w-4" />
          </Link>
          <button type="button" className="btn btn-primary" onClick={() => setConsultOpen(true)}>
            <MessageCircle className="h-4 w-4" />
            {t("hero.ctaConsult")}
          </button>
        </div>
        <div className="danjeh-hero-meta">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> {t("hero.address")}
          </span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-white"
          >
            <Instagram className="h-4 w-4" /> {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
      <span className="danjeh-scroll">
        <ScrollText className="h-4 w-4" /> {t("hero.scroll")}
      </span>
      <ConsultModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </section>
  );
}

function Intro() {
  const { locale, t } = useLang();
  const points = [
    t("intro.point1"),
    t("intro.point2"),
    t("intro.point3"),
  ];
  return (
    <section className="danjeh-section" id="intro">
      <div className="container">
        <div className="danjeh-split">
          <div className="danjeh-split-media">
            <img src={img("intro-main")} alt={t("intro.title")} />
          </div>
          <div>
            <span className="danjeh-eyebrow-ink">{t("sections.intro")}</span>
            <h2>{t("intro.title")}</h2>
            <p className="danjeh-muted mt-4 leading-relaxed">{t("intro.lead")}</p>
            <div className="danjeh-points">
              {points.map((point, i) => (
                <div className="danjeh-point" key={i}>
                  <span className="danjeh-point-dot">{i + 1}</span>
                  <div>
                    <h4>{point.title}</h4>
                    <p>{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--stone)] hover:text-[var(--stone-deep)]"
            >
              {t("intro.more")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const { locale, t } = useLang();
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  return (
    <section className="danjeh-section danjeh-section-alt" id="portfolio">
      <div className="container">
        <div className="danjeh-section-head">
          <span className="danjeh-eyebrow-ink">{t("sections.portfolio")}</span>
          <h2>{t("portfolio.title")}</h2>
        </div>
        <div className="danjeh-grid danjeh-grid-3 mt-10">
          {featured.map((project) => (
            <Link to={`/projects/${project.id}`} className="danjeh-card" key={project.id}>
              <div className="danjeh-card-media">
                <img src={img(project.image)} alt={text(project.title, locale)} loading="lazy" />
              </div>
              <div className="danjeh-card-body">
                <span className="danjeh-tag">{text(project.category, locale)}</span>
                <h3 className="mt-2.5">{text(project.title, locale)}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {text(project.location, locale)} · {text(project.status, locale)}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link to="/projects" className="btn btn-outline">
            {t("portfolio.viewAll")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="danjeh-sample-note">{t("portfolio.note")}</p>
      </div>
    </section>
  );
}

function ServiceIcon({ name, className }) {
  const icons = {
    "drafting-compass": ScrollText,
    "armchair": MessageCircle,
    "hammer": ArrowRight,
    "layers": ArrowRight,
    "palette": MessageCircle,
    "message-circle": MessageCircle,
    "clipboard-check": ArrowRight,
  };
  const Icon = icons[name] || ArrowRight;
  return <Icon className={className} />;
}

function Services() {
  const { locale, t } = useLang();
  const [consultOpen, setConsultOpen] = useState(false);
  const [kind, setKind] = useState("");
  return (
    <section className="danjeh-section" id="services">
      <div className="container">
        <div className="danjeh-section-head">
          <span className="danjeh-eyebrow-ink">{t("sections.services")}</span>
          <h2>{t("services.title")}</h2>
        </div>
        <div className="danjeh-grid danjeh-grid-3 mt-10">
          {SERVICES.map((service) => (
            <div className="danjeh-card" key={service.id}>
              <div className="danjeh-card-media">
                <img src={img(service.image)} alt={text(service.title, locale)} loading="lazy" />
              </div>
              <div className="danjeh-card-body">
                <span className="danjeh-tag flex items-center gap-1.5">
                  <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
                  {text(service.title, locale)}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {text(service.summary, locale)}
                </p>
                <button
                  type="button"
                  className="mt-4 text-sm font-medium text-[var(--stone)] hover:text-[var(--stone-deep)]"
                  onClick={() => {
                    setKind(text(service.title, locale));
                    setConsultOpen(true);
                  }}
                >
                  {t("services.request", { title: text(service.title, locale) })}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link to="/services" className="btn btn-outline">
            {t("services.viewAll")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      <ConsultModal open={consultOpen} onClose={() => setConsultOpen(false)} defaultKind={kind} />
    </section>
  );
}

function Timeline() {
  const { locale, t } = useLang();
  return (
    <section className="danjeh-section danjeh-section-alt" id="timeline">
      <div className="container">
        <div className="danjeh-section-head">
          <span className="danjeh-eyebrow-ink">{t("sections.timeline")}</span>
          <h2>{t("timeline.title")}</h2>
          <p className="lead">{t("intro.methodTitle")}</p>
        </div>
        <div className="danjeh-timeline mt-10">
          {TIMELINE.map((step, i) => (
            <div className="danjeh-step" key={i}>
              <div className="danjeh-step-media">
                <img src={img(step.image)} alt={text(step.title, locale)} loading="lazy" />
              </div>
              <div className="danjeh-step-body">
                <div className="danjeh-step-num">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-1">{text(step.title, locale)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {text(step.desc, locale)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CurtainsPreview() {
  const { locale, t, tArray } = useLang();
  const picks = CURTAINS.slice(0, 4);
  return (
    <section className="danjeh-section" id="curtains">
      <div className="container">
        <div className="danjeh-section-head">
          <span className="danjeh-eyebrow-ink">{t("sections.curtains")}</span>
          <h2>{t("curtainsPage.title")}</h2>
          <p className="lead">{t("curtains.lead")}</p>
        </div>
        <div className="danjeh-fabrics mt-10">
          {picks.map((curtain) => (
            <Link to={`/curtains/${curtain.id}`} className="danjeh-fabric" key={curtain.id}>
              <img src={img(curtain.image)} alt={text(curtain.name, locale)} loading="lazy" />
              <figcaption>{text(curtain.name, locale)}</figcaption>
            </Link>
          ))}
        </div>
        <ul className="mt-8 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          {tArray("curtains.features").map((feature, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--stone-soft)]" />
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <Link to="/curtains" className="btn btn-outline">
            {t("curtains.viewAll")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function InstagramShowcase() {
  const { locale, t } = useLang();
  return (
    <section className="danjeh-section danjeh-section-alt">
      <div className="container">
        <div className="danjeh-section-head">
          <span className="danjeh-eyebrow-ink">{t("sections.instagram")}</span>
          <h2>{t("instagram.title")}</h2>
          <p className="lead">{t("instagram.note")}</p>
        </div>
        <div className="danjeh-ig mt-10">
          {INSTAGRAM_POSTS.map((post, i) => (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="danjeh-ig-tile"
              key={i}
            >
              <img src={img(post.image)} alt={text(post.caption, locale)} loading="lazy" />
            </a>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <Instagram className="h-4 w-4" /> {t("instagram.follow")}
          </a>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  const { t } = useLang();
  const [consultOpen, setConsultOpen] = useState(false);
  return (
    <section className="danjeh-section">
      <div className="container">
        <div className="danjeh-cta">
          <h2>{t("cta.title")}</h2>
          <p>{t("cta.lead")}</p>
          <div className="danjeh-hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => setConsultOpen(true)}>
              <MessageCircle className="h-4 w-4" />
              {t("cta.consult")}
            </button>
            <a
              href={`https://wa.me/${config.studio.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              {t("cta.whatsapp")}
            </a>
          </div>
        </div>
      </div>
      <ConsultModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </section>
  );
}

export default function Site() {
  return (
    <>
      <Hero />
      <Intro />
      <Portfolio />
      <Services />
      <Timeline />
      <CurtainsPreview />
      <Instagram />
      <Cta />
    </>
  );
}
