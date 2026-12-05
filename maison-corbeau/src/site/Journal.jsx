import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import config from "./config.json";
import Chrome from "./Chrome";
import { useLanguage } from "./state";
import { Newsletter } from "./Newsletter";
import { displayDate, text, validateBag, words } from "./shared";

function JournalBody({ lang }) {
  const t = words[lang];
  return (
    <>
      <div className="wrap page-head">
        <nav className="breadcrumbs" aria-label={t.journal}>
          <Link to="/">{t.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{t.journal}</span>
        </nav>
        <h1>{lang === "fa" ? "ژورنال" : "The journal"}</h1>
        <p className="lead">
          {lang === "fa"
            ? "یادداشت‌هایی از کنار میز برش: پارچه، الگو و پرو."
            : "Notes from the cutting table — cloth, pattern and fitting."}
        </p>
      </div>

      <section className="section">
        <div className="wrap journal-list">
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
                <Link to={`/journal/${entry.id}`}>{text(entry.title, lang)}</Link>
              </h3>
              <p className="muted">{text(entry.body, lang)}</p>
              <Link className="arrow-link" to={`/journal/${entry.id}`}>
                {t.readMore} ↗
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Newsletter lang={lang} />
    </>
  );
}

export default function Journal() {
  const [lang, setLang] = useLanguage();
  return (
    <Chrome lang={lang} setLang={setLang} validateBag={validateBag}>
      <JournalBody lang={lang} />
    </Chrome>
  );
}
