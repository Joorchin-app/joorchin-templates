import heroImg from "@/assets/hero-coach.jpg";
import { CREDENTIALS, HERO_STATS } from "@/data/seed";
import { Counter, GuaranteeStamp, Reveal } from "@/components/ui";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-ink pt-16">
      {/* Portrait — desktop only, bleeds off the right edge */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[53%] lg:block">
        <img
          src={heroImg}
          alt="Coach Dara Osei on the platform at Halftime Strength"
          className="h-full w-full object-cover object-[62%_22%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #F3EFE6 0%, rgba(243,239,230,0.93) 32%, rgba(243,239,230,0.55) 50%, rgba(243,239,230,0.16) 66%, rgba(243,239,230,0) 82%)",
          }}
        />
        <div className="absolute inset-y-0 left-0 w-px bg-ink/10" />
      </div>

      <div className="relative z-10 px-4 pt-12 sm:px-6 lg:pb-10 lg:pl-24 lg:pr-10 lg:pt-16">
        <div className="lg:w-[64%]">
          <Reveal>
            <div className="label flex flex-wrap items-center gap-3 text-flame">
              <span className="tnum">LANE 01</span>
              <span className="h-px w-10 bg-flame/60" />
              <span className="text-warm">1:1 strength coaching · Bermondsey &amp; online</span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="display mt-7 text-[clamp(3.4rem,11vw,9rem)] lg:w-[124%]">
              Stop
              <br />
              starting
              <br />
              <span className="block text-flame lg:ml-[56%]">over.</span>
            </h1>
          </Reveal>

          <div className="mt-8 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
            <Reveal delay={0.12}>
              <p className="max-w-[46ch] font-serif text-[clamp(1.25rem,2vw,1.6rem)] italic leading-[1.35] text-ink/85">
                Twelve weeks. Three sessions a week. One coach who writes the plan by hand,
                watches every working set, and tells you exactly when to push.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#book"
                  className="label bg-ink px-6 py-4 text-paper transition-colors hover:bg-flame"
                >
                  Book the free 30-min call
                </a>
                <a
                  href="#method"
                  className="label border-b-2 border-flame pb-1 text-ink transition-colors hover:text-flame"
                >
                  See the 12-week method ↓
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-warm">
                {CREDENTIALS.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-flame" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="hidden sm:block lg:absolute lg:right-[6%] lg:top-[46%]">
              <GuaranteeStamp />
            </Reveal>
          </div>
        </div>

        {/* Mobile portrait */}
        <div className="relative mt-10 lg:hidden">
          <img
            src={heroImg}
            alt="Coach Dara Osei on the platform at Halftime Strength"
            className="aspect-[4/5] w-full object-cover object-[62%_18%]"
          />
          <div className="absolute left-0 top-0 h-16 w-16 border-r border-b border-flame" />
          <div className="absolute -bottom-6 right-0 sm:right-4">
            <GuaranteeStamp />
          </div>
        </div>
      </div>

      {/* Stat strip */}
      <div className="relative z-10 mt-16 grid grid-cols-2 border-t border-ink bg-paper lg:mt-10 lg:grid-cols-4">
        {HERO_STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={[
              "px-4 py-6 sm:px-6",
              i % 2 === 1 ? "border-l border-rule" : "",
              i >= 2 ? "border-t border-rule lg:border-t-0" : "",
              i > 0 ? "lg:border-l lg:border-rule" : "",
              i === 0 ? "lg:pl-24" : "",
            ].join(" ")}
          >
            <div className="display text-[clamp(2.2rem,4vw,3.4rem)] text-ink">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <div className="label mt-2 max-w-[22ch] leading-[1.5] text-warm">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
