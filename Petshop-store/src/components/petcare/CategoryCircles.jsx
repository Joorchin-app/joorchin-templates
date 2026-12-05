import { CATEGORIES } from "@/content/petcare";
import { PetImage } from "./PetImage";

/**
 * Six circular category thumbnails inside a floating Pure White editorial card
 * overlapping the bottom edge of the hero.
 */
export function CategoryCircles({ onSelect }) {
  return (
    <section
      id="categories"
      aria-label="دسته‌بندی محصولات"
      className="relative z-20 mx-auto -mt-10 max-w-[1280px] px-4 sm:px-8"
    >
      <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-7">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelect(category.filter)}
              className="group flex flex-col items-center gap-2 rounded-lg text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-powder-blue"
            >
              <span className="flex size-20 items-center justify-center overflow-hidden rounded-full border border-light-outline-variant bg-light-surface-container p-1.5 transition-colors duration-150 group-hover:border-powder-blue sm:size-24">
                <PetImage
                  src={category.image}
                  alt={category.label}
                  className="size-full rounded-full object-cover"
                />
              </span>
              <span className="font-label text-[14px] leading-[20px] font-semibold text-light-on-surface transition-colors duration-150 group-hover:text-light-primary">
                {category.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryCircles;
