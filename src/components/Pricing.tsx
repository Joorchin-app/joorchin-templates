import { useState } from "react";
import { PRICING } from "@/data/seed";
import { Reveal, SectionHead } from "@/components/ui";

export function Pricing() {
  const [upfront, setUpfront] = useState(false);

  return (
    <section id="pricing" className="border-b border-ink bg-ink text-paper">
      <div className="px-4 pb-16 pt-16 sm:px-6 lg:pb-24 lg:pl-24 lg:pr-10 lg:pt-24">
        <SectionHead
          n="06"
          label="Investment"
          invert
          title={
            <>
              Three lanes.
              <br />
              One <span className="text-flame">standard.</span>
            </>
          }
          intro="No joining fee, no minimum term, no auto-renew trap. You pay per block, and you can stop before the next one starts."
        />

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="inline-flex border border-paper/30" role="group" aria-label="Billing period">
            <button
              type="button"
              onClick={() => setUpfront(false)}
              aria-pressed={!upfront}
              className={`label px-4 py-3 transition-colors ${
                !upfront ? "bg-flame text-paper" : "text-paper/70 hover:text-paper"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setUpfront(true)}
              aria-pressed={upfront}
              className={`label px-4 py-3 transition-colors ${
                upfront ? "bg-flame text-paper" : "text-paper/70 hover:text-paper"
              }`}
            >
              12-week block · save 10%
            </button>
          </div>
          <p className="label text-paper/50">
            {upfront ? "Billed once, before week one" : "Billed monthly, cancel anytime"}
          </p>
        </div>

        <div className="mt-12 grid gap-px bg-paper/20 lg:grid-cols-3">
          {PRICING.map((tier) => {
            const price = upfront ? Math.round(tier.monthly * 3 * 0.9) : tier.monthly;
            const term = upfront ? "per 12-week block" : tier.term;
            return (
              <Reveal key={tier.id} delay={tier.featured ? 0 : 0.06}>
                <div
                  className={`flex h-full flex-col p-6 sm:p-8 ${
                    tier.featured
                      ? "bg-paper text-ink lg:py-12 lg:shadow-[0_0_0_1px_var(--color-ink)]"
                      : "bg-ink text-paper"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`label ${tier.featured ? "text-flame" : "text-paper/50"}`}
                    >
                      {tier.lane}
                    </span>
                    {tier.featured && (
                      <span className="label bg-flame px-2.5 py-1.5 text-paper">
                        Most chosen
                      </span>
                    )}
                  </div>

                  <h3 className="display mt-5 text-[clamp(1.9rem,3vw,2.6rem)]">{tier.name}</h3>
                  <p
                    className={`mt-2 text-sm ${tier.featured ? "text-ink/65" : "text-paper/60"}`}
                  >
                    {tier.lead}
                  </p>

                  <div
                    className={`mt-7 border-t pt-5 ${
                      tier.featured ? "border-ink/20" : "border-paper/25"
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="display tnum text-[clamp(3rem,6vw,4.4rem)] leading-none">
                        £{price}
                      </span>
                      <span
                        className={`label ${tier.featured ? "text-warm" : "text-paper/50"}`}
                      >
                        {term}
                      </span>
                    </div>
                    <p
                      className={`mt-3 text-[0.95rem] ${
                        tier.featured ? "text-ink/70" : "text-paper/65"
                      }`}
                    >
                      {upfront
                        ? `£${Math.round(tier.monthly * 3 * 0.9)} once — £${Math.round(
                            tier.monthly * 3 * 0.1,
                          )} cheaper than monthly.`
                        : `Or £${Math.round(tier.monthly * 3 * 0.9)} upfront for the block.`}
                    </p>
                  </div>

                  <ul
                    className={`mt-6 flex-1 border-t ${
                      tier.featured ? "border-ink/20" : "border-paper/20"
                    }`}
                  >
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-3 border-b py-3 text-[0.95rem] leading-snug ${
                          tier.featured
                            ? "border-ink/10 text-ink/80"
                            : "border-paper/12 text-paper/80"
                        }`}
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-flame" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#book"
                    className={`label mt-7 block px-5 py-4 text-center transition-colors ${
                      tier.featured
                        ? "bg-ink text-paper hover:bg-flame"
                        : "border border-paper/40 text-paper hover:border-flame hover:bg-flame"
                    }`}
                  >
                    {tier.cta}
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-paper/25 py-6 lg:mt-16">
          <p className="label text-flame">Guarantee</p>
          <p className="max-w-[62ch] text-sm leading-relaxed text-paper/70">
            Complete the first twelve weeks as written and your baseline lifts don't move — the
            block is refunded. It has happened twice in eleven years, and both times we found the
            reason in week three.
          </p>
          <p className="label ml-auto text-paper/45">All prices incl. VAT</p>
        </div>
      </div>
    </section>
  );
}
