import { useState } from "react";
import { Check, Gift } from "lucide-react";
import { PETBOX } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { PetImage } from "./PetImage";
import { SectionHeading } from "./SectionHeading";
import { formatPrice, toFa } from "./format";

const roundToThousand = (value) => Math.round(value / 1000) * 1000;

/**
 * Monthly PetBox subscription (DESIGN.md §4.7): sage gradient banner with a
 * dog/cat toggle that swaps the box title, contents list and the 20%-off price.
 */
export function PetBox({ onSubscribe }) {
  const [planId, setPlanId] = useState("dog");
  const plan = PETBOX.plans[planId];
  const finalPrice = roundToThousand(plan.price * (1 - PETBOX.discount));

  return (
    <section id="petbox" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-l from-sage to-sage-dark p-6 text-white sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <SectionHeading title={PETBOX.title} subtitle={PETBOX.subtitle} align="start" tone="light" />

              <div
                role="tablist"
                aria-label="انتخاب نوع پت‌باکس"
                className="mt-6 inline-flex rounded-full bg-white/15 p-1"
              >
                {Object.entries(PETBOX.plans).map(([id, item]) => {
                  const active = id === planId;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPlanId(id)}
                      className={cn(
                        "h-10 rounded-full px-5 text-sm font-black transition-colors",
                        active ? "bg-white text-sage-dark shadow-soft" : "text-white/80 hover:text-white",
                      )}
                    >
                      {item.tab}
                    </button>
                  );
                })}
              </div>

              <h3 className="mt-6 text-xl font-black sm:text-2xl">{plan.title}</h3>
              <p className="mt-2 max-w-xl text-sm leading-7 text-white/90 sm:text-base">{plan.description}</p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/95">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/20">
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-orange-light sm:text-3xl">
                    {formatPrice({ price: finalPrice, currency: plan.currency })}
                    <span className="ms-1.5 text-sm font-medium text-white/80">/ ماهانه</span>
                  </span>
                  <span className="text-sm text-white/60 line-through">
                    {formatPrice({ price: plan.price, currency: plan.currency })}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSubscribe({
                      id: `petbox-${planId}`,
                      title: plan.title,
                      price: finalPrice,
                      compareAtPrice: plan.price,
                      currency: plan.currency,
                      images: plan.images,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-black text-ink shadow-glow transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-orange-dark sm:text-base"
                >
                  <Gift aria-hidden className="size-5" />
                  {PETBOX.cta}
                </button>
              </div>

              <p className="mt-3 text-xs text-white/80">{PETBOX.note}</p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                <div className="rounded-[2rem] bg-cream-50 p-4 shadow-soft">
                  <div className="grid grid-cols-2 gap-3">
                    <PetImage
                      src={plan.images[0]}
                      alt={plan.title}
                      className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover"
                    />
                    <PetImage src={plan.images[1]} alt="" className="aspect-square w-full rounded-2xl object-cover" />
                    <PetImage src={plan.images[2]} alt="" className="aspect-square w-full rounded-2xl object-cover" />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 text-ink">
                    <span className="text-sm font-bold">{PETBOX.boxLabel}</span>
                    <span className="text-sm font-black text-sage">{toFa(plan.items.length)} آیتم</span>
                  </div>
                </div>
                <span className="absolute -top-3 -end-3 rounded-full bg-orange px-4 py-1.5 text-xs font-black text-ink shadow-glow sm:text-sm">
                  {PETBOX.discountBadge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PetBox;
