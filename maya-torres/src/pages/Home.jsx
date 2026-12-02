import { image } from "@/lib/images";
import Reveal from "@/components/Reveal";
import { AppLink } from "@/components/nav";
import { useLang } from "@/content/i18n";
import { projects } from "@/content/copy";

const CARD_SHAPE = ["tall", "wide", "square", "wide", "tall", "square"];

function MarqueeGroup({ items }) {
  return (
    <div className="marquee-group">
      {items.map((text) => (
        <span key={text}>{text}</span>
      ))}
    </div>
  );
}

export default function Home() {
  const { d, locale } = useLang();
  const hero = d.hero;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero wrap">
        <div className="hero-eyebrow">
          <img
            className="hero-avatar"
            src={image("portrait")}
            alt={d.alts.heroAvatar}
            width={46}
            height={46}
          />
          <span>{hero.role}</span>
          <span className="sep" aria-hidden="true" />
          <span>{hero.place}</span>
          <span className="sep" aria-hidden="true" />
          <span className="status-dot" aria-hidden="true" />
          <span>{hero.status}</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-line">
            <span>{hero.l1}</span>
          </span>
          <span className="hero-line">
            <span>{hero.l2}</span>
          </span>
          <span className="hero-line">
            <span>{hero.l3}</span>
          </span>
          <span className="hero-line">
            <span>
              {hero.l4pre}
              <em>{hero.l4em}</em>
            </span>
          </span>
        </h1>

        <div className="hero-foot">
          <p className="hero-sub">{hero.sub}</p>
          <div className="hero-actions">
            <AppLink className="btn btn--neon" to="/work" label={d.nav.work}>
              {hero.primary}
            </AppLink>
            <AppLink className="link-underline" to="/contact" label={d.nav.contact}>
              {hero.secondary} <span className="arr">→</span>
            </AppLink>
          </div>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          {hero.scroll} <span>↓</span>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <MarqueeGroup items={d.marquee} />
          <MarqueeGroup items={d.marquee} />
        </div>
      </div>

      {/* ============ FEATURED WORK ============ */}
      <section className="section wrap" id="featured">
        <Reveal as="header" className="section-head">
          <h2 className="section-title">
            {d.work.sectionA}
            <em>{d.work.sectionEm}</em>
          </h2>
          <p className="section-note">{d.work.note}</p>
          <AppLink className="link-underline" to="/work" label={d.nav.work}>
            {d.work.all} <span className="arr">→</span>
          </AppLink>
        </Reveal>

        <div className="masonry">
          {projects.map((p, i) => (
            <Reveal
              key={p.id}
              as={AppLink}
              className="case"
              to={`/work#${p.id}`}
              label={d.work.open}
              data-cursor="view"
              delay={(i % 3) * 0.08}
            >
              <figure className={`case-media case-media--${CARD_SHAPE[i]}`}>
                <img
                  src={image(p.image)}
                  alt={d.alts.case(p.name)}
                  loading="lazy"
                />
                <span className="case-index">{p.num[locale]}</span>
                <span className="case-arrow" aria-hidden="true">
                  ↗
                </span>
              </figure>
              <div className="case-meta">
                <h3>{p.name}</h3>
                <span className="case-year">{p.year[locale]}</span>
                <span className="case-cat">{p.cat[locale]}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ APPROACH ============ */}
      <section className="section wrap">
        <Reveal as="header" className="section-head">
          <h2 className="section-title">
            {d.approach.titleA}
            <em>{d.approach.titleEm}</em>
          </h2>
          <p className="section-note">{d.approach.note}</p>
        </Reveal>
        <div className="approach-grid">
          {d.approach.items.map((item, i) => (
            <Reveal key={item.n} className="approach-item" delay={i * 0.1}>
              <span className="approach-num">{item.n}</span>
              <h3>{item.h}</h3>
              <p>{item.p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ QUOTE ============ */}
      <section className="section wrap">
        <Reveal className="quote-section">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <blockquote className="quote-text">
            {d.quote.before}
            <strong>{d.quote.metric}</strong>
            {d.quote.after}
          </blockquote>
          <p className="quote-attr">{d.quote.attr}</p>
        </Reveal>
      </section>

      {/* ============ CTA ============ */}
      <Reveal className="cta-band wrap">
        <span className="eyebrow">
          <span className="status-dot" aria-hidden="true" /> {d.cta.eyebrow}
        </span>
        <AppLink className="cta-title" to="/contact" label={d.nav.contact}>
          {d.cta.a}
          <em>{d.cta.em}</em>? <span className="cta-arrow" aria-hidden="true">→</span>
        </AppLink>
        <p className="section-note cta-note">{d.cta.note}</p>
      </Reveal>
    </>
  );
}
