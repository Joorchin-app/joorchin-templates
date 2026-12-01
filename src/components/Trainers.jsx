import { ArrowUpRight } from "lucide-react";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";
import { CLASS_BY_ID, SCHEDULE, TRAINERS } from "@/content/gym.js";
import { CAT_STYLE, Container, SectionHeading, Slant } from "./ui.jsx";
import { InstagramIcon } from "./icons.jsx";

function TrainerCard({ trainer, className, onShowCoach }) {
  const { t, num, digits } = useCopy();
  const accentText = trainer.accent === "blaze" ? "text-blaze" : "text-volt";
  const accentBg = trainer.accent === "blaze" ? "bg-blaze" : "bg-volt";
  const name = t(`trainers.items.${trainer.id}.name`);
  const first = name.split(" ")[0];
  const sessions = SCHEDULE.filter((s) => s.coachId === trainer.id);
  const classIds = [...new Set(sessions.map((s) => s.classId))];

  return (
    <article className={cn("group", className)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-ink-800">
        <img
          src={image(trainer.image)}
          alt={`${name} — ${t(`trainers.items.${trainer.id}.role`)}`}
          loading="lazy"
          className="h-full w-full object-cover object-top grayscale contrast-[1.08] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
        <div aria-hidden className={cn("absolute -start-10 top-7 h-1.5 w-36 -rotate-45", accentBg)} />
        <span className="absolute end-3 top-3 bg-black/70 px-2.5 py-1 font-cond text-xs font-bold uppercase tracking-[0.18em] backdrop-blur">
          {t("trainers.yearsExp", { n: digits(trainer.years) })}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className={cn("font-cond text-sm font-bold uppercase tracking-[0.2em]", accentText)}>{t(`trainers.items.${trainer.id}.role`)}</p>
          <h3 className="mt-1 font-display text-[2.5rem] uppercase leading-none">{name}</h3>
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="pt-3 font-cond text-lg font-semibold italic leading-snug text-white/90">“{t(`trainers.items.${trainer.id}.quote`)}”</p>
              <div className="flex flex-wrap gap-1.5 pt-3">
                {trainer.certs.map((c) => (
                  <span key={c} className="border border-white/30 bg-black/40 px-2 py-0.5 font-cond text-[11px] font-bold uppercase tracking-wider">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[15px] leading-relaxed text-white/60">{t(`trainers.items.${trainer.id}.bio`)}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {classIds.map((id) => {
            const cls = CLASS_BY_ID[id];
            return (
              <span key={id} className={cn("border px-2 py-1 font-cond text-xs font-bold uppercase tracking-[0.14em]", CAT_STYLE[cls.category].chip)}>
                {t(`classes.items.${id}.name`)}
              </span>
            );
          })}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => onShowCoach(trainer.id)}
            className="group/link inline-flex items-center gap-1.5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:text-volt"
          >
            <span>
              {t("trainers.classesLink", { first })} <span className="text-white/40">· {t("trainers.perWeek", { n: num(sessions.length) })}</span>
            </span>
            <ArrowUpRight className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
          </button>
          <span
            role="img"
            aria-label={t("trainers.instagram", { name })}
            title={trainer.handle}
            className="grid size-9 shrink-0 place-items-center border border-white/15 text-white/60"
          >
            <InstagramIcon className="size-4" aria-hidden />
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Trainers({ onShowCoach }) {
  const { t, digits } = useCopy();
  const totalYears = TRAINERS.reduce((sum, tr) => sum + tr.years, 0);

  return (
    <section id="coaches" className="relative overflow-hidden bg-ink-950 pb-36 pt-24 sm:pt-28 lg:pb-52">
      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={t("trainers.index")}
            eyebrow={t("trainers.eyebrow")}
            bgWord={t("trainers.bgWord")}
            title={
              <>
                {t("trainers.titleA")} <span className="text-blaze">{t("trainers.titleB")}</span> {t("trainers.titleC")}
              </>
            }
            description={t("trainers.desc")}
          />
          <div className="flex gap-10 lg:pb-2">
            <div>
              <p className="font-display text-5xl leading-none text-volt">{digits(totalYears)}</p>
              <p className="mt-2 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/50">{t("trainers.combined")}</p>
            </div>
            <div>
              <p className="font-display text-5xl leading-none text-blaze">{t("trainers.certifiedValue")}</p>
              <p className="mt-2 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/50">{t("trainers.certified")}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer, i) => (
            <TrainerCard key={trainer.id} trainer={trainer} className={i % 2 === 1 ? "lg:translate-y-12" : ""} onShowCoach={onShowCoach} />
          ))}
        </div>
      </Container>

      <Slant fill="#121212" accent="#ff5f1f" />
    </section>
  );
}
