import { image } from "@/lib/images";
import Reveal from "@/components/Reveal";
import { useLang } from "@/content/i18n";

const RESUME_HREF = `${import.meta.env.BASE_URL}resume.pdf`;

export default function About() {
  const { d } = useLang();
  const a = d.about;

  return (
    <>
      <section className="page-intro wrap">
        <p className="page-kicker">{a.kicker}</p>
        <h1 className="page-title">
          {a.titleA}
          <em>{a.titleEm}</em>
        </h1>
      </section>

      <section className="wrap about-hero">
        <Reveal className="about-lede" as="p">
          {a.ledeA}
          <em>{a.ledeEm}</em>
        </Reveal>
        <Reveal className="about-portrait" as="figure" delay={0.12}>
          <img src={image("portrait")} alt={d.alts.portrait} loading="lazy" />
          <figcaption>
            <span className="status-dot" aria-hidden="true" /> {a.portraitCaption}
          </figcaption>
        </Reveal>
      </section>

      <section className="wrap about-grid">
        <div className="about-bio">
          <Reveal as="h2">{a.bioH}</Reveal>
          <Reveal as="p" delay={0.06}>
            {a.bio1}
          </Reveal>
          <Reveal as="p" delay={0.12}>
            {a.bio2a}
            <strong>{a.bio2strong}</strong>
            {a.bio2b}
          </Reveal>
          <Reveal as="p" delay={0.18}>
            {a.bio3}
          </Reveal>
        </div>

        <aside className="about-side">
          <Reveal>
            <div className="block-head">
              <h3>{a.skillsH}</h3>
              <span>{a.skillsSub}</span>
            </div>
            <ul className="skills-list">
              {a.skills.map(([name, years]) => (
                <li key={name}>
                  {name} <span>{years}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="block-head">
              <h3>{a.toolsH}</h3>
              <span>{a.toolsSub}</span>
            </div>
            <ul className="tools-cloud">
              {a.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="block-head">
              <h3>{a.nowH}</h3>
              <span>{a.nowSub}</span>
            </div>
            <dl className="now-list">
              {a.now.map(([term, desc]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{desc}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </aside>
      </section>

      <section className="wrap">
        <Reveal className="resume-cta">
          <h3>
            {a.resumeA}
            <em>{a.resumeEm}</em>
          </h3>
          <p>{a.resumeP}</p>
          <a className="btn btn--neon" href={RESUME_HREF} download="Maya-Torres-Resume.pdf">
            {a.resumeBtn} <span aria-hidden="true">↓</span>
          </a>
        </Reveal>
      </section>
    </>
  );
}
