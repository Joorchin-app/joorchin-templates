import { Link } from "react-router-dom";
import { SeoHead } from "@/seo/SeoHead";
import Chrome, { ContactChannels, useLanguage } from "./Chrome";
import { text, words } from "./shared";
import config from "./config.json";

export default function About() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];

  return (
    <Chrome>
      <SeoHead
        title={`${t.about} — ${text(config.brand, lang)}`}
        description={text(config.intro, lang)}
      />
      <main id="main">
        <section className="page-head">
          <span className="eyebrow">{t.about}</span>
          <h1>{t.aboutTitle}</h1>
          <p className="lead">{t.aboutBody}</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/catalog">
              {t.shopNow}
            </Link>
          </div>
        </section>

        <section className="collection">
          <div className="section-heading">
            <h2>{t.aboutValues}</h2>
          </div>
          <div className="promise-grid">
            {config.promises.map((promise) => (
              <article key={promise.id} className="promise-card">
                <h3>{text(promise.title, lang)}</h3>
                <p>{text(promise.body, lang)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="collection">
          <div className="section-heading">
            <h2>{t.categories}</h2>
          </div>
          <div className="chip-row">
            {config.categories.map((category) => (
              <Link
                key={category.id}
                className="chip"
                to={`/categories/${category.id}`}
              >
                {text(category.title, lang)}
              </Link>
            ))}
          </div>
        </section>

        <section className="contact-band" id="contact">
          <div>
            <h2>{t.contact}</h2>
            <p className="lead">{t.contactNote}</p>
          </div>
          <ContactChannels placement="about" lang={lang} />
        </section>
      </main>
    </Chrome>
  );
}
