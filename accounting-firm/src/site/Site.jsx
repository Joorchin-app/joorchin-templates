import { useState } from "react";
import { image } from "@/lib/images";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "./Chrome";
import Inquiry from "./Inquiry";
import { text, words, filterCards, number, money } from "./shared";
import config from "./config.json";
import "./professional.css";

// Professional-services layout: service cards plus optional sample packages,
// engagement steps, team profiles and FAQ — all driven by config.json.
const labels = {
  en: {
    sample: "Sample",
    process: "Process",
    team: "Team",
    faq: "FAQ",
    packages: "Packages",
    choose: "Ask about this package",
  },
  fa: {
    sample: "نمونه",
    process: "روند کار",
    team: "تیم",
    faq: "پرسش‌ها",
    packages: "بسته‌ها",
    choose: "پرسش درباره این بسته",
  },
};

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("‌");
}

export default function Site() {
  const [lang, setLang] = useLanguage(),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("all"),
    [selected, setSelected] = useState("");
  const t = words[lang],
    l = labels[lang];
  const cards = filterCards(config.cards, query, category, lang);
  const categories = [
    ...new Map(config.cards.map((c) => [c.category.en, c.category])).values(),
  ];
  const ask = (id) => {
    setSelected(id);
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };
  let section = 1;
  const index = () => String(++section).padStart(2, "0");
  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        <section className="hero">
          <div>
            <p className="eyebrow">{t.preview}</p>
            <h1>{text(config.title, lang)}</h1>
            <p className="lead">{text(config.intro, lang)}</p>
            <a className="cta" href="#contact">
              {text(config.form, lang)} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <figure>
            <img src={image("hero")} alt={t.illustration} />
            <figcaption>{t.illustration}</figcaption>
          </figure>
        </section>

        <section id="collection" className="collection">
          <div className="section-heading">
            <div>
              <span className="eyebrow">01 / {t.explore}</span>
              <h2>{text(config.section, lang)}</h2>
            </div>
          </div>
          <div className="toolbar">
            <label>
              {t.search}
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              {t.filter}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="all">{t.all}</option>
                {categories.map((c) => (
                  <option key={c.en} value={c.en}>
                    {text(c, lang)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="card-grid">
            {cards.map((card) => (
              <article key={card.id} className="story-card">
                <img
                  src={image(`card${config.cards.indexOf(card)}`)}
                  alt={`${t.illustration}: ${text(card.title, lang)}`}
                  loading="lazy"
                />
                <div className="card-content">
                  <span className="eyebrow">{text(card.category, lang)}</span>
                  <h3>{text(card.title, lang)}</h3>
                  <p>{text(card.body, lang)}</p>
                  <div className="card-actions">
                    <Button variant="outline" onClick={() => ask(card.id)}>
                      {t.request}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!cards.length && <p role="status">{t.empty}</p>}
        </section>

        {config.plans && (
          <section id="packages" className="collection pro-plans">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  {index()} / {l.packages}
                </span>
                <h2>{text(config.plans.heading, lang)}</h2>
              </div>
            </div>
            <p className="pro-caption">{text(config.plans.caption, lang)}</p>
            <div className="pro-grid">
              {config.plans.items.map((plan) => (
                <article key={plan.id} className="pro-plan">
                  <span className="badge">{l.sample}</span>
                  <h3>{text(plan.name, lang)}</h3>
                  {Number.isFinite(plan.price) && (
                    <p className="pro-price">
                      <strong>{money(plan.price, lang)}</strong>{" "}
                      <span>{text(plan.period, lang)}</span>
                    </p>
                  )}
                  <ul>
                    {plan.points.map((point) => (
                      <li key={point.en}>{text(point, lang)}</li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    onClick={() => ask(config.cards[0].id)}
                  >
                    {l.choose}
                  </Button>
                </article>
              ))}
            </div>
          </section>
        )}

        {config.steps && (
          <section id="process" className="collection pro-steps">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  {index()} / {l.process}
                </span>
                <h2>{text(config.steps.heading, lang)}</h2>
              </div>
            </div>
            <ol className="pro-grid pro-step-list">
              {config.steps.items.map((step, i) => (
                <li key={step.title.en}>
                  <span className="pro-step-number" aria-hidden="true">
                    {number(i + 1, lang)}
                  </span>
                  <h3>{text(step.title, lang)}</h3>
                  <p>{text(step.body, lang)}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {config.team && (
          <section id="team" className="collection">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  {index()} / {l.team}
                </span>
                <h2>{text(config.team.heading, lang)}</h2>
              </div>
            </div>
            <ul className="pro-grid pro-team">
              {config.team.items.map((person) => (
                <li key={person.name.en}>
                  <span className="pro-avatar" aria-hidden="true">
                    {initials(text(person.name, lang))}
                  </span>
                  <div>
                    <h3>{text(person.name, lang)}</h3>
                    <p>{text(person.role, lang)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {config.faq && (
          <section id="faq" className="collection">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  {index()} / {l.faq}
                </span>
                <h2>{text(config.faq.heading, lang)}</h2>
              </div>
            </div>
            <div className="pro-faq">
              {config.faq.items.map((item) => (
                <details key={item.q.en}>
                  <summary>{text(item.q, lang)}</summary>
                  <p>{text(item.a, lang)}</p>
                </details>
              ))}
            </div>
            {config.note && (
              <aside className="notice">{text(config.note, lang)}</aside>
            )}
          </section>
        )}
        {!config.faq && config.note && (
          <aside className="notice">{text(config.note, lang)}</aside>
        )}

        <Inquiry lang={lang} selected={selected} />
      </main>
    </Chrome>
  );
}
