import config from "./config.json";
import NewsletterForm from "./NewsletterForm";
import { text, words } from "./shared";

export function Newsletter({ lang }) {
  const t = words[lang];
  return (
    <section className="newsletter" id="newsletter">
      <div className="wrap newsletter-grid">
        <div>
          <span className="eyebrow">{t.newsletterLabel}</span>
          <h2>{text(config.newsletter.title, lang)}</h2>
          <p>{text(config.newsletter.body, lang)}</p>
        </div>
        <NewsletterForm lang={lang} />
      </div>
    </section>
  );
}

export default Newsletter;
