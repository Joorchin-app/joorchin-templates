import { COACHES } from "../lib/data";
import { Reveal, SectionHead } from "./Chrome";

export function Coaches() {
  return (
    <section id="coaches" className="bg-paper-2 px-4 py-16 sm:px-8 sm:py-24">
      <SectionHead
        index="05"
        title={
          <>
            Fourteen coaches.
            <br />
            These four lead
          </>
        }
        kicker="Nobody here works the desk and the floor at the same time. Every coach holds a current qualification, lifts in front of the members they program for, and is on the platform during your session."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <div className="relative">
            <img
              src="images/coaches.jpg"
              alt="Four Crucible coaches on the platform"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 border border-ink/20" />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-ink/85 px-4 py-3">
              <span className="label text-[9px] text-paper/70">Head office of the platform</span>
              <span className="label text-[9px] text-[#e0490f]">Sheffield · S3 8SB</span>
            </div>
          </div>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/70">
            Every member is assigned a lead coach in week one. They write your block, review it every
            six weeks, and are the person who notices when you have stopped turning up.
          </p>
        </Reveal>

        <div className="border-t-2 border-ink">
          {COACHES.map((coach, i) => (
            <Reveal key={coach.name} delay={i * 0.06}>
              <article className="group border-b border-ink/25 py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="display text-[clamp(1.7rem,3.6vw,2.75rem)] text-ink transition-colors group-hover:text-forge">
                    {coach.name}
                  </h3>
                  <span className="label text-[10px] text-forge">{coach.role}</span>
                </div>
                <p className="label mt-2 text-[9px] text-stone">{coach.credentials}</p>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">{coach.bio}</p>

                <dl className="mt-5 grid grid-cols-3 border border-ink/25 bg-paper">
                  {[
                    ["Back squat", coach.lifts.squat],
                    ["Snatch", coach.lifts.snatch],
                    ["Clean & jerk", coach.lifts.cj],
                  ].map(([k, v], idx) => (
                    <div
                      key={k}
                      className={`px-3 py-3 ${idx > 0 ? "border-l border-ink/20" : ""}`}
                    >
                      <dt className="label text-[8px] text-stone">{k}</dt>
                      <dd className="tnum mt-1.5 font-mono text-[15px] font-semibold text-ink">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
