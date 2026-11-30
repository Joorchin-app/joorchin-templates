import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CLASS_META,
  CLASS_NAMES,
  DAYS,
  PROGRAMS,
  TIMETABLE,
} from "../lib/data";
import { Reveal, SectionHead } from "./Chrome";

function todayIndex() {
  const js = new Date().getDay(); // 0 = Sunday
  return (js + 6) % 7; // 0 = Monday
}

export function Programs() {
  const [active, setActive] = useState(0);
  const current = PROGRAMS[active];

  return (
    <section id="programs" className="relative overflow-hidden bg-paper px-4 py-16 sm:px-8 sm:py-24">
      <SectionHead
        index="03"
        title={
          <>
            Six ways
            <br />
            to train here
          </>
        }
        kicker="Pick one and stay with it, or run two together — your membership covers every board in the building. Hover a line to see where it happens."
      />

      <div className="relative mt-12">
        {/* Hard-cropped photograph that snaps into the right-hand half */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[42%] lg:block">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.name}
              src={current.image}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-paper to-transparent" />
          <div className="absolute inset-0 border-l border-ink/20" />
          <span className="label absolute bottom-4 right-4 bg-forge px-2.5 py-1.5 text-[9px] text-paper-3">
            {current.index} / 06
          </span>
        </div>

        <div className="relative z-10 border-t border-ink/30">
          {PROGRAMS.map((program, i) => (
            <Reveal key={program.name} delay={Math.min(i * 0.04, 0.2)}>
              <a
                href="#join"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative block border-b border-ink/30 py-7 outline-offset-4"
              >
                <span
                  className={`absolute left-0 top-0 h-full w-[4px] bg-forge transition-opacity duration-300 ${
                    active === i ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div className="flex items-start gap-4 pl-4 sm:gap-6 sm:pl-6 lg:pr-[44%]">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="h-24 w-24 shrink-0 object-cover lg:hidden"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <span className="label text-[10px] text-stone transition-colors group-hover:text-forge">
                        {program.index}
                      </span>
                      <span className="label text-[10px] text-stone">{program.meta}</span>
                    </div>
                    <h3
                      className={`display mt-2 text-[clamp(1.85rem,5.2vw,4rem)] transition-colors duration-300 ${
                        active === i ? "text-forge" : "text-ink"
                      }`}
                    >
                      {program.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">
                      {program.detail}
                    </p>
                  </div>
                  <span className="label mt-2 hidden shrink-0 text-[11px] text-ink/60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-forge lg:block">
                    Join →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Timetable() {
  const today = todayIndex();

  return (
    <section id="timetable" className="bg-char px-4 py-16 text-paper sm:px-8 sm:py-24">
      <SectionHead
        index="04"
        dark
        title={
          <>
            The board,
            <br />
            week commencing
          </>
        }
        kicker="Sixty-two coached sessions a week, booked in the member app up to seven days ahead. Everything else — open floor, chalk, platforms — is simply there from five in the morning."
      />

      <Reveal className="mt-10">
        <div className="overflow-x-auto border-2 border-paper/40">
          <table className="w-full min-w-[780px] border-collapse bg-char text-left">
            <caption className="label border-b border-paper/25 bg-paper/10 px-4 py-3 text-left text-[9px] text-paper/60">
              Weekly class schedule · all times GMT · booking opens 7 days ahead
            </caption>
            <thead>
              <tr className="bg-paper text-ink">
                <th scope="col" className="label w-24 px-4 py-3 text-[10px]">
                  Time
                </th>
                {DAYS.map((day, i) => (
                  <th
                    key={day}
                    scope="col"
                    className={`label px-3 py-3 text-center text-[10px] ${
                      i === today ? "bg-forge text-paper-3" : ""
                    }`}
                  >
                    {day}
                    {i === today && <span className="mt-1 block text-[8px] opacity-80">Today</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TIMETABLE.map((row) => (
                <tr key={row.time} className="border-t border-paper/20">
                  <th
                    scope="row"
                    className="tnum label bg-paper/10 px-4 py-3 text-[12px] font-medium text-paper"
                  >
                    {row.time}
                  </th>
                  {row.slots.map((slot, i) => (
                    <td
                      key={`${row.time}-${i}`}
                      className={`border-l border-paper/15 p-1.5 align-top ${
                        i === today ? "bg-forge/10" : ""
                      }`}
                    >
                      {slot ? (
                        <div
                          className={`flex h-full flex-col justify-center px-2.5 py-2 transition-colors ${
                            i === today
                              ? "bg-forge text-ink"
                              : "bg-paper/95 text-ink hover:bg-ink hover:text-paper"
                          }`}
                        >
                          <span className="text-[12px] font-semibold leading-tight">
                            {CLASS_NAMES[slot]}
                          </span>
                          <span
                            className={`label mt-1 text-[8px] ${i === today ? "" : "opacity-70"}`}
                          >
                            {CLASS_META[slot]}
                          </span>
                        </div>
                      ) : (
                        <div className="h-full min-h-[46px]" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          {(Object.keys(CLASS_NAMES) as (keyof typeof CLASS_NAMES)[]).map((key) => (
            <li key={key} className="flex items-center gap-2">
              <span className="label border border-paper/40 px-1.5 py-0.5 text-[9px] text-forge">
                {key}
              </span>
              <span className="text-[13px] text-paper/70">{CLASS_NAMES[key]}</span>
            </li>
          ))}
        </ul>
        <a
          href="#join"
          className="label bg-forge px-6 py-4 text-center text-[11px] text-paper-3 transition-colors hover:bg-paper hover:text-ink"
        >
          Book a free week on the board
        </a>
      </Reveal>
    </section>
  );
}
