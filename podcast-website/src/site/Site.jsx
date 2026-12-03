import { httpsUrl } from "./shared";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { image } from "@/lib/images";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "./Chrome";
import Inquiry from "./Inquiry";
import { text, words, filterCards, number, displayDate } from "./shared";
import config from "./config.json";
const people = {
  neda: { en: "Neda Rahimi", fa: "ندا رحیمی" },
  sam: { en: "Sam Darzi", fa: "سام درزی" },
  north: { en: "North Studio", fa: "استودیو شمال" },
  field: { en: "Field Press", fa: "نشر میدان" },
};
export default function Site({ view = "home" }) {
  const [lang, setLang] = useLanguage(),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("all"),
    [selected, setSelected] = useState("");
  const params = useParams(),
    t = words[lang];
  let cards = filterCards(config.cards, query, category, lang);
  const personView = view === "author" || view === "employer";
  if (view === "detail") cards = cards.filter((c) => c.id === params.slug);
  if (personView) cards = cards.filter((c) => c[view] === params.slug);
  const detailPath = (c) =>
    config.kind === "articles"
      ? `/articles/${c.id}`
      : config.kind === "episodes"
        ? `/episodes/${c.id}`
        : config.kind === "jobs"
          ? `/jobs/${c.id}`
          : null;
  const categories = [
    ...new Map(config.cards.map((c) => [c.category.en, c.category])).values(),
  ];
  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        <section className="hero">
          <div>
            <p className="eyebrow">{t.preview}</p>
            <h1>
              {personView
                ? text(people[params.slug] || t.empty, lang)
                : text(config.title, lang)}
            </h1>
            <p className="lead">
              {personView
                ? lang === "fa"
                  ? "معرفی نمونه برای این قالب؛ پیش از انتشار با اطلاعات تأییدشده جایگزین شود."
                  : "Sample profile for this template. Replace with verified information before publishing."
                : text(config.intro, lang)}
            </p>
            <a className="cta" href="#collection">
              {text(config.section, lang)} <span aria-hidden="true">↗</span>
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
            {view !== "home" && <Link to="/">← {t.back}</Link>}
          </div>
          {view !== "detail" && (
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
          )}
          <div
            className={`card-grid ${view === "detail" ? "detail-grid" : ""}`}
          >
            {cards.map((card, index) => (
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
                  {card.date && (
                    <p>
                      <time dateTime={card.date}>
                        {displayDate(card.date, lang)}
                      </time>
                    </p>
                  )}
                  {card.minutes && (
                    <p>
                      {number(card.minutes, lang)}{" "}
                      {lang === "fa" ? "دقیقه" : "minutes"} ·{" "}
                      {!httpsUrl(card.audioUrl) && t.audio}
                    </p>
                  )}
                  {httpsUrl(card.audioUrl) && (
                    <audio
                      controls
                      preload="none"
                      src={httpsUrl(card.audioUrl)}
                      aria-label={text(card.title, lang)}
                    />
                  )}
                  {card.author && (
                    <Link to={`/authors/${card.author}`}>
                      {t.author}: {text(people[card.author], lang)}
                    </Link>
                  )}
                  {card.employer && (
                    <Link to={`/employers/${card.employer}`}>
                      {t.employer}: {text(people[card.employer], lang)}
                    </Link>
                  )}
                  <div className="card-actions">
                    {detailPath(card) && view !== "detail" && (
                      <Link to={detailPath(card)}>{t.details} ↗</Link>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelected(card.id);
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      {t.request}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!cards.length && <p role="status">{t.empty}</p>}
          {config.note && (
            <aside className="notice">{text(config.note, lang)}</aside>
          )}
          {config.kind === "episodes" && (
            <aside className="notice">
              {!(config.subscribeLinks || []).some((link) =>
                httpsUrl(link.url),
              ) && <p>{t.feeds}</p>}
              <div className="card-actions">
                {(config.subscribeLinks || []).map((link) =>
                  httpsUrl(link.url) ? (
                    <a
                      className="cta"
                      key={link.label.en}
                      href={httpsUrl(link.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {text(link.label, lang)} ↗
                    </a>
                  ) : (
                    <Button variant="outline" key={link.label.en} disabled>
                      {text(link.label, lang)}
                    </Button>
                  ),
                )}
              </div>
            </aside>
          )}
        </section>
        <Inquiry lang={lang} selected={selected} />
      </main>
    </Chrome>
  );
}
