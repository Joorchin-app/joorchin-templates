import { TESTIMONIALS } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { SectionHeading } from "./SectionHeading";

/**
 * Customer testimonials: Pure White editorial cards with overlapping circular
 * avatars framed in alternating Powder Blue and Blush Pink borders.
 */
export function Testimonials() {
  return (
    <section aria-label="نظرات مشتریان" className="mx-auto max-w-[1280px] px-4 pb-10 sm:px-8 sm:pb-16">
      <div className="mb-12 text-center">
        <SectionHeading title="رضایت مشتریان ما" />
      </div>

      <div className="grid grid-cols-1 gap-8 pt-4 md:grid-cols-3">
        {TESTIMONIALS.map((item, idx) => (
          <figure
            key={item.id}
            className="relative flex h-full flex-col rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-6 pt-12 text-center"
          >
            <span
              className={
                idx % 2 === 1
                  ? "absolute -top-8 start-1/2 size-16 -translate-x-1/2 overflow-hidden rounded-full border-2 border-blush-pink bg-light-surface-container"
                  : "absolute -top-8 start-1/2 size-16 -translate-x-1/2 overflow-hidden rounded-full border-2 border-powder-blue bg-light-surface-container"
              }
            >
              <PetImage src={item.avatar} alt={item.name} className="size-full object-cover" />
            </span>

            <figcaption>
              <span className="block font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
                {item.name}
              </span>
              <span className="mt-0.5 block font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                {item.role}
              </span>
            </figcaption>

            <blockquote className="mt-3 flex-1 font-body text-[14px] leading-[22px] text-light-on-surface-variant">
              «{item.quote}»
            </blockquote>

            <div
              className="mt-3 font-title text-[16px] tracking-widest text-light-primary tabular-nums"
              aria-label="امتیاز ۵ از ۵"
            >
              ★★★★★
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
