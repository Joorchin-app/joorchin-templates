import { useId, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { NativeSelect } from "@/components/ui/select";
import { FOOD_FINDER } from "@/content/petcare";
import { PetImage } from "./PetImage";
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

/** One labelled native `<select>` inside a surface-container card. */
function FinderSelect({ step, label, value, onValueChange, options }) {
  const id = useId();
  return (
    <div className="rounded-lg border border-light-outline-variant bg-light-surface-container p-3">
      <label
        htmlFor={id}
        className="mb-1.5 block font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant"
      >
        {toFa(step)}. {label}
      </label>
      <NativeSelect
        id={id}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-[14px] text-light-on-surface focus:border-powder-blue focus-visible:ring-2 focus-visible:ring-powder-blue"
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
 * Interactive Smart Pet Food Finder in Soft Editorial layout:
 * top row with heading + 3 selectors, bottom bar with live recommended bundle.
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
      cta: "+ افزودن بسته به سبد",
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
    <section id="finder" className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-10 sm:px-8 sm:pb-16">
      <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex max-w-md flex-col items-start gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-3 py-1 font-label text-[12px] leading-[16px] font-semibold text-light-on-primary-container">
              <Sparkles aria-hidden className="size-3.5" />
              <span>دستیار هوشمند تغذیه شیراز پاوز</span>
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-light-on-surface">
              {FOOD_FINDER.title}
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant">
              {FOOD_FINDER.subtitle}
            </p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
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
        </div>

        {recommendation ? (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg border-t border-light-outline-variant bg-light-surface-container-low p-4 pt-6 sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-center gap-4">
              <PetImage
                src={recommendation.image}
                alt={recommendation.title}
                className="size-16 shrink-0 rounded-lg border border-light-outline-variant object-cover sm:size-20"
              />
              <div>
                <span className="inline-block rounded-full bg-light-secondary-container px-2.5 py-0.5 font-label text-[12px] font-semibold text-light-on-secondary-container">
                  {recommendation.badge}
                </span>
                <h3 className="mt-1.5 font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
                  {recommendation.title}
                </h3>
                <p className="mt-0.5 font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                  {recommendation.description}
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-4 sm:w-auto sm:justify-end">
              <div className="text-start sm:text-end">
                <span className="block font-body text-[12px] leading-[18px] text-light-on-surface-variant">
                  قیمت پک کامل
                </span>
                <span className="font-title text-[18px] leading-[24px] font-semibold text-light-primary tabular-nums whitespace-nowrap">
                  {formatPrice(recommendation)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onAdd(recommendation, 1)}
                className="rounded-lg bg-light-primary px-6 py-2.5 font-label text-[14px] leading-[20px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue whitespace-nowrap"
              >
                + {recommendation.cta}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-low px-4 py-6 text-center font-body text-[14px] text-light-on-surface-variant">
            {catalog.loading
              ? "در حال جست‌وجو در محصولات فروشگاه..."
              : "محصولی متناسب با این انتخاب هنوز ثبت نشده است."}
          </div>
        )}
      </div>
    </section>
  );
}

export default FoodFinder;
