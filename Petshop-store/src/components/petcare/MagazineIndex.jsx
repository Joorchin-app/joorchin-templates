import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Clock, PawPrint, Search } from "lucide-react";
import { ARTICLES, ARTICLE_CATEGORIES, MAGAZINE, MAGAZINE_ROUTES } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { PetImage } from "./PetImage";
import { SectionHeading } from "./SectionHeading";
import { toFa } from "./format";

/** Persian digits for "۳ مقاله". */
const countLabel = (value) => `${toFa(value)} مقاله`;

const FEATURED = ARTICLES[0];
const REST = ARTICLES.slice(1);

/**
 * Magazine index (DESIGN.md §4.10 styling, widened to a full page):
 * featured story, category chips, search, and a three-column article grid whose
 * titles sit in the same floating white pill the landing page uses.
 */
export function MagazineIndex() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const articles = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return REST.filter((article) => {
      const inCategory = category === "all" || article.category === category;
      if (!inCategory) return false;
      if (!needle) return true;
      return `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(needle);
    });
  }, [category, query]);

  return (
    <>
      <section aria-label="مجله سلامت" className="hero-warm-bg relative overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-14">
        <PawPrint
          aria-hidden
          strokeWidth={1.25}
          className="pet-doodle top-8 start-[8%] size-16 -rotate-12 sm:size-20"
        />
        <PawPrint
          aria-hidden
          strokeWidth={1.25}
          className="pet-doodle bottom-6 end-[12%] size-12 rotate-12 sm:size-16"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-bold text-orange-ink shadow-soft">
                <PawPrint aria-hidden className="size-3.5 fill-orange text-orange" />
                {MAGAZINE.heroTitle}
              </span>
              <h1 className="mt-4 text-3xl leading-[1.25] font-black text-ink sm:text-4xl lg:text-[42px]">
                {MAGAZINE.title}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">{MAGAZINE.description}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <label htmlFor="magazine-search" className="sr-only">
                  جستجو در مقالات
                </label>
                <div className="relative w-full max-w-sm">
                  <Search
                    aria-hidden
                    className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted"
                  />
                  <input
                    id="magazine-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="جستجو در مقالات مجله..."
                    className="h-12 w-full rounded-full border border-cream-300 bg-white ps-11 pe-4 text-sm text-ink shadow-soft placeholder:text-muted focus:border-orange focus:ring-2 focus:ring-orange/30 focus:outline-none"
                  />
                </div>
                <span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold text-ink">
                  {countLabel(articles.length + (category === "all" && !query.trim() ? 1 : 0))}

                </span>
              </div>
            </div>

            <FeaturedCard article={FEATURED} />
          </div>
        </div>
      </section>

      <section aria-labelledby="magazine-list" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="magazine-list" className="text-2xl font-black text-ink sm:text-[28px]">
              همه مقالات
            </h2>

            <div role="tablist" aria-label="دسته‌بندی مقالات" className="flex flex-wrap gap-2">
              {ARTICLE_CATEGORIES.map((tab) => {
                const active = tab.id === category;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={cn(
                      "h-10 rounded-full px-4 text-sm font-bold transition-colors",
                      active
                        ? "bg-orange text-ink shadow-glow"
                        : "border border-cream-300 bg-white text-muted hover:border-orange hover:text-ink",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {articles.length ? (
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-cream-300 bg-white p-10 text-center">
              <p className="text-sm font-bold text-ink">{MAGAZINE.emptyState}</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
                className="mt-4 inline-flex h-10 items-center rounded-full bg-orange-light px-5 text-sm font-black text-orange-ink transition-colors hover:bg-orange hover:text-ink"
              >
                نمایش همه مقالات
              </button>
            </div>
          )}
        </div>
      </section>

      <section aria-label="مقالات پیشنهادی" className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] border border-cream-300 bg-cream-50 p-6 shadow-soft sm:p-10">
            <SectionHeading
              title="از کجا شروع کنیم؟"
              subtitle="اگر تازه با ما آشنا شده‌اید، این سه مقاله پرخواننده‌ترین‌های مجله‌اند."
            />
            <ul className="mx-auto mt-8 grid max-w-4xl gap-3">
              {[ARTICLES[0], ARTICLES[2], ARTICLES[3]].map((article, index) => (
                <li key={article.slug}>
                  <Link
                    to={MAGAZINE_ROUTES.article(article.slug)}
                    className="group flex items-center gap-4 rounded-2xl border border-cream-300 bg-white px-4 py-3 transition-colors hover:border-orange"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange-light text-sm font-black text-orange-ink">
                      {toFa(index + 1)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-black text-ink">{article.title}</span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {article.category} · {article.readTime}
                      </span>
                    </span>
                    <ArrowLeft
                      aria-hidden
                      className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-orange-ink"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function FeaturedCard({ article }) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-cream-300 bg-white shadow-card">
      <div className="relative">
        <PetImage
          src={article.image}
          alt={article.imageAlt}
          eager
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 end-4 rounded-full bg-orange px-3 py-1 text-xs font-black text-ink shadow-glow">
          مقاله ویژه
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="rounded-full bg-orange-light px-3 py-1 font-bold text-orange-ink">{article.category}</span>
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden className="size-3.5" />
            {article.readTime}
          </span>
        </div>
        <h2 className="mt-3 text-xl leading-8 font-black text-ink sm:text-2xl">{article.title}</h2>
        <p className="mt-2 text-sm leading-7 text-muted">{article.excerpt}</p>
        <Link
          to={MAGAZINE_ROUTES.article(article.slug)}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-black text-ink shadow-glow transition-transform hover:-translate-y-0.5"
        >
          {MAGAZINE.readMore}
          <ArrowLeft aria-hidden className="size-4" />
        </Link>
      </div>
    </article>
  );
}

function ArticleCard({ article }) {
  return (
    <article className="group">
      <Link to={MAGAZINE_ROUTES.article(article.slug)} className="block">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-cream-300 bg-cream-200 shadow-card">
            <PetImage
              src={article.image}
              alt={article.imageAlt}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="absolute inset-x-4 -bottom-5 rounded-full border border-cream-300 bg-white px-4 py-3 text-center text-sm leading-6 font-black text-ink shadow-soft transition-colors group-hover:border-orange sm:text-base">
            {article.title}
          </h3>
        </div>
        <div className="mt-9 flex items-center justify-center gap-3 text-xs text-muted">
          <span className="rounded-full bg-orange-light px-3 py-1 font-bold text-orange-ink">{article.category}</span>
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden className="size-3.5" />
            {article.readTime}
          </span>
        </div>
        <p className="mt-3 line-clamp-2 text-center text-xs leading-6 text-muted">{article.excerpt}</p>
      </Link>
    </article>
  );
}

export default MagazineIndex;
