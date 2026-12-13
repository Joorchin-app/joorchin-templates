import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { ARTICLES, MAGAZINE_ROUTES } from "@/content/petcare";
import { PetImage } from "./PetImage";

/**
 * Latest health-magazine articles: editorial photo cards with a floating
 * Pure White title box overlapping the bottom edge.
 */
export function Articles() {
  return (
    <section id="magazine" className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-10 sm:px-8 sm:pb-16">
      <div className="mb-8 text-center">
        <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-light-on-surface sm:text-[34px] sm:leading-[40px]">
          جدیدترین مقالات
        </h2>
        <p className="mt-1 font-body text-[14px] leading-[22px] text-light-on-surface-variant">
          نکات علمی نگهداری، تغذیه و تربیت حیوانات خانگی
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {ARTICLES.slice(0, 3).map((article) => (
          <article key={article.id} className="group relative pb-6">
            <Link to={MAGAZINE_ROUTES.article(article.slug)} className="block">
              <div className="h-56 overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container">
                <PetImage src={article.image} alt={article.title} className="size-full object-cover" />
              </div>
              <div className="absolute inset-x-4 bottom-0 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 text-center transition-colors duration-150 group-hover:border-powder-blue">
                <h3 className="line-clamp-2 font-label text-[14px] leading-[20px] font-semibold text-light-on-surface transition-colors duration-150 group-hover:text-light-primary">
                  {article.title}
                </h3>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          to={MAGAZINE_ROUTES.index}
          className="inline-flex items-center gap-2 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-6 py-2.5 font-label text-[14px] font-semibold text-light-on-surface transition-colors duration-150 hover:border-powder-blue hover:text-light-primary"
        >
          <span>همه مقالات مجله سلامت</span>
          <ArrowLeft aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  );
}

export default Articles;
