import type { LucideIcon } from "lucide-react";
import { ArrowRight, Crosshair, Droplets, HeartPulse, Users } from "lucide-react";
import { CLASSES, COACH_MAP, SESSIONS, type ClassId, type ClassType } from "@/data/content";
import { scrollToId } from "@/lib/dom";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { DifficultyMeter } from "./ui/DifficultyMeter";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const INCLUDED: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Crosshair,
    title: "Coached, not watched",
    text: "Every rep is cued and corrected by a certified coach. No clipboard-from-across-the-room supervision.",
  },
  {
    icon: Users,
    title: "Capped at 16",
    text: "Small groups mean your name gets yelled across the room. In a good way.",
  },
  {
    icon: HeartPulse,
    title: "Your numbers on the wall",
    text: "Live heart-rate zones keep you honest when the music gets loud.",
  },
  {
    icon: Droplets,
    title: "Just bring water",
    text: "Towels, lockers, showers and cold brew on tap. We've got the rest.",
  },
];

function groupSize(classId: ClassId): number {
  return Math.max(0, ...SESSIONS.filter((session) => session.classId === classId).map((session) => session.capacity));
}

export function Classes({ onBook }: { onBook: (classId: ClassId) => void }) {
  return (
    <section id="classes" className="relative bg-ink pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="01 · The classes"
            title={
              <>
                Pick your
                <br />
                <span className="text-stroke">discipline.</span>
              </>
            }
            description="Three ways to train, one standard. Every session is coached, capped and built around a plan. Choose one, or mix all three. Most members do."
          />
          <Reveal delay={150} className="shrink-0">
            <Button variant="ghost" onClick={() => scrollToId("schedule")} icon={<ArrowRight className="h-4 w-4" />}>
              See the full schedule
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:pb-14">
          {CLASSES.map((cls, index) => (
            <ClassCard key={cls.id} cls={cls} index={index} onBook={() => onBook(cls.id)} />
          ))}
        </div>

        <Reveal className="mt-16 grid gap-px border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
          {INCLUDED.map((item) => (
            <div key={item.title} className="bg-ink p-6">
              <item.icon className="h-6 w-6 text-lime" strokeWidth={2} />
              <h3 className="display mt-5 text-3xl text-bone">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{item.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function ClassCard({ cls, index, onBook }: { cls: ClassType; index: number; onBook: () => void }) {
  const coach = COACH_MAP[cls.coachId];
  const facts = [
    { label: "Duration", value: `${cls.duration} min` },
    { label: "Calories", value: `~${cls.kcal}` },
    { label: "Group size", value: `${groupSize(cls.id)} max` },
  ];

  return (
    <Reveal delay={index * 120} className={cn("h-full", index === 1 && "lg:mt-14")}>
      <article className="group relative flex h-full flex-col border border-bone/10 bg-ink-800 transition-colors duration-300 hover:border-lime/60">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={cls.image}
            alt={`${cls.name} class in session at PulseFit Studio`}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink-800 via-ink-800/10 to-ink/40" />
          <div className="absolute left-4 top-4">
            <DifficultyMeter level={cls.level} />
          </div>
          {cls.popular && (
            <div className="absolute right-[-46px] top-[78px] hidden w-48 rotate-45 bg-neon py-1 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink md:block">
              Most popular
            </div>
          )}
          <h3 className="display absolute inset-x-0 bottom-0 p-5 text-5xl text-bone md:p-6 md:text-6xl">{cls.name}</h3>
        </div>

        {/* phones: the photo is too small for a corner ribbon, so the badge becomes a strip */}
        {cls.popular && (
          <div className="bg-neon py-2 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink md:hidden">
            Most popular class
          </div>
        )}

        <div className="flex flex-1 flex-col p-5 md:p-6 md:pt-5">
          <p className={cn("text-xs font-bold uppercase tracking-[0.22em]", cls.accent)}>{cls.tagline}</p>
          <p className="mt-4 leading-relaxed text-mist">{cls.description}</p>

          <ul className="mt-5 grid grid-cols-3 gap-px border border-bone/10 bg-bone/10">
            {facts.map((fact) => (
              <li key={fact.label} className="flex flex-col-reverse bg-ink-800 px-3 py-3">
                <span className="mt-1 text-xs uppercase tracking-[0.12em] text-mist">{fact.label}</span>
                <span className="display tabular text-2xl text-bone">{fact.value}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-2">
            {cls.tags.map((tag) => (
              <li
                key={tag}
                className="border border-bone/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-bone/80"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <div className="flex items-center gap-3 border-t border-bone/10 pt-5">
              <img
                src={coach.image}
                alt=""
                className="h-10 w-10 shrink-0 rounded-full object-cover object-[center_12%]"
              />
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-[0.18em] text-mist">Coached by</div>
                <div className="truncate text-sm font-semibold text-bone">{coach.name}</div>
              </div>
            </div>
            <Button
              className="mt-5 w-full"
              variant={cls.popular ? "neon" : "lime"}
              onClick={onBook}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Book {cls.short}
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
