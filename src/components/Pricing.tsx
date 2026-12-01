import { ArrowRight, Check, ShieldCheck, Sparkles, Users } from "lucide-react";
import { PLANS, type Plan } from "@/data/content";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const GUARANTEES = [
  { icon: ShieldCheck, text: "Cancel or pause anytime" },
  { icon: Users, text: "Students and first responders save 15%" },
  { icon: Sparkles, text: "Every plan starts with a free class" },
];

export function Pricing({ onBook }: { onBook: (plan: Plan) => void }) {
  return (
    <section id="pricing" className="relative bg-ink-800 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="04 · Membership"
          title={
            <>
              No contracts.
              <br />
              <span className="text-stroke-lime">No excuses.</span>
            </>
          }
          description="Pay for what you'll actually use. Every plan includes towels, lockers, showers and a coach who knows your name."
        />

        <div className="mx-auto mt-20 grid max-w-xl gap-8 lg:max-w-none lg:grid-cols-3 lg:gap-6 lg:pb-6">
          {PLANS.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} onBook={() => onBook(plan)} />
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-center justify-center gap-4 text-sm text-bone/80 sm:flex-row sm:gap-8 lg:mt-16">
          {GUARANTEES.map((item) => (
            <span key={item.text} className="inline-flex items-center gap-2.5">
              <item.icon className="h-4 w-4 text-lime" />
              {item.text}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function PlanCard({ plan, index, onBook }: { plan: Plan; index: number; onBook: () => void }) {
  const highlight = Boolean(plan.highlight);

  return (
    <Reveal delay={index * 120} className={cn("h-full", highlight && "lg:-mt-6 lg:h-[calc(100%+3rem)]")}>
      <article
        className={cn(
          "relative flex h-full flex-col border p-7 transition-transform duration-300 hover:-translate-y-1 md:p-8",
          highlight ? "border-lime bg-lime text-ink" : "border-bone/10 bg-ink text-bone"
        )}
      >
        {plan.badge && (
          <span
            className={cn(
              "absolute -top-3.5 left-7 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] md:left-8",
              highlight ? "bg-ink text-lime" : "bg-neon text-ink"
            )}
          >
            {plan.badge}
          </span>
        )}

        <h3 className="display text-5xl">{plan.name}</h3>
        <p className={cn("mt-2 text-sm", highlight ? "text-ink/75" : "text-mist")}>{plan.blurb}</p>

        <div className="mt-7 flex items-end gap-2">
          <span className="display tabular text-7xl leading-none">${plan.price}</span>
          <span className={cn("pb-1.5 text-sm font-bold uppercase tracking-[0.16em]", highlight ? "text-ink/75" : "text-mist")}>
            {plan.period}
          </span>
        </div>
        <p className={cn("mt-3 min-h-5 text-xs font-bold uppercase tracking-[0.14em]", highlight ? "text-ink/80" : "text-lime")}>
          {plan.perClass ?? "Pay as you go"}
        </p>

        <ul
          className={cn("mt-7 flex-1 space-y-3.5 border-t pt-7 text-sm leading-snug", highlight ? "border-ink/20" : "border-bone/10")}
        >
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check className={cn("mt-0.5 h-4 w-4 shrink-0", highlight ? "text-ink" : "text-lime")} strokeWidth={3} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          className="mt-9 w-full"
          size="lg"
          variant={highlight ? "ink" : index === 1 ? "neon" : "lime"}
          onClick={onBook}
          icon={<ArrowRight className="h-4 w-4" />}
        >
          {plan.cta}
        </Button>
      </article>
    </Reveal>
  );
}
