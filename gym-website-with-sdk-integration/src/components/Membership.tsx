import { useEffect, useState } from "react";
import { fetchPlans, type RemotePlan } from "../lib/backend";
import { PLANS, QUOTES, type Plan } from "../lib/data";
import { Reveal, SectionHead } from "./Chrome";

function mergePlans(remote: RemotePlan[] | null): { plans: Plan[]; live: boolean } {
  if (remote && remote.length >= 3 && remote.every((p) => p.price > 0 && p.features.length > 0)) {
    return {
      live: true,
      plans: remote.slice(0, 3).map((p, i) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        blurb: p.blurb || PLANS[i].blurb,
        features: p.features,
        featured: i === 1,
      })),
    };
  }
  return { plans: PLANS, live: false };
}

export function Membership() {
  const [annual, setAnnual] = useState(false);
  const [live, setLive] = useState(false);
  const [plans, setPlans] = useState<Plan[]>(PLANS);

  useEffect(() => {
    let mounted = true;
    fetchPlans().then((remote) => {
      if (!mounted) return;
      const merged = mergePlans(remote);
      setPlans(merged.plans);
      setLive(merged.live);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="membership" className="bg-paper px-4 py-16 sm:px-8 sm:py-24">
      <SectionHead
        index="06"
        title={
          <>
            Three ways
            <br />
            to hold a key
          </>
        }
        kicker="No joining fee, no induction charge, no contract you have to phone up to escape. Pick the door that fits your week and change it whenever the week changes."
      />

      <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/25 pb-5">
        <div className="flex items-center gap-3">
          <span className="label text-[10px] text-stone">Billed</span>
          <div className="flex border border-ink">
            {[
              ["Monthly", false],
              ["12 months", true],
            ].map(([label, value]) => (
              <button
                key={String(label)}
                type="button"
                onClick={() => setAnnual(value as boolean)}
                className={`label px-4 py-2.5 text-[10px] transition-colors ${
                  annual === value ? "bg-ink text-paper" : "bg-transparent text-ink hover:bg-paper-2"
                }`}
              >
                {label as string}
              </button>
            ))}
          </div>
          {annual && <span className="label text-[10px] text-forge">Two months free</span>}
        </div>
        <span className="label text-[9px] text-stone">
          {live ? "● Synced from Joorchin API" : "○ Published rates · Joorchin offline"}
        </span>
      </Reveal>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {plans.map((plan, i) => {
          const price = annual ? Math.round((plan.price * 10) / 12) : plan.price;
          const featured = plan.featured ?? i === 1;
          return (
            <Reveal key={plan.id} delay={i * 0.07}>
              <div
                className={`flex h-full flex-col border-2 p-6 transition-transform duration-300 sm:p-7 ${
                  featured
                    ? "border-ink bg-ink text-paper shadow-[8px_8px_0_#e0490f]"
                    : "border-ink bg-paper-3 text-ink hover:-translate-y-1"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="display text-[clamp(1.6rem,3vw,2.4rem)]">{plan.name}</h3>
                  {featured && (
                    <span className="label bg-forge px-2.5 py-1.5 text-[9px] text-paper-3">
                      Most taken
                    </span>
                  )}
                </div>

                <p
                  className={`mt-2 text-[14px] leading-relaxed ${featured ? "text-paper/65" : "text-ink/65"}`}
                >
                  {plan.blurb}
                </p>

                <div className={`mt-6 border-t pt-5 ${featured ? "border-paper/25" : "border-ink/25"}`}>
                  <div className="flex items-baseline gap-2">
                    <span className="display tnum text-[clamp(3rem,7vw,4.75rem)]">£{price}</span>
                    <span className={`label text-[10px] ${featured ? "text-paper/60" : "text-stone"}`}>
                      / month
                    </span>
                  </div>
                  <p className={`label mt-2 text-[9px] ${featured ? "text-forge" : "text-stone"}`}>
                    {annual
                      ? `£${plan.price * 10} billed once a year`
                      : "Rolling monthly · 30 days' notice"}
                  </p>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[14.5px] leading-snug">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-forge" />
                      <span className={featured ? "text-paper/85" : "text-ink/80"}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#join"
                  className={`label mt-8 block px-5 py-4 text-center text-[11px] transition-colors ${
                    featured
                      ? "bg-forge text-paper-3 hover:bg-paper hover:text-ink"
                      : "border-2 border-ink text-ink hover:bg-ink hover:text-paper"
                  }`}
                >
                  Start with a free week
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-6">
        <p className="label text-[9px] text-stone">
          Prices include VAT · Corporate and student rates on request · Ten-session punch card £120
          for non-members
        </p>
      </Reveal>
    </section>
  );
}

export function Proof() {
  const [lead, ...rest] = QUOTES;

  return (
    <section id="proof" className="bg-paper-2 px-4 py-16 sm:px-8 sm:py-24">
      <SectionHead
        index="07"
        title={
          <>
            Proof, in kilos
            <br />
            and in years
          </>
        }
        kicker="We keep a record of every member's first session and their most recent one. These are the numbers and the people behind them, published with their permission."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <Reveal>
          <div className="relative">
            <img
              src="images/proof.jpg"
              alt="Two members between sets on the platform"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 border border-ink/20" />
          </div>
          <div className="mt-4 grid grid-cols-3 border-t-2 border-ink">
            {[
              ["+38 kg", "Average 12-week squat gain"],
              ["81%", "Still training at 12 months"],
              ["4.9", "Coach rating, 612 reviews"],
            ].map(([n, l]) => (
              <div key={n} className="border-r border-ink/20 py-4 pr-3 last:border-r-0">
                <p className="display tnum text-[clamp(1.4rem,3vw,2.1rem)] text-forge">{n}</p>
                <p className="label mt-1.5 text-[8px] leading-relaxed text-stone">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="flex flex-col">
          <Reveal>
            <blockquote className="border-t-2 border-ink pt-6">
              <p className="font-serif text-[clamp(1.5rem,3.4vw,2.6rem)] italic leading-[1.18] text-ink">
                “{lead.quote}”
              </p>
              <footer className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="label text-[10px] text-ink">{lead.name}</span>
                <span className="label text-[9px] text-forge">{lead.meta}</span>
              </footer>
            </blockquote>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {rest.map((quote, i) => (
              <Reveal key={quote.name} delay={i * 0.08}>
                <blockquote className="h-full border-t border-ink/30 pt-5">
                  <p className="font-serif text-[19px] italic leading-snug text-ink/85">
                    “{quote.quote}”
                  </p>
                  <footer className="mt-4">
                    <p className="label text-[9px] text-ink">{quote.name}</p>
                    <p className="label mt-1 text-[8px] text-stone">{quote.meta}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
