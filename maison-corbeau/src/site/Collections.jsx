import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import config from "./config.json";
import Chrome from "./Chrome";
import { useBag, useLanguage } from "./state";
import ProductCard from "./ProductCard";
import { Newsletter } from "./Newsletter";
import { text, validateBag, words } from "./shared";

function CollectionsBody({ lang }) {
  const t = words[lang];
  const { add, openBag } = useBag();
  return (
    <>
      <div className="wrap page-head">
        <nav className="breadcrumbs" aria-label={t.collections}>
          <Link to="/">{t.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{t.collections}</span>
        </nav>
        <h1>{lang === "fa" ? "مجموعه‌ها" : "The collections"}</h1>
        <p className="lead">
          {lang === "fa"
            ? "سه لایه: پوشاک بیرونی، پیراهن‌ها و خیاطی. هر لایه از پارچه‌ای طبیعی و برشی آرام ساخته شده است."
            : "Three layers — outerwear, dresses and tailoring. Each built from natural cloth and a quiet line."}
        </p>
      </div>

      {config.collections.map((collection, index) => {
        const items = config.products.filter(
          (p) => p.collection === collection.id,
        );
        return (
          <section className="section" key={collection.id} id={collection.id}>
            <div className="wrap">
              <div className="split" style={{ marginBottom: "2.4rem" }}>
                <div className="split-media">
                  <img
                    src={image(collection.image)}
                    alt={text(collection.title, lang)}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>
                <div className="split-copy">
                  <span className="eyebrow eyebrow-accent">
                    0{index + 1} — {items.length} {t.results}
                  </span>
                  <h2>{text(collection.title, lang)}</h2>
                  <p className="copy-block">{text(collection.body, lang)}</p>
                  <Link
                    className="arrow-link"
                    to={`/shop?collection=${collection.id}`}
                    style={{ marginTop: "1.2rem" }}
                  >
                    {t.shop} ↗
                  </Link>
                </div>
              </div>
              <div className="grid">
                {items.map((card) => (
                  <ProductCard
                    key={card.id}
                    card={card}
                    lang={lang}
                    onAdd={(id) => {
                      add(id, 0, 1);
                      openBag();
                    }}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <Newsletter lang={lang} />
    </>
  );
}

export default function Collections() {
  const [lang, setLang] = useLanguage();
  return (
    <Chrome lang={lang} setLang={setLang} validateBag={validateBag}>
      <CollectionsBody lang={lang} />
    </Chrome>
  );
}
