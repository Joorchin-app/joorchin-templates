import gymImg from "@/assets/gym-floor.jpg";
import { PROGRAMS, type Program } from "@/data/seed";
import { Reveal, SectionHead } from "@/components/ui";

function Includes({ p, invert = false }: { p: Program; invert?: boolean }) {
  return (
    <ul className={`mt-6 border-t ${invert ? "border-paper/25" : "border-ink/20"}`}>
      {p.includes.map((line) => (
        <li
          key={line}
          className={`flex items-start gap-3 border-b py-3 text-[0.95rem] leading-snug ${
            invert ? "border-paper/15 text-paper/80" : "border-ink/10 text-ink/80"
          }`}
        >
          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-flame" />
          {line}
        </li>
      ))}
    </ul>
  );
}

function Meta({ p, invert = false }: { p: Program; invert?: boolean }) {
  const cell = `flex-1 ${invert ? "border-paper/25" : "border-ink/20"}`;
  return (
    <div className={`mt-6 flex gap-6 border-t pt-4 ${invert ? "border-paper/25" : "border-ink/20"}`}>
      <div className={cell}>
        <span className="label block text-flame">Duration</span>
        <span className={`mt-1 block text-sm ${invert ? "text-paper/80" : "text-ink/80"}`}>
          {p.duration}
        </span>
      </div>
      <div className={cell}>
        <span className="label block text-flame">Cadence</span>
        <span className={`mt-1 block text-sm ${invert ? "text-paper/80" : "text-ink/80"}`}>
          {p.cadence}
        </span>
      </div>
      <div className={`${cell} text-right`}>
        <span className="label block text-flame">From</span>
        <span
          className={`display tnum mt-1 block text-[1.5rem] ${invert ? "text-paper" : "text-ink"}`}
        >
          {p.price}
          <span className="text-[0.5em] font-sans font-semibold"> /mo</span>
        </span>
      </div>
    </div>
  );
}

function Cta({ invert = false, children }: { invert?: boolean; children: React.ReactNode }) {
  return (
    <a
      href="#book"
      className={`label mt-6 inline-block px-5 py-3 transition-colors ${
        invert ? "bg-flame text-paper hover:bg-paper hover:text-ink" : "bg-ink text-paper hover:bg-flame"
      }`}
    >
      {children}
    </a>
  );
}

export function Programs() {
  const [online, hybrid, ret] = PROGRAMS;

  return (
    <section id="programs" className="border-b border-ink">
      <div className="px-4 pt-16 sm:px-6 lg:pl-24 lg:pr-10 lg:pt-24">
        <SectionHead
          n="03"
          label="Programmes"
          title={
            <>
              Three ways to
              <br />
              work with <span className="text-flame">me.</span>
            </>
          }
          intro="Same coaching standard, different amounts of contact. Every option starts with a free call and a baseline test — nobody signs anything before we've spoken."
        />
      </div>

      {/* Lane 01 — asymmetric, text heavy */}
      <div className="px-4 py-14 sm:px-6 lg:pl-24 lg:pr-10 lg:py-20">
        <Reveal>
          <article className="grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4">
                <span className="label bg-flame px-3 py-2 text-paper">{online.lane}</span>
                <span className="label text-warm">{online.kicker}</span>
              </div>
              <h3 className="display mt-5 text-[clamp(2.2rem,5vw,3.8rem)]">{online.name}</h3>
              <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-ink/75">
                {online.blurb}
              </p>
              <Includes p={online} />
              <Meta p={online} />
              <Cta>Apply for online coaching</Cta>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border border-ink/25 p-6">
                <p className="label text-flame">Who it suits</p>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-ink/75">
                  You have a gym within reach and three hours you can protect. You want the
                  thinking done for you and a coach in your ear every week.
                </p>
                <div className="mt-6 border-t border-ink/15 pt-4">
                  <p className="label text-flame">Next intake</p>
                  <p className="tnum display mt-2 text-[1.6rem]">Mon 14 Apr · 4 spots</p>
                </div>
                <div className="mt-4 border-t border-ink/15 pt-4">
                  <p className="label text-flame">Typical first result</p>
                  <p className="mt-2 text-[0.975rem] text-ink/75">
                    +18% across the four reference lifts by week 12.
                  </p>
                </div>
              </div>
            </aside>
          </article>
        </Reveal>
      </div>

      {/* Lane 02 — inverted panel with image */}
      <Reveal>
        <article className="grid border-y border-ink bg-ink text-paper lg:grid-cols-12">
          <div className="px-4 py-14 sm:px-6 lg:col-span-7 lg:py-20 lg:pl-24 lg:pr-10">
            <div className="flex flex-wrap items-center gap-4">
              <span className="label bg-flame px-3 py-2 text-paper">{hybrid.lane}</span>
              <span className="label text-paper/60">{hybrid.kicker}</span>
            </div>
            <h3 className="display mt-5 text-[clamp(2.2rem,5vw,3.8rem)]">{hybrid.name}</h3>
            <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-paper/75">
              {hybrid.blurb}
            </p>
            <Includes p={hybrid} invert />
            <Meta p={hybrid} invert />
            <Cta invert>Book the floor assessment</Cta>
          </div>
          <div className="relative min-h-[260px] lg:col-span-5">
            <img
              src={gymImg}
              alt="The Halftime Strength training floor at dawn"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/10 to-transparent" />
            <p className="label absolute bottom-4 right-4 text-paper/80">
              Platform 1 · 06:30
            </p>
          </div>
        </article>
      </Reveal>

      {/* Lane 03 — offset to the right */}
      <div className="px-4 py-14 sm:px-6 lg:pl-24 lg:pr-10 lg:py-20">
        <Reveal>
          <article className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <aside className="order-2 lg:order-1 lg:col-span-4">
              <div className="border-l-2 border-flame pl-5">
                <p className="label text-flame">Who it suits</p>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-ink/75">
                  You're coming back from a baby, an operation or a long absence, and you want
                  someone who will read the physio notes before writing the first session.
                </p>
                <div className="mt-6 border-t border-ink/15 pt-4">
                  <p className="label text-flame">Clearance</p>
                  <p className="mt-2 text-[0.975rem] text-ink/75">
                    Bring your report — we'll call them if you'd like us to.
                  </p>
                </div>
              </div>
            </aside>
            <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className="label border border-ink px-3 py-2">{ret.lane}</span>
                <span className="label text-warm">{ret.kicker}</span>
              </div>
              <h3 className="display mt-5 text-[clamp(2.2rem,5vw,3.8rem)]">{ret.name}</h3>
              <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-ink/75">
                {ret.blurb}
              </p>
              <Includes p={ret} />
              <Meta p={ret} />
              <Cta>Ask about Return-to-Lift</Cta>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
