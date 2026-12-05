import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import config from "./config.json";
import Chrome from "./Chrome";
import { useLanguage } from "./state";
import { Newsletter } from "./Newsletter";
import { text, validateBag, words } from "./shared";

function AtelierBody({ lang }) {
  const t = words[lang];
  const atelier = config.atelier;
  return (
    <>
      <div className="wrap page-head">
        <nav className="breadcrumbs" aria-label={t.atelier}>
          <Link to="/">{t.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{t.atelier}</span>
        </nav>
        <h1>{lang === "fa" ? "آتلیه" : "The atelier"}</h1>
        <p className="lead">
          {lang === "fa"
            ? "اتاقی در منطقه‌ی یازدهم پاریس، با یک میز بلند و شش جفت دست."
            : "A room in the 11th, one long table and six pairs of hands."}
        </p>
      </div>

      <section className="section">
        <div className="wrap split">
          <div className="split-media">
            <img
              src={image(atelier.image)}
              alt={
                lang === "fa"
                  ? "درون آتلیه با پنجره‌های بلند و مانکن‌های پارچه‌ای"
                  : "Inside the atelier with tall windows and calico dress forms"
              }
              fetchPriority="high"
            />
          </div>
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
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <dl className="facts" style={{ borderTop: 0, marginTop: 0 }}>
            <div>
              <dt>{t.contact}</dt>
              <dd>
                {lang === "fa"
                  ? "این نشانی نمونه است؛ پیش از انتشار اطلاعات واقعی تماس را جایگزین کنید."
                  : "This is placeholder contact copy. Replace it with verified details before publishing."}
              </dd>
            </div>
            <div id="policies">
              <dt>{t.policies}</dt>
              <dd>{t.policyBody}</dd>
            </div>
          </dl>
        </div>
      </section>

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

      <section className="section">
        <div className="wrap split">
          <div className="split-copy">
            <span className="eyebrow eyebrow-accent">{t.tone}</span>
            <h2>
              {lang === "fa"
                ? "این آتلیه نمایشی است."
                : "This atelier is a demonstration."}
            </h2>
            <p className="copy-block">{t.footerNote}</p>
            <Link className="btn" to="/shop" style={{ marginTop: "1.4rem" }}>
              {t.shop}
            </Link>
          </div>
          <div className="split-media">
            <img
              src={image("atelier-detail")}
              alt={
                lang === "fa"
                  ? "دست‌های خیاط روی الگوی کاغذی"
                  : "A tailor's hands pinning a paper pattern"
              }
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <Newsletter lang={lang} />
    </>
  );
}

export default function Atelier() {
  const [lang, setLang] = useLanguage();
  return (
    <Chrome lang={lang} setLang={setLang} validateBag={validateBag}>
      <AtelierBody lang={lang} />
    </Chrome>
  );
}
