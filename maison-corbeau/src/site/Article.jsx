import { Link, useParams } from "react-router-dom";
import { image } from "@/lib/images";
import config from "./config.json";
import Chrome from "./Chrome";
import { useLanguage } from "./state";
import { Newsletter } from "./Newsletter";
import { displayDate, text, validateBag, words } from "./shared";

function ArticleBody({ lang, slug }) {
  const t = words[lang];
  const entry = config.journal.find((e) => e.id === slug);
  if (!entry) {
    return (
      <div className="wrap page-head">
        <h1>{lang === "fa" ? "این یادداشت پیدا نشد" : "This note was not found"}</h1>
        <Link className="btn" to="/journal" style={{ marginTop: "1.6rem" }}>
          {t.journal}
        </Link>
      </div>
    );
  }
  return (
    <>
      <div className="wrap breadcrumbs">
        <Link to="/">{t.home}</Link>
        <span aria-hidden="true">/</span>
        <Link to="/journal">{t.journal}</Link>
        <span aria-hidden="true">/</span>
        <span>{text(entry.title, lang)}</span>
      </div>
      <article className="wrap">
        <div className="article-body">
          <div className="journal-meta">
            <span>{displayDate(entry.date, lang)}</span>
            <span>
              {entry.readTime} {t.minRead}
            </span>
          </div>
          <h1 style={{ margin: "0.8rem 0 1.2rem" }}>{text(entry.title, lang)}</h1>
          <p className="lead">{text(entry.body, lang)}</p>
          <figure className="article-media">
            <img
              src={image(entry.image)}
              alt={text(entry.title, lang)}
              fetchPriority="high"
            />
          </figure>
          <p>
            {lang === "fa"
              ? "هر قطعه با یک الگوی کاغذی شروع می‌شود که چند بار سنجاق و پرو می‌شود تا سرشانه درست بیفتد. پارچه‌ها در بچ‌های کوچک از کارگاه‌هایی می‌آیند که سال‌هاست با آن‌ها کار می‌کنیم."
              : "Every piece begins as a paper pattern, pinned and fitted until the shoulder falls correctly. Cloth comes in small runs from the mills we have worked with for years."}
          </p>
          <p>
            {lang === "fa"
              ? "این یادداشت متن نمونه‌ی قالب است؛ برای انتشار واقعی، محتوای تحریریه‌ی خود را جایگزین کنید."
              : "This note is illustrative template copy. Replace it with your own editorial before publishing."}
          </p>
          <Link className="arrow-link" to="/journal" style={{ marginTop: "1.4rem" }}>
            ← {t.journal}
          </Link>
        </div>
      </article>
      <Newsletter lang={lang} />
    </>
  );
}

export default function Article({ slug: slugProp }) {
  const [lang, setLang] = useLanguage();
  const params = useParams();
  const slug = slugProp ?? params.slug;
  return (
    <Chrome lang={lang} setLang={setLang} validateBag={validateBag}>
      <ArticleBody lang={lang} slug={slug} />
    </Chrome>
  );
}
