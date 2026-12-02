import { ArrowRight } from "lucide-react";
import { CLASSES, COACHES, SESSIONS, type Coach, type CoachId } from "@/data/content";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

function disciplineOf(coach: Coach): string {
  return CLASSES.find((cls) => cls.coachId === coach.id)?.short ?? "Coach";
}

export function Trainers({ onSelectCoach }: { onSelectCoach: (coachId: CoachId) => void }) {
  return (
    <section id="coaches" className="relative bg-ink py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="03 · The coaches"
          title={
            <>
              They show up.
              <br />
              <span className="text-stroke">So you will too.</span>
            </>
          }
          description="Certified, obsessed and in your corner. Every PulseFit coach teaches at least six classes a week, so the person on the poster is the person holding the stopwatch."
        />

        <div className="mx-auto mt-14 grid max-w-xl gap-6 lg:max-w-none lg:grid-cols-3">
          {COACHES.map((coach, index) => (
            <CoachCard key={coach.id} coach={coach} index={index} onSelect={() => onSelectCoach(coach.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CoachCard({ coach, index, onSelect }: { coach: Coach; index: number; onSelect: () => void }) {
  const perWeek = SESSIONS.filter((session) => session.coachId === coach.id).length;
  const facts = [
    { label: "Years coaching", value: String(coach.years) },
    { label: "Classes a week", value: String(perWeek) },
  ];

  return (
    <Reveal delay={index * 120} className="h-full">
      <article className="group relative flex h-full flex-col border border-bone/10 bg-ink-800 transition-colors duration-300 hover:border-neon/60">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={coach.image}
            alt={`${coach.name}, ${coach.role} at PulseFit Studio`}
            className="h-full w-full object-cover object-[center_15%] transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink-800 via-ink-800/25 to-transparent" />
          <div className="absolute left-5 top-5 flex items-center gap-2 bg-ink/75 px-2.5 py-1.5 backdrop-blur-sm">
            <span className={cn("h-2 w-2", coach.dot)} />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-bone">{disciplineOf(coach)}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-lime">{coach.role}</p>
            <h3 className="display mt-2 text-5xl text-bone">{coach.name}</h3>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <blockquote className="border-l-2 border-neon pl-4 leading-relaxed text-bone/90">“{coach.quote}”</blockquote>

          <ul className="mt-5 flex flex-wrap gap-2">
            {coach.certs.map((cert) => (
              <li
                key={cert}
                className="border border-bone/15 bg-ink px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-bone/80"
              >
                {cert}
              </li>
            ))}
          </ul>

          <ul className="mt-5 grid grid-cols-2 gap-px border border-bone/10 bg-bone/10">
            {facts.map((fact) => (
              <li key={fact.label} className="flex flex-col-reverse bg-ink-800 px-3 py-3">
                <span className="mt-1 text-xs uppercase tracking-[0.12em] text-mist">{fact.label}</span>
                <span className="display tabular text-3xl text-bone">{fact.value}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-mist">
            Favorite move <span className="font-semibold text-bone">— {coach.favMove}</span>
          </p>

          <div className="mt-auto pt-6">
            <Button className="w-full" variant="ghost" onClick={onSelect} icon={<ArrowRight className="h-4 w-4" />}>
              See {coach.first}'s classes
            </Button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
