import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, Flame } from "lucide-react";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";
import { CLASSES, SCHEDULE, TRAINER_BY_ID } from "@/content/gym.js";
import { CAT_STYLE, CategoryTag, Container, LevelMeter, SectionHeading, Slant, ToggleGroup } from "./ui.jsx";

const FILTERS = ["All", "HIIT", "Yoga", "Strength"];

function ClassCard({ cls, onBook }) {
  const { t, num, digits } = useCopy();
  const coach = TRAINER_BY_ID[cls.coach];
  const style = CAT_STYLE[cls.category];
  const name = t(`classes.items.${cls.id}.name`);
  const weeklySessions = SCHEDULE.filter((s) => s.classId === cls.id).length;

  return (
    <article className="group relative flex flex-col overflow-hidden border border-white/10 bg-ink-800 transition duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[4/3] overflow-hidden clip-slant-b">
        <img
          src={image(cls.image)}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />
        <CategoryTag category={cls.category} label={t(`types.${cls.category}`)} className="absolute start-4 top-4" />
        <span className="absolute end-4 top-4 flex items-center gap-1.5 bg-black/65 px-2.5 py-1 font-cond text-sm font-bold uppercase tracking-wider backdrop-blur">
          <Clock className="size-3.5 text-volt" aria-hidden />
          {t("classes.min", { n: num(cls.duration) })}
        </span>
        <div className="absolute bottom-9 start-5 end-5">
          <h3 className="font-display text-[2.6rem] uppercase leading-none">{name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
        <p className={cn("font-cond text-sm font-bold uppercase tracking-[0.16em]", style.text)}>{t(`classes.items.${cls.id}.tagline`)}</p>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/60">{t(`classes.items.${cls.id}.description`)}</p>

        <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-4">
          <div>
            <p className="mb-1.5 font-cond text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">{t("classes.difficulty")}</p>
            <LevelMeter level={cls.level} />
          </div>
          <div>
            <p className="mb-1 font-cond text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">{t("classes.avgBurn")}</p>
            <p className="flex items-center gap-1.5 font-cond text-lg font-bold leading-none">
              <Flame className="size-4 text-blaze" aria-hidden />
              {digits(`${num(cls.kcal[0])}–${num(cls.kcal[1])}`)}
              <span className="text-xs text-white/45">{t("classes.kcal")}</span>
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img src={image(coach.image)} alt="" loading="lazy" className="size-9 shrink-0 rounded-full object-cover object-[50%_20%] ring-2 ring-white/10" />
            <p className="truncate text-sm text-white/55">
              {t("classes.with", { name: t(`trainers.items.${coach.id}.name`) })} · {t("classes.perWeek", { count: digits(weeklySessions) })}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBook(cls.id)}
            className="group/btn inline-flex shrink-0 items-center gap-1 font-cond text-sm font-bold uppercase tracking-[0.14em] text-volt transition-colors hover:text-white"
          >
            {t("classes.book")}
            <ArrowUpRight className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
          </button>
        </div>
      </div>

      <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100", style.bg)} />
    </article>
  );
}

export default function Classes({ onBookClass }) {
  const [filter, setFilter] = useState("All");
  const { t, num } = useCopy();

  const counts = useMemo(() => {
    const c = { All: CLASSES.length };
    CLASSES.forEach((x) => (c[x.category] = (c[x.category] ?? 0) + 1));
    return c;
  }, []);

  const list = filter === "All" ? CLASSES : CLASSES.filter((c) => c.category === filter);
  const options = FILTERS.map((f) => ({ value: f, label: t(`types.${f}`), count: num(counts[f]) }));

  return (
    <section id="classes" className="relative bg-ink-900 pb-32 pt-20 sm:pt-24 lg:pb-44">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={t("classes.index")}
            eyebrow={t("classes.eyebrow")}
            bgWord={t("classes.bgWord")}
            title={
              <>
                {t("classes.titleA")} <span className="text-blaze">{t("classes.titleB")}</span>
              </>
            }
            description={t("classes.desc")}
          />
          <ToggleGroup label={t("classes.filter")} options={options} value={filter} onChange={setFilter} />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((cls) => (
            <ClassCard key={cls.id} cls={cls} onBook={onBookClass} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-dashed border-white/15 p-5 sm:flex-row sm:items-center sm:p-6">
          <p className="text-white/65">
            <span className="font-display text-xl uppercase tracking-wide text-white">{t("classes.newHere")}</span>{" "}
            {t("classes.beginnerStart")} <span className="font-semibold text-volt">{t("classes.items.liftlab.name")}</span> {t("classes.beginnerOr")}{" "}
            <span className="font-semibold text-volt">{t("classes.items.restore.name")}</span> {t("classes.beginnerEnd")}
          </p>
          <button
            type="button"
            onClick={() => onBookClass("liftlab")}
            className="inline-flex shrink-0 items-center gap-1.5 font-cond text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-volt"
          >
            {t("classes.beginnerCta")} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </button>
        </div>
      </Container>

      <Slant fill="#121212" accent="#ff5f1f" />
    </section>
  );
}
