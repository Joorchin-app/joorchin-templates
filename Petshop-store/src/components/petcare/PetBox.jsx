import { useState } from "react";
import { CheckCircle2, Package } from "lucide-react";
import { PETBOX } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { formatPrice } from "./format";

const roundToThousand = (value) => Math.round(value / 1000) * 1000;

/**
 * Monthly PetBox subscription: solid Steel Blue banner (#456B9F, no gradients)
 * with Deep Blue border, Soft Pink badge, dog/cat pill toggle, and Pure White details card.
 */
export function PetBox({ onSubscribe }) {
  const [planId, setPlanId] = useState("dog");
  const plan = PETBOX.plans[planId];
  const finalPrice = roundToThousand(plan.price * (1 - PETBOX.discount));

  return (
    <section id="petbox" className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-10 sm:px-8 sm:pb-16">
      <div className="rounded-xl border border-deep-blue bg-steel-blue p-6 text-light-on-primary sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary-container px-3.5 py-1 font-label text-[12px] leading-[16px] font-semibold text-light-on-secondary-container">
              <Package aria-hidden className="size-3.5" />
              <span>اشتراک ماهانه پت‌باکس (با ۲۰٪ تخفیف دائمی)</span>
            </span>

            <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-light-on-primary sm:text-[34px] sm:leading-[40px]">
              هر ماه یک جعبه پر از شادی و سورپرایز برای پت شما!
            </h2>

            <p className="max-w-prose font-body text-[14px] leading-[22px] text-light-primary-container">
              {plan.description}
            </p>

            <div
              role="tablist"
              aria-label="انتخاب نوع پت‌باکس"
              className="inline-flex rounded-full border border-powder-blue bg-deep-blue p-1"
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
                      "rounded-full px-5 py-2 font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150",
                      active
                        ? "bg-light-surface-container-lowest text-light-on-surface"
                        : "text-light-on-primary hover:text-blush-pink",
                    )}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 text-light-on-surface sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3 border-b border-light-outline-variant pb-3">
                <div>
                  <h3 className="font-title text-[18px] leading-[24px] font-semibold text-light-on-surface">
                    {plan.title}
                  </h3>
                  <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant tabular-nums">
                    ارزش واقعی اقلام: {formatPrice({ price: plan.price, currency: plan.currency })}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-light-secondary-container px-3 py-1 font-label text-[12px] leading-[16px] font-semibold text-light-on-secondary-container tabular-nums">
                  ۲۰٪ تخفیف
                </span>
              </div>

              <ul className="mb-5 space-y-2.5 font-body text-[14px] leading-[22px] text-light-on-surface">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 aria-hidden className="size-4 shrink-0 text-light-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-3">
                <div className="tabular-nums">
                  <span className="block font-body text-[12px] leading-[18px] text-light-on-surface-variant line-through">
                    {formatPrice({ price: plan.price, currency: plan.currency })}
                  </span>
                  <span className="font-title text-[18px] leading-[24px] font-semibold text-light-primary">
                    {formatPrice({ price: finalPrice, currency: plan.currency })}{" "}
                    <span className="font-body text-[12px] font-normal text-light-on-surface-variant">/ ماهانه</span>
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
                  className="rounded-lg bg-light-primary px-6 py-2.5 font-label text-[14px] leading-[20px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue"
                >
                  سفارش پت‌باکس
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PetBox;
