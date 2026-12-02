import { useState } from "react";
import { FAQS } from "@/data/seed";
import { Reveal, SectionHead } from "@/components/ui";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-ink bg-paper-2/60">
      <div className="px-4 py-16 sm:px-6 lg:pl-24 lg:pr-10 lg:py-24">
        <SectionHead
          n="09"
          label="Straight answers"
          title={
            <>
              The six questions
              <br />
              everyone <span className="text-flame">asks.</span>
            </>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-5">
            <ul className="border-t border-ink">
              {FAQS.map((item, i) => {
                const on = open === i;
                return (
                  <li key={item.q} className="border-b border-ink/20">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(on ? null : i)}
                        aria-expanded={on}
                        className="group flex w-full items-start gap-5 py-5 text-left"
                      >
                        <span className="tnum label mt-1.5 w-8 shrink-0 text-flame">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`flex-1 text-[clamp(1.05rem,1.7vw,1.3rem)] font-semibold leading-snug transition-colors ${
                            on ? "text-flame" : "text-ink group-hover:text-flame"
                          }`}
                        >
                          {item.q}
                        </span>
                        <span
                          aria-hidden
                          className={`mt-1 grid h-7 w-7 shrink-0 place-items-center border border-ink/30 text-lg leading-none transition-transform ${
                            on ? "rotate-45 border-flame text-flame" : "text-ink"
                          }`}
                        >
                          +
                        </span>
                      </button>
                    </h3>
                    <div
                      className={`grid transition-all duration-300 ${
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[62ch] pb-6 pl-13 text-[1rem] leading-relaxed text-ink/75">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <Reveal>
          <div className="mt-14 grid gap-6 border-t-2 border-ink pt-8 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <h3 className="display text-[clamp(1.8rem,3.5vw,2.8rem)]">
                Still not sure? Ask me directly.
              </h3>
              <p className="mt-3 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink/70">
                I read every message myself — usually back within a few hours, 7am to 8pm.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:items-end sm:justify-center">
              <a
                href="#book"
                className="label bg-ink px-6 py-4 text-center text-paper transition-colors hover:bg-flame"
              >
                Book the free call
              </a>
              <a
                href="mailto:dara@halftimestrength.co.uk"
                className="label border border-ink px-6 py-4 text-center transition-colors hover:border-flame hover:text-flame"
              >
                Email Dara
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
