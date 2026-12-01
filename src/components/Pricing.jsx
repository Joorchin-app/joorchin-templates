import { useState } from "react";
import { Award, BadgePercent, CalendarCheck, Check, Infinity as InfinityIcon, ShieldCheck, Snowflake, Ticket, X } from "lucide-react";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";
import { PLANS } from "@/content/gym.js";
import { Button, Container, SectionHeading, Slant } from "./ui.jsx";

const PLAN_ICON = { dropin: Ticket, monthly: CalendarCheck, unlimited: InfinityIcon };
const PERK_ICON = [BadgePercent, Snowflake, ShieldCheck, Award];

function PlanCard({ plan, annual, onSelect }) {
  const { t, money, num, digits } = useCopy();
  const showAnnual = annual && plan.annual !== null;
  const price = showAnnual ? plan.annual : plan.price;
  const Icon = PLAN_ICON[plan.id];
  const featured = plan.featured;
  const bestValue = plan.id === "unlimited";
  const copy = `pricing.plans.${plan.id}`;

  const note =
    plan.id === "dropin"
      ? t("pricing.packNote", { price: money(250) })
      : showAnnual
        ? t("pricing.billedYearly", { total: money(plan.annual * 12), save: money((plan.price - plan.annual) * 12) })
        : plan.id === "unlimited"
          ? t("pricing.perDay", { rate: digits((189 / 30).toFixed(2)) })
          : t("pricing.monthNote");

  return (
    <div
      className={cn(
        "relative flex flex-col border p-7 transition-all duration-300 sm:p-9 lg:p-7 xl:p-9",
        featured
          ? "z-10 border-blaze bg-ink-950 shadow-[0_0_90px_-25px_rgba(255,95,31,0.75)] lg:-my-6 lg:py-14 xl:py-14"
          : "bg-ink-900 hover:-translate-y-1",
        bestValue && "border-volt/40 hover:border-volt",
        !featured && !bestValue && "border-white/10 hover:border-white/30",
      )}
    >
      {(featured || bestValue) && (
        <span
          className={cn(
            "absolute -top-4 start-7 -skew-x-12 px-4 py-1.5 font-cond text-sm font-extrabold uppercase tracking-[0.18em] text-black sm:start-9",
            featured ? "bg-blaze" : "bg-volt",
          )}
        >
          <span className="inline-block skew-x-12">{featured ? t("pricing.popular") : t("pricing.bestValue")}</span>
        </span>
      )}

      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-4xl uppercase leading-none tracking-wide">{t(`${copy}.name`)}</h3>
        <span
          className={cn(
            "grid size-11 shrink-0 -skew-x-12 place-items-center border",
            featured ? "border-blaze/50 text-blaze" : bestValue ? "border-volt/40 text-volt" : "border-white/15 text-white/70",
          )}
        >
          <Icon className="size-5 skew-x-12" aria-hidden />
        </span>
      </div>
      <p className="mt-3 min-h-12 text-white/60">{t(`${copy}.tagline`)}</p>

      <div className="mt-7 flex items-end gap-3">
        <span className="font-display text-7xl leading-[0.8] sm:text-8xl lg:text-7xl xl:text-8xl">{money(price)}</span>
        <span className="pb-0.5">
          {showAnnual && <span className="block font-cond text-base font-semibold text-white/35 line-through">{money(plan.price)}</span>}
          <span className="block font-cond text-lg font-semibold uppercase text-white/50">{plan.id === "dropin" ? t("common.perClass") : t("common.perMonth")}</span>
        </span>
      </div>
      <p className={cn("mt-4 font-cond text-sm font-bold uppercase tracking-[0.14em]", featured ? "text-blaze" : "text-volt")}>{note}</p>

      <ul className="mt-8 flex-1 space-y-3.5 border-t border-white/10 pt-7">
        {t(`${copy}.features`).map((f) => (
          <li key={f.t} className={cn("flex items-start gap-3 text-[15px]", f.on ? "text-white/85" : "text-white/30")}>
            {f.on ? (
              <Check className={cn("mt-0.5 size-5 shrink-0", featured ? "text-blaze" : "text-volt")} strokeWidth={3} aria-hidden />
            ) : (
              <X className="mt-0.5 size-5 shrink-0" aria-hidden />
            )}
            <span className={cn(!f.on && "line-through")}>{f.t}</span>
          </li>
        ))}
      </ul>

      <Button variant={featured ? "blaze" : bestValue ? "volt" : "outline"} className="mt-10 w-full" arrow onClick={onSelect}>
        {t(`${copy}.cta`)}
      </Button>
    </div>
  );
}

export default function Pricing({ onPlan }) {
  const [annual, setAnnual] = useState(false);
  const { t, num } = useCopy();

  return (
    <section id="pricing" className="relative overflow-hidden bg-ink-800 pb-36 pt-24 sm:pt-28 lg:pb-48">
      <div aria-hidden className="pointer-events-none absolute start-1/2 top-[45%] size-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blaze/[0.09] blur-[130px]" />
      <div aria-hidden className="bg-hatch pointer-events-none absolute -end-24 top-24 h-72 w-72 rotate-12 opacity-40" />

      <Container className="relative">
        <SectionHeading
          align="center"
          index={t("pricing.index")}
          eyebrow={t("pricing.eyebrow")}
          bgWord={t("pricing.bgWord")}
          title={
            <>
              {t("pricing.titleA")} <span className="text-volt">{t("pricing.titleB")}</span>
            </>
          }
          description={t("pricing.desc")}
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <span className={cn("font-cond text-sm font-bold uppercase tracking-[0.18em] transition-colors", annual ? "text-white/40" : "text-white")}>
            {t("pricing.monthly")}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={annual}
            aria-label={t("pricing.toggle")}
            onClick={() => setAnnual(!annual)}
            className="relative h-8 w-16 -skew-x-12 border border-white/20 bg-ink-950 p-1 transition-colors hover:border-volt"
          >
            <span className={cn("block h-full w-6 bg-volt transition-transform duration-300", annual && "translate-x-[28px] rtl:-translate-x-[28px]")} />
          </button>
          <span className={cn("font-cond text-sm font-bold uppercase tracking-[0.18em] transition-colors", annual ? "text-white" : "text-white/40")}>
            {t("pricing.annual")}
          </span>
          <span className="-skew-x-12 bg-blaze px-2.5 py-1 font-cond text-xs font-extrabold uppercase tracking-wider text-black">
            <span className="inline-block skew-x-12">{t("pricing.save")}</span>
          </span>
        </div>

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} annual={annual} onSelect={() => onPlan(plan.id)} />
          ))}
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {t("pricing.perks").map((perk, i) => {
            const Icon = PERK_ICON[i];
            return (
              <li key={perk.title} className="flex items-start gap-4 bg-ink-800 p-5 sm:p-6">
                <span className="grid size-10 shrink-0 -skew-x-12 place-items-center bg-volt/10 text-volt">
                  <Icon className="size-5 skew-x-12" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg uppercase tracking-wide">{perk.title}</p>
                  <p className="mt-0.5 text-sm text-white/50">{perk.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <span className="sr-only">{num(PLANS.length)}</span>
      </Container>

      <Slant fill="#0b0b0b" accent="#ccff00" flip />
    </section>
  );
}
