import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  flushLeadQueue,
  queuedLeadCount,
  submitLead,
  type BackendStatus,
  type LeadPayload,
} from "../lib/backend";
import { FAQS, HOURS } from "../lib/data";
import { Reveal, SectionHead } from "./Chrome";

type FormState = "idle" | "submitting" | "sent" | "queued" | "error";

const GOALS = [
  "Get stronger",
  "Lose body fat",
  "Return from injury",
  "Compete in weightlifting",
  "Improve conditioning",
  "Complete beginner",
];

const LEVELS = ["Never trained with a bar", "Some experience", "Training regularly already"];

function defaultStart() {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 10);
}

const fieldClass =
  "w-full border-2 border-ink bg-paper px-3 py-3 text-[15px] text-ink placeholder:text-stone focus:bg-paper-3 focus:outline-none";

export function Join({ status }: { status: BackendStatus }) {
  const [state, setState] = useState<FormState>("idle");
  const [sent, setSent] = useState<LeadPayload | null>(null);
  const [error, setError] = useState("");
  const [queued, setQueued] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    setQueued(queuedLeadCount());
  }, [state]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload: LeadPayload = {
      fullName: String(data.get("fullName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      goal: String(data.get("goal") ?? GOALS[0]),
      level: String(data.get("level") ?? LEVELS[0]),
      startDate: String(data.get("startDate") ?? defaultStart()),
      source: "website-free-week",
    };

    if (!payload.fullName || !payload.email || !payload.phone) {
      setError("Name, email and phone are all needed so a coach can reply.");
      setState("error");
      return;
    }

    setState("submitting");
    setError("");
    const outcome = await submitLead(payload);
    setSent(payload);
    setQueued(queuedLeadCount());

    if (outcome.state === "sent") {
      setState("sent");
    } else if (outcome.state === "queued") {
      setState("queued");
    } else {
      setError(outcome.message);
      setState("error");
    }
  }

  return (
    <>
      <section id="join" className="relative overflow-hidden bg-forge px-4 py-16 sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 hidden h-[420px] w-[420px] rounded-full border-[3px] border-ink/15 lg:block" />
        <div className="pointer-events-none absolute -right-10 top-40 hidden h-[260px] w-[260px] rounded-full border-[3px] border-ink/15 lg:block" />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
          <Reveal>
            <div className="border-t-2 border-ink pt-5">
              <span className="label text-[10px] text-ink">09 · Free week</span>
              <h2 className="display mt-3 text-[clamp(2.8rem,8vw,6.5rem)] text-ink">
                Claim your
                <br />
                free week
              </h2>
              <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink/80">
                Seven days on the floor, every class on the board, a full induction and a movement
                screen — no card, no direct debit, no sales conversation. Just tell us when you want
                to start.
              </p>
            </div>

            <ol className="mt-9 border-t border-ink/30">
              {[
                ["Send this", "Thirty seconds now. A coach replies by text within the hour."],
                ["Come in", "Sixty-minute induction, screen and a first logged session."],
                ["Train the week", "Everything included. At the end we talk about what's next."],
              ].map(([head, body], i) => (
                <li key={head} className="flex gap-5 border-b border-ink/30 py-5">
                  <span className="display text-[2rem] leading-none text-ink/50">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="label text-[10px] text-ink">{head}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="label border border-ink/50 px-3 py-2 text-[9px] text-ink">
                Joorchin API ·{" "}
                {status === "connected"
                  ? "connected"
                  : status === "checking"
                    ? "connecting"
                    : "offline, queueing"}
              </span>
              {queued > 0 && (
                <button
                  type="button"
                  onClick={() => flushLeadQueue().then(() => setQueued(queuedLeadCount()))}
                  className="label border-2 border-ink bg-ink px-3 py-2 text-[9px] text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  {queued} waiting · retry sync
                </button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-2 border-ink bg-paper shadow-[10px_10px_0_rgba(21,18,14,0.35)]">
              <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-5 py-3">
                <span className="label text-[9px] text-paper/70">Free week request</span>
                <span className="label text-[9px] text-forge">Form 01 / W7</span>
              </div>

              {state === "sent" || state === "queued" ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="p-6 sm:p-8"
                >
                  <span className="label inline-block bg-forge px-2.5 py-1.5 text-[9px] text-paper-3">
                    {state === "sent" ? "Booked" : "Held offline"}
                  </span>
                  <h3 className="display mt-5 text-[clamp(2rem,4vw,3rem)] text-ink">
                    See you
                    <br />
                    at the door
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-ink/75">
                    Thanks, {sent?.fullName?.split(" ")[0]}. Your free week is provisionally held
                    from{" "}
                    <strong className="font-semibold">
                      {new Date(sent?.startDate ?? Date.now()).toLocaleDateString("en-GB", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}
                    </strong>
                    .
                  </p>

                  <dl className="mt-6 border-t border-ink/25">
                    {[
                      ["Email", sent?.email],
                      ["Phone", sent?.phone],
                      ["Goal", sent?.goal],
                      ["Experience", sent?.level],
                    ].map(([k, v]) => (
                      <div
                        key={String(k)}
                        className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/20 py-3"
                      >
                        <dt className="label text-[9px] text-stone">{k}</dt>
                        <dd className="font-mono text-[13.5px] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="label mt-5 text-[9px] leading-relaxed text-ink/60">
                    {state === "sent"
                      ? "● Submitted through the Joorchin function endpoint"
                      : "○ The API did not answer — your details are stored locally and will sync automatically"}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setState("idle");
                      setSent(null);
                    }}
                    className="label mt-6 border-2 border-ink px-5 py-3 text-[10px] text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-4 p-5 sm:p-7">
                  <div>
                    <label className="label block text-[9px] text-stone" htmlFor="fullName">
                      Full name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      autoComplete="name"
                      placeholder="Marta Kowalczyk"
                      className={`mt-2 ${fieldClass}`}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label block text-[9px] text-stone" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.co.uk"
                        className={`mt-2 ${fieldClass}`}
                      />
                    </div>
                    <div>
                      <label className="label block text-[9px] text-stone" htmlFor="phone">
                        Mobile
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="07700 900 118"
                        className={`mt-2 ${fieldClass}`}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label block text-[9px] text-stone" htmlFor="goal">
                        What are you here for?
                      </label>
                      <select id="goal" name="goal" className={`mt-2 ${fieldClass}`}>
                        {GOALS.map((g) => (
                          <option key={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="label block text-[9px] text-stone" htmlFor="level">
                        Experience
                      </label>
                      <select id="level" name="level" className={`mt-2 ${fieldClass}`}>
                        {LEVELS.map((l) => (
                          <option key={l}>{l}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="label block text-[9px] text-stone" htmlFor="startDate">
                      Preferred first day
                    </label>
                    <input
                      id="startDate"
                      name="startDate"
                      type="date"
                      defaultValue={defaultStart()}
                      className={`mt-2 ${fieldClass}`}
                    />
                  </div>

                  {state === "error" && (
                    <p className="border-2 border-ink bg-paper-3 px-3 py-3 text-[14px] text-ink">
                      <span className="label mr-2 bg-ink px-2 py-1 text-[9px] text-paper">Error</span>
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={state === "submitting"}
                    className="label mt-1 w-full bg-ink px-6 py-4 text-[11px] text-paper transition-colors hover:bg-forge hover:text-paper-3 disabled:cursor-wait disabled:opacity-70"
                  >
                    {state === "submitting" ? "Sending to the backend…" : "Claim the free week"}
                  </button>

                  <p className="text-[12.5px] leading-relaxed text-ink/60">
                    Sent to the Joorchin endpoint{" "}
                    <span className="font-mono text-[12px]">functions/submitLead</span>. We use it to
                    book your induction and nothing else — no marketing list, no third parties.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="bg-paper-2 px-4 py-16 sm:px-8 sm:py-24">
        <SectionHead
          index="10"
          title={
            <>
              Questions,
              <br />
              answered straight
            </>
          }
          kicker="If yours is not here, ring the desk on 0114 496 0118 between 06:00 and 21:00 and a coach — never a call centre — will pick up."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14">
          <div className="border-t border-ink/30">
            {FAQS.map((item, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={item.q} delay={Math.min(i * 0.04, 0.16)}>
                  <div className="border-b border-ink/30">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      className="group flex w-full items-start justify-between gap-6 py-5 text-left"
                      onClick={() => setOpenFaq(open ? null : i)}
                    >
                      <span className="flex items-start gap-4">
                        <span className="label mt-1.5 text-[10px] text-forge">0{i + 1}</span>
                        <span className="display max-w-[26ch] text-[clamp(1.15rem,2.3vw,1.7rem)] text-ink transition-colors group-hover:text-forge">
                          {item.q}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`font-mono text-2xl leading-none transition-colors ${
                          open ? "text-forge" : "text-ink/60 group-hover:text-forge"
                        }`}
                      >
                        {open ? "–" : "+"}
                      </span>
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      className="grid transition-[grid-template-rows] duration-300 ease-out"
                      style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-5 pl-9 pr-8 text-[15.5px] leading-relaxed text-ink/75">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="border-2 border-ink bg-paper-3">
              <div className="border-b-2 border-ink bg-ink px-5 py-3">
                <span className="label text-[9px] text-paper/70">Opening hours</span>
              </div>
              <dl className="px-5 py-2">
                {HOURS.map(([day, time]) => (
                  <div
                    key={day}
                    className="flex items-baseline justify-between gap-4 border-b border-ink/20 py-3.5 last:border-b-0"
                  >
                    <dt className="text-[14.5px] text-ink/80">{day}</dt>
                    <dd className="tnum font-mono text-[14.5px] font-medium text-ink">{time}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t-2 border-ink bg-forge px-5 py-4">
                <p className="label text-[9px] text-ink">Staffed</p>
                <p className="mt-1.5 font-mono text-[14px] font-medium text-ink">
                  07:00 – 20:00 daily
                </p>
              </div>
            </div>

            <div className="mt-5 border-2 border-ink p-5">
              <p className="label text-[9px] text-forge">Reception</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
                Walk in any time we are open and someone will show you around before you commit to
                anything. No appointment needed, no clipboard at the door.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink px-4 py-20 text-paper sm:px-8 sm:py-28">
        <div className="relative z-10">
          <Reveal>
            <p className="label text-[10px] text-forge">Seven days · No card · No contract</p>
            <h2 className="display mt-5 text-[clamp(3rem,12vw,10rem)]">
              One week.
              <br />
              <span className="text-forge">No cost.</span>
              <br />
              No excuse.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#join"
              className="label bg-forge px-8 py-5 text-[11px] text-paper-3 transition-colors hover:bg-paper hover:text-ink"
            >
              Claim your free week
            </a>
            <a
              href="tel:+441144960118"
              className="label border border-paper/50 px-8 py-5 text-[11px] text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              Or ring 0114 496 0118
            </a>
          </Reveal>
        </div>
        <div className="pointer-events-none absolute -bottom-40 -right-32 h-[520px] w-[520px] rounded-full border-[4px] border-paper/10" />
      </section>
    </>
  );
}
