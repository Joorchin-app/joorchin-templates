import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import chalkImg from "@/assets/chalk-detail.jpg";
import { PAINS, PHASES } from "@/data/seed";
import { Reveal, SectionHead } from "@/components/ui";

export function Pains() {
  return (
    <section className="ruled border-b border-ink bg-paper-2/60">
      <div className="px-4 py-16 sm:px-6 lg:pl-24 lg:pr-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="label flex items-center gap-3 text-flame">
              <span className="tnum">Signal</span>
              <span className="h-px w-8 bg-rule" />
              <span className="text-warm">The usual story</span>
            </div>
            <h2 className="display mt-5 text-[clamp(2.2rem,5vw,3.6rem)]">
              You've tried
              <br />
              everything.
            </h2>
            <p className="mt-5 max-w-[34ch] text-[1.0625rem] leading-relaxed text-ink/70">
              Not a motivation problem. A plan problem — nobody has ever given you the same
              thing they'd give an athlete: a written progression, a reason for it, and someone
              checking it on Tuesday.
            </p>
          </div>

          <ul className="lg:col-span-8">
            {PAINS.map((pain, i) => (
              <li
                key={pain.n}
                className="border-t border-ink/15 first:border-t-0"
              >
                <Reveal delay={i * 0.05}>
                  <div className="group flex items-start gap-5 py-6 sm:gap-8">
                    <span className="tnum display mt-1 text-[1.6rem] text-flame transition-transform group-hover:-translate-y-0.5">
                      {pain.n}
                    </span>
                    <p className="max-w-[54ch] text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.55] text-ink/85">
                      {pain.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function CoachNote() {
  return (
    <section id="coach" className="border-b border-ink bg-paper">
      <div className="px-4 py-16 sm:px-6 lg:pl-24 lg:pr-10 lg:py-24">
        <div className="flex flex-wrap items-center gap-3 border-b border-ink pb-4">
          <span className="label bg-flame px-3 py-2 text-paper">The coach</span>
          <span className="label text-warm">Dara Osei · founder, Halftime Strength</span>
          <span className="label tnum ml-auto hidden text-warm sm:block">
            Est. 2015 · Bermondsey
          </span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2.2rem,4.6vw,3.6rem)]">
              I don't run
              <br />
              bootcamp. I run
              <br />
              <span className="text-flame">twelve weeks,</span>
              <br />
              written down.
            </h2>
            <p className="mt-6 font-serif text-[1.35rem] italic leading-[1.4] text-ink/80">
              “If it isn't written on a sheet with your name on it, it isn't a programme — it's
              a mood.”
            </p>
            <div className="mt-8 flex items-center gap-4 border-t border-ink/20 pt-6">
              <span className="grid h-12 w-12 place-items-center bg-ink text-[0.8rem] font-bold tracking-widest text-paper">
                DO
              </span>
              <div>
                <p className="font-serif text-[1.6rem] italic leading-none">Dara Osei</p>
                <p className="label mt-1 text-warm">Head coach · MSc · UKSCA</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1.0625rem] leading-[1.75] text-ink/80 [&::first-letter]:float-left [&::first-letter]:mr-3 [&::first-letter]:mt-1 [&::first-letter]:font-[Anton] [&::first-letter]:text-[4.2rem] [&::first-letter]:leading-[0.82] [&::first-letter]:text-flame">
              I started at twenty-four, two years into physio waiting rooms, with a surgeon who
              told me to stop squatting and no one who could tell me what I actually was allowed
              to do. So I read everything, did the MSc at Loughborough, took the UKSCA
              accreditation, and spent the next eleven years learning to write the smallest
              programme that still works.
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <p className="text-[1rem] leading-[1.75] text-ink/75">
                Today the studio is seven platforms on Ossory Road and a laptop full of video
                reviews. I take twenty-four clients at a time — that's the number I can actually
                watch set by set — and every block is written by hand on a Sunday night.
              </p>
              <p className="text-[1rem] leading-[1.75] text-ink/75">
                No challenges, no leaderboards, no 6am bootcamp in the rain. Just a measured
                plan, a coach who has read your scan, and a sheet that tells you exactly what
                Tuesday is for.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-ink bg-ink/15 sm:grid-cols-4">
              {[
                ["24", "clients at a time"],
                ["41", "blocks completed"],
                ["2", "refunds in 11 years"],
                ["7am", "studio opens"],
              ].map(([n, l]) => (
                <div key={l} className="bg-paper px-4 py-4">
                  <dt className="display tnum text-[1.75rem] text-flame">{n}</dt>
                  <dd className="label mt-1 leading-[1.4] text-warm">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Method() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 55%"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="method" className="border-b border-ink">
      <div className="px-4 pt-16 sm:px-6 lg:pl-24 lg:pr-10 lg:pt-24">
        <SectionHead
          n="02"
          label="The method"
          title={
            <>
              Four phases.
              <br />
              Nothing <span className="text-flame">guessed.</span>
            </>
          }
          intro="Every block runs the same skeleton because it works: measure first, build capacity, add load, then prove it. What changes is the detail — your lifts, your injuries, your week."
        />
      </div>

      <div className="relative mt-12 h-52 overflow-hidden border-y border-ink lg:h-72">
        <img
          src={chalkImg}
          alt="Chalk and a barbell sleeve on the bench"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/25 mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/80 to-transparent px-4 py-4 sm:px-6 lg:pl-24">
          <p className="label text-paper/80">Halftime Strength · Unit 7, Ossory Road</p>
          <p className="label tnum text-paper/80">Block 41 · Week 3 of 12</p>
        </div>
      </div>

      <div ref={ref} className="px-4 py-14 sm:px-6 lg:pl-24 lg:pr-10 lg:py-20">
        <div className="relative">
          <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-rule lg:block" />
          <motion.div
            style={{ scaleX }}
            className="absolute left-0 right-0 top-[7px] hidden h-[3px] origin-left bg-flame lg:block"
          />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PHASES.map((phase, i) => (
              <li key={phase.n} className="relative">
                <Reveal delay={i * 0.07}>
                  <span className="relative z-10 hidden h-4 w-4 rounded-full border-[3px] border-flame bg-paper lg:block" />
                  <span className="display block text-[clamp(2.6rem,4vw,3.6rem)] leading-none text-flame lg:mt-6">
                    {phase.n}
                  </span>
                  <span className="label mt-3 block text-warm">{phase.days}</span>
                  <h3 className="display mt-2 text-[1.6rem] leading-[1.05]">{phase.title}</h3>
                  <p className="mt-3 max-w-[36ch] text-[0.975rem] leading-relaxed text-ink/70">
                    {phase.body}
                  </p>
                  <p className="label mt-4 inline-block border border-ink/25 px-3 py-2 text-ink/70">
                    → {phase.output}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
