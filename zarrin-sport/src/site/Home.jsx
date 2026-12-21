import { Link } from "react-router-dom";
import { APP_ID } from "@/api/joorchin";
import { addToCart, useProducts } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import { SeoHead } from "@/seo/SeoHead";
import { organizationJsonLd } from "@/seo/jsonld";
import { JsonLd } from "@/seo/EntitySeo";
import Chrome, { ContactChannels, useLanguage } from "./Chrome";
import ProductCard from "./ProductCard";
import { ModeSwitch } from "./Shop";
import { useBag, useShopMode } from "./state";
import { text, words } from "./shared";
import config from "./config.json";

const PROMISE_ICONS = {
  truck: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7z" />
      <circle cx="7" cy="18.5" r="1.8" />
      <circle cx="17" cy="18.5" r="1.8" />
    </svg>
  ),
  shield: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 2.8v5.4c0 4.4-2.8 7.6-7 9.3-4.2-1.7-7-4.9-7-9.3V5.8z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </svg>
  ),
  refresh: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 4v4h-4" />
    </svg>
  ),
  chat: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6a.6.6 0 0 1-1-.45V16A2.5 2.5 0 0 1 4 13.5z" />
    </svg>
  ),
};

export default function Home() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const { add } = useBag();
  const configured = Boolean(APP_ID?.trim());
  const [mode, setMode] = useShopMode(configured);
  const live = mode === "live" && configured;

  const liveProducts = useProducts(
    { sort: "-created_at", limit: 8 },
    { enabled: live },
  );

  const featured = live
    ? Array.from(liveProducts.data || [])
    : config.products.slice(0, 8);

  function addDemo(card) {
    add(card.id, 0, 1);
  }

  return (
    <Chrome>
      <SeoHead
        title={`${text(config.brand, lang)} — ${text(config.tagline, lang)}`}
        description={text(config.intro, lang)}
      />
      <JsonLd
        data={organizationJsonLd({
          name: text(config.brand, lang),
          description: text(config.intro, lang),
        })}
      />
      <main id="main">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">{t.preview}</span>
            <h1>{text(config.title, lang)}</h1>
            <p className="lead">{text(config.intro, lang)}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/catalog">
                {t.shopNow}
              </Link>
              <a className="btn btn-ghost" href="#categories">
                {t.seeCategories}
              </a>
            </div>
            <ul className="hero-ticks">
              {config.promises.map((promise) => (
                <li key={promise.id}>{text(promise.title, lang)}</li>
              ))}
            </ul>
          </div>
          <figure className="hero-media">
            <img
              src={image("hero", { width: 1200, format: "webp" })}
              alt={text(config.title, lang)}
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="collection" id="categories">
          <div className="section-heading">
            <h2>{t.categories}</h2>
            <Link className="text-link" to="/catalog">
              {t.viewAll}
            </Link>
          </div>
          <div className="category-grid">
            {config.categories.map((category) => (
              <Link
                key={category.id}
                className="category-tile"
                to={`/categories/${category.id}`}
              >
                <img
                  src={image(category.image, { width: 640, format: "webp" })}
                  alt={text(category.title, lang)}
                  loading="lazy"
                  decoding="async"
                />
                <div className="category-body">
                  <h3>{text(category.title, lang)}</h3>
                  <p>{text(category.body, lang)}</p>
                  <span className="text-link">{t.details}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="collection" id="featured">
          <div className="section-heading">
            <h2>{t.featured}</h2>
            <ModeSwitch
              mode={mode}
              setMode={setMode}
              configured={configured}
              lang={lang}
            />
          </div>
          <p className="notice">{live ? t.liveHint : t.demoHint}</p>
          {live && liveProducts.isLoading && <p role="status">{t.loading}</p>}
          {live && liveProducts.isError && (
            <p className="notice error">
              {liveProducts.error?.message || t.error}{" "}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => liveProducts.refetch()}
              >
                {t.retry}
              </button>
            </p>
          )}
          {live && !liveProducts.isLoading && !liveProducts.isError && featured.length === 0 && (
            <p className="notice">{t.empty}</p>
          )}
          <div className="card-grid">
            {featured.map((card) => (
              <ProductCard
                key={live ? card._id || card.id : card.id}
                card={card}
                lang={lang}
                live={live}
                onAdd={live ? undefined : addDemo}
              />
            ))}
          </div>
          <div className="section-cta">
            <Link className="btn btn-primary" to="/catalog">
              {t.viewAll}
            </Link>
          </div>
        </section>

        <section className="promises">
          <div className="section-heading">
            <h2>{t.whyUs}</h2>
          </div>
          <div className="promise-grid">
            {config.promises.map((promise) => (
              <article key={promise.id} className="promise-card">
                <span className="promise-icon" aria-hidden="true">
                  {PROMISE_ICONS[promise.icon]}
                </span>
                <h3>{text(promise.title, lang)}</h3>
                <p>{text(promise.body, lang)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-band" id="contact">
          <div>
            <h2>{t.contact}</h2>
            <p className="lead">{t.contactNote}</p>
          </div>
          <ContactChannels placement="contact" lang={lang} />
        </section>
      </main>
    </Chrome>
  );
}
