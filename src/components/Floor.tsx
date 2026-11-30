import { EQUIPMENT } from "../lib/data";
import { Reveal, SectionHead } from "./Chrome";

export function Floor() {
  return (
    <section id="floor" className="bg-paper px-4 py-16 sm:px-8 sm:py-24">
      <SectionHead
        index="08"
        title={
          <>
            Under one
            <br />
            foundry roof
          </>
        }
        kicker="Built in 1871 to cast railway fittings, emptied in 1998, opened as a training hall in 2014. Brick, steel, rubber and chalk — and not a single screen on the wall."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)]">
        <Reveal className="relative">
          <img
            src="images/floor-detail.jpg"
            alt="Chalk bowl and bumper plates on the platform"
            className="aspect-[3/4] h-full w-full object-cover sm:aspect-[4/3] lg:aspect-[3/4]"
            loading="lazy"
          />
          <div className="absolute inset-0 border border-ink/20" />
          <span className="label absolute bottom-4 left-4 bg-paper/95 px-3 py-2 text-[9px] text-ink">
            Chalk is free. Always has been.
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="h-full border-2 border-ink bg-paper-3 p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4 border-b-2 border-ink pb-4">
              <h3 className="display text-[clamp(1.5rem,3vw,2.25rem)]">Equipment register</h3>
              <span className="label text-[9px] text-forge">Rev. 2026.1</span>
            </div>

            <dl className="mt-2">
              {EQUIPMENT.map(([key, value], i) => (
                <div
                  key={key}
                  className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/20 py-4 ${
                    i % 2 === 1 ? "" : ""
                  }`}
                >
                  <dt className="label text-[10px] text-stone">{key}</dt>
                  <dd className="tnum text-right font-mono text-[14.5px] font-medium text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-ink/25 p-4">
                <p className="label text-[9px] text-forge">Included</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/75">
                  Chalk, belts, sleeves, straps, headphones hooks, day lockers and the sauna.
                </p>
              </div>
              <div className="border border-ink/25 p-4">
                <p className="label text-[9px] text-forge">Never any</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/75">
                  Mirrors, queues for a rack, music competitions, or a sales desk at the door.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal>
          <div className="relative overflow-hidden">
            <img
              src="images/entrance.jpg"
              alt="The foundry entrance on Kelham Island at dusk"
              className="aspect-[16/9] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
              <p className="label text-[9px] text-[#e0490f]">Unit 4 · The orange loading door</p>
              <p className="display mt-2 text-[clamp(1.4rem,3vw,2.4rem)] text-paper">
                Kelham Island, Sheffield
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col justify-between gap-6 border-2 border-ink bg-forge p-6 text-ink sm:p-8">
            <div>
              <p className="label text-[10px]">Getting here</p>
              <p className="mt-4 text-[16px] leading-relaxed">
                Three minutes on foot from Shalesmoor tram. Twelve spaces behind the loading door,
                free after 18:00 and all weekend. Covered racks for eight bikes by the side gate.
              </p>
            </div>
            <ul className="space-y-2.5 border-t border-ink/30 pt-5">
              {[
                ["Address", "Unit 4, The Old Foundry, Sheffield S3 8SB"],
                ["Phone", "0114 496 0118"],
                ["Email", "hello@cruciblestrength.co.uk"],
              ].map(([k, v]) => (
                <li key={k} className="flex flex-wrap items-baseline justify-between gap-3">
                  <span className="label text-[9px]">{k}</span>
                  <span className="font-mono text-[13.5px] font-medium">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
