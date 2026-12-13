import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, Quote } from "lucide-react";
import { ARTICLES, MAGAZINE, MAGAZINE_ROUTES } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { toFa } from "./format";

/** Slug headings ("what-to-look-for") become stable anchors for the contents list. */
const anchorId = (text, index) =>
  `section-${index}-${String(text)
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 40)}`;

function BodyBlock({ block, index }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={anchorId(block.text, index)} className="mt-10 scroll-mt-28 text-xl font-black text-ink sm:text-2xl">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul className="mt-4 grid gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-ink/90 sm:text-base">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orange" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "note":
      return (
        <aside className="mt-6 rounded-2xl border border-orange/40 bg-orange-light/60 p-4 text-sm leading-7 text-ink sm:text-base">
          <span className="mb-1 block text-xs font-black text-orange-ink">نکته پتی‌پا</span>
          {block.text}
        </aside>
      );
    case "quote":
      return (
        <blockquote className="mt-8 rounded-3xl border border-cream-300 bg-cream-50 p-5 sm:p-6">
          <Quote aria-hidden className="size-6 text-orange" />
          <p className="mt-2 text-base leading-8 font-bold text-ink sm:text-lg">{block.text}</p>
        </blockquote>
      );
    default:
      return <p className="mt-4 text-sm leading-8 text-ink/90 sm:text-base">{block.text}</p>;
  }
}

/**
 * One magazine article (`/articles/:slug`) — hero image, reading column with
 * anchored sub-headings, FAQ, related products, related articles and the footer
 * disclaimer. Unknown slugs render a friendly not-found panel with a link back.
 */
export function MagazineArticle({ article }) {
  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-black text-ink">این مقاله پیدا نشد</h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          ممکن است نشانی را اشتباه وارد کرده باشید یا مقاله جابه‌جا شده باشد.
        </p>
        <Link
          to={MAGAZINE_ROUTES.index}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-black text-ink shadow-glow"
        >
          <ArrowRight aria-hidden className="size-4" />
          {MAGAZINE.backToMagazine}
        </Link>
      </section>
    );
  }

  const headings = article.body
    .map((block, index) => (block.type === "h2" ? { ...block, id: anchorId(block.text, index) } : null))
    .filter(Boolean);

  const related = (article.related || [])
    .map((slug) => ARTICLES.find((row) => row.slug === slug))
    .filter(Boolean);

  const index = ARTICLES.findIndex((row) => row.slug === article.slug);
  const previous = ARTICLES[(index - 1 + ARTICLES.length) % ARTICLES.length];
  const next = ARTICLES[(index + 1) % ARTICLES.length];

  return (
    <article className="pb-16">
      <header className="hero-warm-bg relative overflow-hidden pb-10 pt-10 sm:pb-12 sm:pt-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-full bg-white/80 px-3 py-1 font-bold text-orange-ink shadow-soft">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock aria-hidden className="size-3.5" />
              {article.readTime}
            </span>
            <span aria-hidden>•</span>
            <span>انتشار: {article.publishedAt}</span>
          </div>

          <h1 className="mt-4 text-3xl leading-[1.3] font-black text-ink sm:text-4xl lg:text-[42px]">{article.title}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-8 text-muted sm:text-base">{article.excerpt}</p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="-mt-2 overflow-hidden rounded-[2rem] border border-cream-300 bg-cream-200 shadow-card">
          <PetImage
            src={article.image}
            alt={article.imageAlt}
            eager
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_16rem] lg:items-start">
          <div className="text-ink">
            {article.body.map((block, index) => (
              <BodyBlock key={`${block.type}-${index}`} block={block} index={index} />
            ))}

            {article.faq?.length ? (
              <section aria-labelledby="article-faq" className="mt-12">
                <h2 id="article-faq" className="text-xl font-black text-ink sm:text-2xl">
                  {MAGAZINE.faqTitle}
                </h2>
                <div className="mt-4 grid gap-3">
                  {article.faq.map((row) => (
                    <details
                      key={row.question}
                      className="group rounded-2xl border border-cream-300 bg-cream-50 p-4 open:shadow-soft"
                    >
                      <summary className="cursor-pointer list-none text-sm font-black text-ink marker:hidden">
                        <span className="flex items-center justify-between gap-3">
                          {row.question}
                          <span
                            aria-hidden
                            className="grid size-6 shrink-0 place-items-center rounded-full bg-orange-light text-orange-ink transition-transform group-open:rotate-45"
                          >
                            +
                          </span>
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-7 text-muted">{row.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <p className="mt-10 rounded-2xl border border-cream-300 bg-white p-4 text-xs leading-6 text-muted">
              {MAGAZINE.disclaimer}
            </p>

            <nav aria-label="مقاله‌های دیگر" className="mt-8 grid gap-3 sm:grid-cols-2">
              <Link
                to={MAGAZINE_ROUTES.article(previous.slug)}
                className="group rounded-2xl border border-cream-300 bg-cream-50 p-4 transition-colors hover:border-orange"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted">
                  <ArrowRight aria-hidden className="size-3.5" />
                  مقاله قبلی
                </span>
                <span className="mt-1.5 block text-sm font-black text-ink">{previous.title}</span>
              </Link>
              <Link
                to={MAGAZINE_ROUTES.article(next.slug)}
                className="group rounded-2xl border border-cream-300 bg-cream-50 p-4 text-end transition-colors hover:border-orange"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted">
                  مقاله بعدی
                  <ArrowLeft aria-hidden className="size-3.5" />
                </span>
                <span className="mt-1.5 block text-sm font-black text-ink">{next.title}</span>
              </Link>
            </nav>
          </div>

          <aside className="lg:sticky lg:top-28">
            {headings.length ? (
              <div className="rounded-3xl border border-cream-300 bg-cream-50 p-5">
                <h2 className="text-sm font-black text-ink">{MAGAZINE.contentsTitle}</h2>
                <ul className="mt-3 grid gap-2">
                  {headings.map((heading) => (
                    <li key={heading.id}>
                      <a
                        href={`#${heading.id}`}
                        className="text-xs leading-6 text-muted transition-colors hover:text-orange-ink"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Link
              to={MAGAZINE_ROUTES.index}
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-cream-300 bg-white text-sm font-bold text-ink transition-colors hover:border-orange hover:text-orange-ink"
            >
              <ArrowRight aria-hidden className="size-4" />
              {MAGAZINE.backToMagazine}
            </Link>
          </aside>
        </div>

        {related.length ? (
          <section aria-labelledby="related-articles" className="mt-14">
            <h2 id="related-articles" className="text-xl font-black text-ink sm:text-2xl">
              {MAGAZINE.relatedTitle}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {related.map((row) => (
                <Link
                  key={row.slug}
                  to={MAGAZINE_ROUTES.article(row.slug)}
                  className="group flex gap-4 rounded-3xl border border-cream-300 bg-cream-50 p-3 transition-colors hover:border-orange"
                >
                  <PetImage
                    src={row.image}
                    alt={row.imageAlt}
                    className="size-24 shrink-0 rounded-2xl object-cover"
                  />
                  <span className="min-w-0">
                    <span className="text-xs font-bold text-orange-ink">{row.category}</span>
                    <span className="mt-1 block text-sm leading-6 font-black text-ink">{row.title}</span>
                    <span className="mt-1 block text-xs text-muted">{row.readTime}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <p className="mt-10 text-center text-xs text-muted">
          در مجله سلامت {toFa(ARTICLES.length)} مقاله کاربردی منتشر شده است.
        </p>
      </div>
    </article>
  );
}

export default MagazineArticle;
