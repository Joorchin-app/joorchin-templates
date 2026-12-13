import { useParams } from "react-router-dom";
import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { articleJsonLd, breadcrumbJsonLd } from "@/seo/jsonld";
import { SiteShell } from "@/components/petcare/SiteShell";
import { MagazineArticle } from "@/components/petcare/MagazineArticle";
import { ARTICLES, BRAND, ROUTES } from "@/content/petcare";

/**
 * `/articles/:slug` — one magazine article.
 * An unknown slug renders the not-found panel inside the article component
 * (with a link back), so a stale link never shows a blank page.
 */
export default function Article() {
  const { slug } = useParams();
  const article = ARTICLES.find((row) => row.slug === slug) || null;

  return (
    <SiteShell>
      {() => (
        <>
          {article ? (
            <>
              <SeoHead
                title={`${article.title} | ${BRAND.name}`}
                description={article.excerpt}
                ogImage={article.image}
              />
              <JsonLd
                data={articleJsonLd(
                  {
                    title: article.title,
                    excerpt: article.excerpt,
                    image: article.image,
                    publishedAt: article.publishedAt,
                  },
                  { publisher: BRAND.name, url: ROUTES.article(article.slug) },
                )}
              />
              <JsonLd
                data={breadcrumbJsonLd([
                  { name: "خانه", url: ROUTES.home },
                  { name: "مجله سلامت", url: ROUTES.articles },
                  { name: article.title },
                ])}
              />
            </>
          ) : (
            <SeoHead
              title={`مقاله پیدا نشد | ${BRAND.name}`}
              description="این مقاله در مجله سلامت پتی‌پا وجود ندارد."
            />
          )}

          <main id="main">
            <MagazineArticle article={article} />
          </main>
        </>
      )}
    </SiteShell>
  );
}
