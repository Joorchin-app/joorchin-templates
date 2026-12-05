import { useState } from "react";
import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import config from "./config.json";
import Chrome from "./Chrome";
import { useBag, useLanguage } from "./state";
import ProductCard from "./ProductCard";
import { Newsletter } from "./Newsletter";
import { displayDate, text, validateBag, words } from "./shared";

const FEATURED = ["long-coat", "silk-slip", "tailored-trousers", "poplin-shirt"];

function Marquee({ lang }) {
  const items = [
    text(config.brand, lang),
    "Wool · Silk · Cotton",
    text(config.tagline, lang),
    "Paris · 11e",
    "Made in small runs",
  ];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function Hero({ lang }) {
  const t = words[lang];
  const hero = config.hero;
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-accent">
            {text(hero.eyebrow, lang)}
          </span>
          <h1>{text(config.title, lang)}</h1>
          <p className="lead">{text(config.intro, lang)}</p>
          <div className="hero-actions">
            <a className="btn" href="#collection">
              {text(hero.cta, lang)}
            </a>
            <Link className="btn btn-ghost" to="/atelier">
              {text(hero.secondaryCta, lang)}
            </Link>
          </div>
          <dl className="hero-stats">
            {hero.stats.map((stat) => (
              <div key={text(stat.label, "en")}>
                <strong>{stat.value}</strong>
                <span>{text(stat.label, lang)}</span>
              </div>
            ))}
          </dl>
        </div>
        <figure className="hero-figure">
          <img
            src={image(hero.image)}
            alt={
              lang === "fa"
                ? "زنی با پالتوی بلند استخوانی در آتلیه‌ای روشن"
                : "Woman in a long bone coat standing in a light-filled atelier"
            }
            fetchPriority="high"
          />
          <span className="hero-badge">{t.demoMode}</span>
          <figcaption>{text(hero.caption, lang)}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Collections({ lang }) {
  const t = words[lang];
  return (
    <section className="section" id="collections">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{t.collections}</span>
            <h2>
              {lang === "fa" ? "سه لایه از یک کمد" : "Three layers of a wardrobe"}
            </h2>
          </div>
          <Link className="arrow-link" to="/collections">
            {t.collections} ↗
          </Link>
        </div>
        <div className="tiles">
          {config.collections.map((collection) => (
            <Link
              className="tile"
              key={collection.id}
              to={`/shop?collection=${collection.id}`}
            >
              <img
                src={image(collection.image)}
                alt={text(collection.title, lang)}
                loading="lazy"
                decoding="async"
              />
              <div className="tile-body">
                <span className="eyebrow">
                  {collection.count} {t.results}
                </span>
                <h3>{text(collection.title, lang)}</h3>
                <p>{text(collection.body, lang)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Featured({ lang, onAdd }) {
  const t = words[lang];
  const cards = FEATURED.map((id) =>
    config.products.find((p) => p.id === id),
  ).filter(Boolean);
  return (
    <section className="section" id="collection">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{t.products}</span>
            <h2>{lang === "fa" ? "انتخاب‌های این فصل" : "This season's edit"}</h2>
          </div>
          <Link className="arrow-link" to="/shop">
            {t.shop} ↗
          </Link>
        </div>
        <div className="grid">
          {cards.map((card) => (
            <ProductCard
              key={card.id}
              card={card}
              lang={lang}
              onAdd={onAdd}
            />
          ))}
        </div>
        <p className="notice" style={{ marginTop: "2rem" }}>
          {t.demoHint}
        </p>
      </div>
    </section>
  );
}

function Atelier({ lang }) {
  const t = words[lang];
  const atelier = config.atelier;
  return (
    <section className="section" id="atelier">
      <div className="wrap split">
        <div className="split-copy">
          <span className="eyebrow eyebrow-accent">
            {text(atelier.eyebrow, lang)}
          </span>
          <h2>{text(atelier.title, lang)}</h2>
          <p className="copy-block">{text(atelier.body, lang)}</p>
          <dl className="facts">
            {atelier.facts.map((fact) => (
              <div key={text(fact.key, "en")}>
                <dt>{text(fact.key, lang)}</dt>
                <dd>{text(fact.value, lang)}</dd>
              </div>
            ))}
          </dl>
          <Link className="arrow-link" to="/atelier" style={{ marginTop: "1.4rem" }}>
            {t.atelier} ↗
          </Link>
        </div>
        <div className="split-media">
          <img
            src={image(atelier.image)}
            alt={
              lang === "fa"
                ? "کارگاه خیاطی با پنجره‌های بلند و میز برش"
                : "Couture atelier with tall windows and a cutting table"
            }
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

function Promises({ lang }) {
  return (
    <section className="section" style={{ paddingBlock: "clamp(2rem,4vw,3.4rem)" }}>
      <div className="wrap promises">
        {config.promises.map((promise, i) => (
          <div className="promise" key={text(promise.title, "en")}>
            <span className="num">0{i + 1}</span>
            <h3>{text(promise.title, lang)}</h3>
            <p>{text(promise.body, lang)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function JournalTeaser({ lang }) {
  const t = words[lang];
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{t.journal}</span>
            <h2>{lang === "fa" ? "از کنار میز" : "Notes from the table"}</h2>
          </div>
          <Link className="arrow-link" to="/journal">
            {t.journal} ↗
          </Link>
        </div>
        <div className="journal-list">
          {config.journal.map((entry) => (
            <article className="journal-card" key={entry.id}>
              <Link to={`/journal/${entry.id}`}>
                <img
                  src={image(entry.image)}
                  alt={text(entry.title, lang)}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="journal-meta">
                <span>{displayDate(entry.date, lang)}</span>
                <span>
                  {entry.readTime} {t.minRead}
                </span>
              </div>
              <h3>
                <Link to={`/journal/${entry.id}`}>
                  {text(entry.title, lang)}
                </Link>
              </h3>
              <p className="muted">{text(entry.body, lang)}</p>
              <Link className="arrow-link" to={`/journal/${entry.id}`}>
                {t.readMore} ↗
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeBody({ lang }) {
  const { add, openBag } = useBag();
  const [note, setNote] = useState("");
  function onAdd(id) {
    add(id, 0, 1);
    setNote(words[lang].added);
    window.setTimeout(() => setNote(""), 2400);
  }
  return (
    <>
      <Hero lang={lang} />
      <Marquee lang={lang} />
      <Collections lang={lang} />
      <Featured lang={lang} onAdd={onAdd} />
      <Atelier lang={lang} />
      <Promises lang={lang} />
      <JournalTeaser lang={lang} />
      <Newsletter lang={lang} />
      {note && (
        <button className="added-toast" onClick={openBag}>
          {note} <span aria-hidden="true">→</span>
        </button>
      )}
      <p className="visually-hidden" role="status" aria-live="polite">
        {note}
      </p>
    </>
  );
}

export default function Home() {
  const [lang, setLang] = useLanguage();
  return (
    <Chrome lang={lang} setLang={setLang} validateBag={validateBag}>
      <HomeBody lang={lang} />
    </Chrome>
  );
}
