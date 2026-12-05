import { useId, useMemo, useState } from "react";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import { NativeSelect } from "@/components/ui/select";
import { FOOD_FINDER } from "@/content/petcare";
import { PetImage } from "./PetImage";
import { SectionHeading } from "./SectionHeading";
import { formatPrice, toFa } from "./format";

const GOAL_KEYWORDS = {
  growth: ["growth", "puppy", "kitten", "رشد", "انرژی", "توله", "بچه‌گربه"],
  skin: ["skin", "coat", "omega", "پوست", "مو"],
  digest: ["digest", "grain", "sensitive", "گوارش", "حساس", "بدون غلات"],
  weight: ["weight", "light", "کنترل وزن", "تناسب", "کم‌چرب", "کم‌کالری"],
};

const roundToThousand = (value) => Math.round(value / 1000) * 1000;

/** Showcase bundle for the chosen pet / age / goal. */
function buildShowcaseBundle(pet, age, goal) {
  const bundle = FOOD_FINDER.bundles[pet]?.[goal] || FOOD_FINDER.bundles.dog.growth;
  const ageNote = FOOD_FINDER.ageNotes[age] || FOOD_FINDER.ageNotes.adult;
  const price = roundToThousand(bundle.basePrice * ageNote.priceFactor);
  return {
    id: `finder-${pet}-${age}-${goal}`,
    title: bundle.title,
    description: `${bundle.description} ${ageNote.note}`,
    contents: bundle.contents,
    image: bundle.image,
    price,
    compareAtPrice: roundToThousand(price * 1.2),
    currency: "IRT",
    badge: `${FOOD_FINDER.badge} برای ${FOOD_FINDER.petLabels[pet]} ${ageNote.label}`,
    cta: FOOD_FINDER.cta,
  };
}

/** Closest real product for the chosen pet / goal (server catalog). */
function findServerProduct(products, pet, goal) {
  const keywords = GOAL_KEYWORDS[goal] || [];
  const ofPet = products.filter((product) => product.groups.includes(pet));
  const haystack = (product) =>
    `${product.title} ${product.description} ${(product.tags || []).join(" ")}`.toLowerCase();
  return (
    ofPet.find((product) => keywords.some((word) => haystack(product).includes(word))) ||
    ofPet[0] ||
    null
  );
}

/** One labelled native `<select>` (kept native for mobile pickers + a11y). */
function FinderSelect({ step, label, value, onValueChange, options }) {
  const id = useId();
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-bold text-ink">
        <span className="grid size-7 place-items-center rounded-full bg-orange-light text-xs font-black text-orange-ink">
          {toFa(step)}
        </span>
        {label}
      </label>
      <NativeSelect
        id={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className="h-12 rounded-full border-cream-300 bg-white px-4 text-sm font-bold text-ink shadow-soft"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </NativeSelect>
    </div>
  );
}

/**
 * Smart Pet Food Finder (DESIGN.md §4.5): three dropdowns (pet type, age group,
 * nutritional goal) that update the recommended bundle — title, description,
 * image, price and an "add bundle to cart" button.
 *
 * With the showcase catalog it recommends a curated bundle. With the ecommerce
 * plugin installed it recommends the closest real product at its server price,
 * so a price is never invented for the store.
 */
export function FoodFinder({ catalog, onAdd, onChange }) {
  const [pet, setPet] = useState("dog");
  const [age, setAge] = useState("adult");
  const [goal, setGoal] = useState("growth");

  const recommendation = useMemo(() => {
    if (catalog.mode === "demo") return buildShowcaseBundle(pet, age, goal);
    const product = findServerProduct(catalog.products, pet, goal);
    if (!product) return null;
    const ageNote = FOOD_FINDER.ageNotes[age] || FOOD_FINDER.ageNotes.adult;
    return {
      ...product,
      contents: [],
      badge: `${FOOD_FINDER.badge} برای ${FOOD_FINDER.petLabels[pet]} ${ageNote.label}`,
      cta: "افزودن به سبد",
    };
  }, [catalog.mode, catalog.products, pet, age, goal]);

  function update(next) {
    const state = { pet, age, goal, ...next };
    if (next.pet) setPet(next.pet);
    if (next.age) setAge(next.age);
    if (next.goal) setGoal(next.goal);
    onChange?.(state);
  }

  return (
    <section id="finder" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] border border-cream-300 bg-cream-50 p-6 shadow-soft sm:p-10">
          <SectionHeading title={FOOD_FINDER.title} subtitle={FOOD_FINDER.subtitle} />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-5">
              {FOOD_FINDER.steps.map((step, index) => (
                <FinderSelect
                  key={step.id}
                  step={index + 1}
                  label={step.label}
                  value={step.id === "pet" ? pet : step.id === "age" ? age : goal}
                  onValueChange={(value) => update({ [step.id]: value })}
                  options={step.options}
                />
              ))}
            </div>

            <div className="lg:col-span-7">
              {recommendation ? (
                <div className="grid gap-6 rounded-[2rem] border border-cream-300 bg-white p-4 shadow-card sm:p-6 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-5">
                    <PetImage
                      src={recommendation.image}
                      alt={recommendation.title}
                      className="aspect-square w-full rounded-3xl object-cover"
                    />
                  </div>

                  <div className="flex flex-col gap-3 md:col-span-7">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-orange-light px-3 py-1 text-xs font-black text-orange-ink">
                      <Sparkles aria-hidden className="size-3.5" />
                      {recommendation.badge}
                    </span>

                    <h3 className="text-lg leading-snug font-black text-ink sm:text-xl">{recommendation.title}</h3>
                    <p className="text-sm leading-7 text-muted">{recommendation.description}</p>

                    {recommendation.contents.length ? (
                      <ul className="space-y-1.5">
                        {recommendation.contents.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm text-ink">
                            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-orange-light text-orange-ink">
                              <Check aria-hidden className="size-3" strokeWidth={3} />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="text-lg font-black text-sage sm:text-xl">
                          {formatPrice(recommendation)}
                        </span>
                        {recommendation.compareAtPrice > recommendation.price ? (
                          <span className="text-xs text-muted line-through">
                            {formatPrice({ price: recommendation.compareAtPrice, currency: recommendation.currency })}
                          </span>
                        ) : null}
                      </div>

                      <button
                        type="button"
                        onClick={() => onAdd(recommendation)}
                        className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-black text-ink shadow-glow transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-orange-dark"
                      >
                        <ShoppingBag aria-hidden className="size-4" />
                        {recommendation.cta}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-[2rem] border border-dashed border-cream-300 bg-white p-8 text-center">
                  <p className="text-sm font-bold text-ink">محصولی با این مشخصات در فروشگاه موجود نیست.</p>
                  <p className="mt-2 text-sm text-muted">لطفاً نوع حیوان یا هدف تغذیه‌ای دیگری را انتخاب کنید.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FoodFinder;
