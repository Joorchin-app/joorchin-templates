import { Clock } from "lucide-react";
import { ARTICLES } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { SectionHeading } from "./SectionHeading";

/**
 * Latest health-magazine articles (DESIGN.md §4.10): image cards whose title
 * sits in a floating white pill overlapping the bottom edge of the photo.
 */
export function Articles() {
  return (
    <section id="magazine" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="تازه‌ترین مقالات مجله سلامت" subtitle="راهنمایی‌های کوتاه برای زندگی بهتر با دوست پشمالو" />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {ARTICLES.map((article) => (
            <article key={article.id} className="group">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-cream-300 bg-cream-200 shadow-card">
                  <PetImage
                    src={article.image}
                    alt={article.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="absolute inset-x-4 -bottom-5 rounded-full border border-cream-300 bg-white px-4 py-3 text-center text-sm leading-6 font-black text-ink shadow-soft sm:text-base">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Articles;
