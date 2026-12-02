import { QUOTES, RESULTS, WEEK } from "@/data/seed";
import { Reveal, SectionHead } from "@/components/ui";

function initials(name: string) {
  return name
    .replace(".", "")
    .split(" ")
    .map((p) => p[0])
    .join("");
}

export function Results() {
  return (
    <section id="results" className="border-b border-ink bg-paper-2/50">
      <div className="px-4 pt-16 sm:px-6 lg:pl-24 lg:pr-10 lg:pt-24">
        <SectionHead
          n="04"
          label="Results"
          title={
            <>
              The card, <span className="text-flame">printed.</span>
            </>
          }
          intro="Five recent blocks, straight from the training log. Baseline tested in week one, retested in week twelve, no rounding up."
        />
      </div>

      <div className="mt-10 px-4 pb-6 sm:px-6 lg:pl-24 lg:pr-10">
        <Reveal>
          <div className="overflow-x-auto border border-ink">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">
                Client results across recent twelve and sixteen week coaching blocks
              </caption>
              <thead>
                <tr className="bg-ink text-paper">
                  {[
                    "Athlete",
                    "Block",
                    "Age",
                    "Lift",
                    "Week 1",
                    "Week 12",
                    "Change",
                    "Adherence",
                  ].map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="label px-4 py-3 font-semibold first:pl-5 last:pr-5"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RESULTS.map((r, i) => {
                  const delta = r.after - r.before;
                  const pct = Math.round((delta / r.before) * 100);
                  return (
                    <tr
                      key={r.athlete}
                      className={`group border-t border-ink/15 transition-colors hover:bg-flame/10 ${
                        i % 2 === 1 ? "bg-paper/70" : "bg-paper"
                      }`}
                    >
                      <th
                        scope="row"
                        className="px-4 py-4 pl-5 text-[0.95rem] font-semibold first:pl-5"
                      >
                        {r.athlete}
                      </th>
                      <td className="px-4 py-4 text-sm text-ink/70">{r.block}</td>
                      <td className="tnum px-4 py-4 text-sm text-ink/70">{r.age}</td>
                      <td className="px-4 py-4 text-sm text-ink/70">{r.metric}</td>
                      <td className="tnum px-4 py-4 text-sm text-ink/70">
                        {r.before.toFixed(1)} {r.unit}
                      </td>
                      <td className="tnum px-4 py-4 text-[0.95rem] font-semibold">
                        {r.after.toFixed(1)} {r.unit}
                      </td>
                      <td className="tnum px-4 py-4">
                        <span className="bg-flame px-2 py-1 text-[0.8rem] font-bold text-paper">
                          +{delta.toFixed(1)} {r.unit} · +{pct}%
                        </span>
                      </td>
                      <td className="tnum px-4 py-4 pr-5">
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          <span className="h-1.5 w-16 bg-rule">
                            <span
                              className="block h-1.5 bg-ink"
                              style={{ width: `${r.adherence}%` }}
                            />
                          </span>
                          {r.adherence}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="label text-warm">Source: Halftime Strength training log · block 36–41</p>
          <p className="label text-warm">Figures in kilograms, bodyweight in kg</p>
        </div>
      </div>

      {/* Pull quotes */}
      <div className="grid gap-px border-t border-ink bg-ink/15 lg:grid-cols-3 lg:pl-16">
        {QUOTES.map((q, i) => (
          <Reveal key={q.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col justify-between bg-paper p-6 sm:p-8">
              <blockquote className="font-serif text-[clamp(1.25rem,1.8vw,1.5rem)] italic leading-[1.4] text-ink/90">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4 border-t border-ink/15 pt-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-ink text-[0.8rem] font-bold tracking-wider text-paper">
                  {initials(q.name)}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{q.name}</span>
                  <span className="label block text-warm">{q.detail}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function TheWeek() {
  return (
    <section id="week" className="border-b border-ink">
      <div className="px-4 pt-16 sm:px-6 lg:pl-24 lg:pr-10 lg:py-24">
        <SectionHead
          n="05"
          label="The week"
          title={
            <>
              What a week
              <br />
              actually <span className="text-flame">looks like.</span>
            </>
          }
          intro="A representative week from block 41 — lower/upper, push/pull, three hard sessions and one optional. Written around a 7am–6pm working day."
        />

        <Reveal>
          <div className="mt-10 overflow-x-auto border border-ink">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <caption className="sr-only">Sample training week</caption>
              <thead>
                <tr className="border-b border-ink bg-paper-2">
                  {["Day", "Session", "Focus", "Lane", "Minutes"].map((h) => (
                    <th key={h} scope="col" className="label px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WEEK.map((row) => {
                  const rest = row.mins === 0;
                  return (
                    <tr
                      key={row.day}
                      className={`border-b border-ink/12 transition-colors last:border-b-0 hover:bg-flame/8 ${
                        rest ? "text-warm" : ""
                      }`}
                    >
                      <th scope="row" className="display px-4 py-4 text-[1.15rem]">
                        {row.day}
                      </th>
                      <td className={`px-4 py-4 text-[0.95rem] ${rest ? "" : "font-semibold"}`}>
                        {row.session}
                      </td>
                      <td className="px-4 py-4 text-sm text-ink/70">{row.focus}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`tnum inline-grid h-7 w-7 place-items-center text-[0.75rem] font-bold ${
                            row.lane === "—" ? "text-warm" : "bg-flame text-paper"
                          }`}
                        >
                          {row.lane}
                        </span>
                      </td>
                      <td className="tnum px-4 py-4 text-sm">
                        {row.mins ? `${row.mins}′` : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            ["Total hard work", "3h 50m", "Across five sessions"],
            ["Time under the bar", "1h 45m", "Main lifts only"],
            ["Recovery budget", "8h sleep", "Non-negotiable"],
          ].map(([label, value, note]) => (
            <div key={label} className="border-t-2 border-ink pt-4">
              <p className="label text-flame">{label}</p>
              <p className="display tnum mt-2 text-[2rem]">{value}</p>
              <p className="mt-1 text-sm text-warm">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
