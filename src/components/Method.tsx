import { PRINCIPLES } from "../lib/data";
import { Reveal, SectionHead } from "./Chrome";

export function Method() {
  return (
    <section id="method" className="bg-paper px-4 py-16 sm:px-8 sm:py-24">
      <SectionHead
        index="02"
        title={
          <>
            Three rules,
            <br />
            kept for twelve years
          </>
        }
        kicker="Crucible is not a gym with a programme attached. It is a programme with a hall attached. Everything on the floor exists to serve these three rules — and members tell us it is the reason they stay past year two."
      />

      <div className="mt-12 border-t border-ink/25">
        {PRINCIPLES.map((principle, i) => (
          <Reveal key={principle.index} delay={i * 0.06}>
            <article className="group grid gap-5 border-b border-ink/25 py-9 md:grid-cols-[7rem_minmax(0,1fr)_minmax(0,18rem)] md:gap-10">
              <div className="flex items-start gap-4 md:block">
                <span className="display text-[clamp(2.5rem,7vw,4.5rem)] text-ink/20 transition-colors duration-500 group-hover:text-forge">
                  {principle.index}
                </span>
              </div>

              <div>
                <h3 className="display max-w-[15ch] text-[clamp(1.75rem,3.6vw,3rem)] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink/75">
                  {principle.body}
                </p>
              </div>

              <ul className="flex flex-col gap-2 md:pt-2">
                {principle.tags.map((tag) => (
                  <li
                    key={tag}
                    className="label flex items-center gap-3 border-b border-ink/15 pb-2 text-[10px] text-stone"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-forge" />
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
