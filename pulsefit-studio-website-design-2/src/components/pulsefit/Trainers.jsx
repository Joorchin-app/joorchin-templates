import { ArrowUpRight } from "lucide-react";
import { CAT_STYLE, Container, SectionHeading, Slant } from "./ui.jsx";
import { InstagramIcon } from "./icons.jsx";
import { useSite } from "@/lib/pulsefit/data.js";
import { useBooking } from "@/lib/pulsefit/booking-context.jsx";
import { fmt } from "@/lib/pulsefit/i18n.jsx";
import { cn } from "@/lib/pulsefit/cn.js";

function TrainerCard({ c, className, onClasses }) {
  const { t, f, classes, schedule } = useSite();
  const accentText = c.accent === "blaze" ? "text-blaze" : "text-volt";
  const accentBg = c.accent === "blaze" ? "bg-blaze" : "bg-volt";
  const sessions = schedule.filter((s) => s.coachId === c.id);
  const mine = classes.filter((x) => sessions.some((s) => s.classId === x.id));
  return (
    <article className={cn("group", className)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-ink-800">
        <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover object-top grayscale contrast-[1.08] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
        <div aria-hidden className={cn("absolute -start-10 top-7 h-1.5 w-36 -rotate-45", accentBg)} />
        <span className="absolute end-3 top-3 bg-black/70 px-2.5 py-1 font-cond text-xs font-bold uppercase tracking-[0.18em] backdrop-blur">
          {f.n(c.years)} {t.coaches.yrsExp}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className={cn("font-cond text-sm font-bold uppercase tracking-[0.2em]", accentText)}>{c.role}</p>
          <h3 className="mt-1 font-display text-[2.5rem] uppercase leading-none">{c.name}</h3>
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="pt-3 font-cond text-lg font-semibold italic leading-snug text-white/90">“{c.quote}”</p>
              <div className="flex flex-wrap gap-1.5 pt-3">
                {c.certs.map((cert) => (
                  <span key={cert} className="border border-white/30 bg-black/40 px-2 py-0.5 font-cond text-[11px] font-bold uppercase tracking-wider" lang="en">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[15px] leading-relaxed text-white/60">{c.bio}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {mine.map((x) => (
            <span key={x.id} className={cn("border px-2 py-1 font-cond text-xs font-bold uppercase tracking-[0.14em]", CAT_STYLE[x.category].chip)}>
              {x.name}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button type="button" onClick={onClasses} className="group/link inline-flex items-center gap-1.5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:text-volt">
            <span>
              {fmt(t.coaches.classesOf, { name: c.name.split(" ")[0] })} <span className="text-white/40">· {f.n(sessions.length)}{t.coaches.perWeek}</span>
            </span>
            <ArrowUpRight className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:-scale-x-100" />
          </button>
          <a href="#coaches" onClick={(e) => e.preventDefault()} aria-label={fmt(t.coaches.instagramAria, { name: c.name, handle: c.handle })} title={c.handle} className="grid size-9 shrink-0 place-items-center border border-white/15 text-white/60 transition-colors hover:border-volt hover:text-volt">
            <InstagramIcon className="size-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Trainers() {
  const { t, f, coaches } = useSite();
  const { showCoachClasses } = useBooking();
  const totalYears = coaches.reduce((sum, c) => sum + c.years, 0);
  return (
    <section id="coaches" className="relative overflow-hidden bg-ink-950 pb-36 pt-24 sm:pt-28 lg:pb-52">
      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={t.coaches.index}
            eyebrow={t.coaches.eyebrow}
            bgWord={t.coaches.bgWord}
            title={
              <>
                {t.coaches.titleA}
                <span className="text-blaze">{t.coaches.titleB}</span>
              </>
            }
            description={t.coaches.desc}
          />
          <div className="flex gap-10 lg:pb-2">
            <div>
              <p className="font-display text-5xl leading-none text-volt">{f.n(totalYears)}</p>
              <p className="mt-2 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/50">{t.coaches.yearsCombined}</p>
            </div>
            <div>
              <p className="font-display text-5xl leading-none text-blaze">{f.fa ? `${f.n(100)}٪` : "100%"}</p>
              <p className="mt-2 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/50">{t.coaches.certified}</p>
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {coaches.map((c, i) => (
            <TrainerCard key={c.id} c={c} className={i % 2 === 1 ? "lg:translate-y-12" : ""} onClasses={() => showCoachClasses(c.id)} />
          ))}
        </div>
      </Container>
      <Slant fill="#121212" accent="#ff5f1f" />
    </section>
  );
}
