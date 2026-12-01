import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, Flame } from "lucide-react";
import { CAT_STYLE, CategoryTag, Container, LevelMeter, SectionHeading, Slant, ToggleGroup } from "./ui.jsx";
import { useSite } from "@/lib/pulsefit/data.js";
import { useBooking } from "@/lib/pulsefit/booking-context.jsx";
import { fmt } from "@/lib/pulsefit/i18n.jsx";
import { cn } from "@/lib/pulsefit/cn.js";

function ClassCard({ c, onBook }) {
  const { t, f, coachMap, schedule } = useSite();
  const style = CAT_STYLE[c.category];
  const coach = coachMap[c.coachId];
  const weekly = schedule.filter((s) => s.classId === c.id).length;
  return (
    <article className="group relative flex flex-col overflow-hidden border border-white/10 bg-ink-800 transition duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative aspect-[4/3] overflow-hidden clip-slant-b">
        <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />
        <CategoryTag category={c.category} label={c.categoryLabel} className="absolute start-4 top-4" />
        <span className="absolute end-4 top-4 flex items-center gap-1.5 bg-black/65 px-2.5 py-1 font-cond text-sm font-bold uppercase tracking-wider backdrop-blur">
          <Clock className="size-3.5 text-volt" />
          {f.n(c.duration)} {t.classes.min}
        </span>
        <div className="absolute inset-x-5 bottom-9">
          <h3 className="font-display text-[2.6rem] uppercase leading-none">{c.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
        <p className={cn("font-cond text-sm font-bold uppercase tracking-[0.16em]", style.text)}>{c.tagline}</p>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-white/60">{c.description}</p>

        <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-4">
          <div>
            <p className="mb-1.5 font-cond text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">{t.classes.difficulty}</p>
            <LevelMeter level={c.level} label={c.levelLabel} />
          </div>
          <div>
            <p className="mb-1.5 font-cond text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">{t.classes.avgBurn}</p>
            <p className="flex items-center gap-1.5 font-cond text-lg font-bold leading-none">
              <Flame className="size-4 text-blaze" />
              {c.kcal}
              <span className="text-xs text-white/45">{t.classes.kcal}</span>
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img src={coach.image} alt="" loading="lazy" className="size-9 shrink-0 rounded-full object-cover object-[50%_20%] ring-2 ring-white/10" />
            <p className="truncate text-sm text-white/55">
              {t.classes.with} <span className="font-semibold text-white">{coach.name.split(" ")[0]}</span> · {f.n(weekly)}{t.classes.perWeek}
            </p>
          </div>
          <button
            type="button"
            onClick={onBook}
            className="group/btn inline-flex shrink-0 items-center gap-1 font-cond text-sm font-bold uppercase tracking-[0.14em] text-volt transition-colors hover:text-white"
          >
            {t.classes.book}
            <ArrowUpRight className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 rtl:-scale-x-100" />
          </button>
        </div>
      </div>
      <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100", style.bg)} />
    </article>
  );
}

export function Classes() {
  const { t, classes, classMap } = useSite();
  const [filter, setFilter] = useState("All");
  const { requestBooking } = useBooking();

  const options = useMemo(
    () => [{ value: "All", label: t.classes.all }, { value: "HIIT", label: t.categories.HIIT }, { value: "Yoga", label: t.categories.Yoga }, { value: "Strength", label: t.categories.Strength }],
    [t],
  );
  const counts = useMemo(() => {
    const c = { All: classes.length };
    classes.forEach((x) => (c[x.category] = (c[x.category] || 0) + 1));
    return c;
  }, [classes]);
  const list = filter === "All" ? classes : classes.filter((c) => c.category === filter);

  return (
    <section id="classes" className="relative bg-ink-900 pb-32 pt-20 sm:pt-24 lg:pb-44">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={t.classes.index}
            eyebrow={t.classes.eyebrow}
            bgWord={t.classes.bgWord}
            title={
              <>
                {t.classes.titleA}
                <span className="text-blaze">{t.classes.titleB}</span>
              </>
            }
            description={t.classes.desc}
          />
          <ToggleGroup label={t.classes.filterAria} options={options} value={filter} onChange={setFilter} counts={counts} />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <ClassCard key={c.id} c={c} onBook={() => requestBooking({ classId: c.id })} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-dashed border-white/15 p-5 sm:flex-row sm:items-center sm:p-6">
          <p className="text-white/65">
            <span className="font-display text-xl uppercase tracking-wide text-white">{t.classes.newHere}</span>{" "}
            {fmt(t.classes.newHereText, { a: classMap.liftlab.name, b: classMap.restore.name })}
          </p>
          <button
            type="button"
            onClick={() => requestBooking({ classId: "liftlab" })}
            className="inline-flex shrink-0 items-center gap-1.5 font-cond text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-volt"
          >
            {t.classes.beginnerCta} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </button>
        </div>
      </Container>
      <Slant fill="#121212" accent="#ff5f1f" />
    </section>
  );
}
