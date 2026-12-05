import { CATEGORIES } from "@/content/petcare";
import { PetImage } from "./PetImage";

/**
 * Six circular category thumbnails inside a floating card that overlaps the
 * bottom edge of the hero (DESIGN.md §4.3). Selecting one filters the grid.
 */
export function CategoryCircles({ onSelect }) {
  return (
    <section id="categories" aria-label="دسته‌بندی محصولات" className="relative z-10 -mt-16 sm:-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-cream-300 bg-cream-50 p-5 shadow-soft sm:p-7">
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-6 sm:gap-6">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelect(category.filter)}
                className="group flex flex-col items-center gap-3 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
              >
                <span className="size-20 overflow-hidden rounded-full border-4 border-white bg-cream-200 shadow-card transition-[transform,border-color] duration-200 group-hover:-translate-y-1 group-hover:border-orange-light sm:size-24 lg:size-28">
                  <PetImage
                    src={category.image}
                    alt={category.label}
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span className="text-center text-xs font-bold text-ink transition-colors group-hover:text-orange-ink sm:text-sm">
                  {category.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoryCircles;
