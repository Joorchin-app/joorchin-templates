import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { SectionHeading } from "./SectionHeading";

/**
 * Customer testimonials (DESIGN.md §4.9): review cards whose circular avatars
 * overlap the top border, each with a five-star rating.
 */
export function Testimonials() {
  return (
    <section aria-label="نظرات مشتریان" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="مشتریان درباره پت‌کر چه می‌گویند" subtitle="تجربه واقعی سرپرست‌های مهربان" />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="relative flex h-full flex-col rounded-3xl border border-cream-300 bg-cream-50 px-6 pt-14 pb-6 shadow-soft"
            >
              <span className="absolute -top-9 start-1/2 size-18 -translate-x-1/2 overflow-hidden rounded-full border-4 border-white bg-cream-200 shadow-card">
                <PetImage src={item.avatar} alt={item.name} className="size-full object-cover" />
              </span>

              <div className="flex items-center justify-center gap-1 text-orange" aria-label="امتیاز ۵ از ۵">
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star key={index} aria-hidden className="size-4 fill-orange text-orange" />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-center text-sm leading-7 text-ink">{item.quote}</blockquote>

              <figcaption className="mt-5 text-center">
                <span className="block text-base font-black text-ink">{item.name}</span>
                <span className="mt-1 block text-xs text-muted">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
