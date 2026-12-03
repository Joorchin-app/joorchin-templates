import { image as managedImage } from "@/lib/images";
import { useEffect, useMemo, useState } from "react";
const platformImg = managedImage("platform_jpg");
import { bookSlot, getAvailability, submitLead } from "@/site/lib/backend";
import { Reveal } from "@/site/components/ui";
const GOALS = [
  "Get stronger without wrecking my schedule",
  "Come back after injury or pregnancy",
  "Lose fat, keep my strength",
  "First proper programme \u2014 teach me properly",
  "Compete in powerlifting"
];
function Starter() {
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState(GOALS[0]);
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);
  async function onSubmit(e) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setState("busy");
    const res = await submitLead({
      kind: "starter",
      name: "",
      email,
      goal,
      source: "5-day-starter"
    });
    if (!res.ok) { setResult({message:res.message}); setState("error"); return; }
    setResult({ reference: res.reference, message: res.message });
    setState("done");
  }
  return <section id="start" className="border-b border-ink bg-paper-2/60">
      <div className="px-4 py-16 sm:px-6 lg:pl-24 lg:pr-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="label flex items-center gap-3 text-flame">
              <span className="tnum">LANE 07</span>
              <span className="h-px w-8 bg-rule" />
              <span className="text-warm">Free · no card</span>
            </div>
            <h2 className="display mt-5 text-[clamp(2.4rem,5.5vw,4.2rem)]">
              The 5-day
              <br />
              <span className="text-flame">reset.</span>
            </h2>
            <p className="mt-5 max-w-[42ch] text-[1.0625rem] leading-relaxed text-ink/75">
              Five sessions, one page each, written the way I'd write them for a paying client.
              Do them in any gym, film your top set, and I'll review the first one free.
            </p>
            <ul className="mt-8 border-t border-ink/20">
              {[
    ["Day 1", "Baseline \u2014 four lifts, honest effort"],
    ["Day 2", "Positions \u2014 squat & hinge, unloaded"],
    ["Day 3", "Push / pull \u2014 the upper-body pair"],
    ["Day 4", "Load \u2014 first real working sets"],
    ["Day 5", "Test \u2014 retest and read your own numbers"]
  ].map(([day, text]) => <li
    key={day}
    className="flex items-baseline gap-4 border-b border-ink/10 py-3 text-[0.975rem]"
  >
                  <span className="label w-16 shrink-0 text-flame">{day}</span>
                  <span className="text-ink/80">{text}</span>
                </li>)}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="border-2 border-ink bg-paper p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="label text-warm">Application form</p>
                    <h3 className="display mt-2 text-[1.9rem]">Send me the reset</h3>
                  </div>
                  <span className="display tnum text-[2.6rem] leading-none text-flame">£0</span>
                </div>

                {state === "done" && result ? <div className="mt-7 border border-flame bg-flame/8 p-6">
                    <p className="label text-flame">Request saved</p>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink/85">
                      {result.message} The coach must arrange delivery of your starter pack separately.
                    </p>
                    <p className="tnum label mt-4 text-warm">Ref {result.reference}</p>
                    <button
    type="button"
    onClick={() => {
      setState("idle");
      setResult(null);
      setEmail("");
    }}
    className="label mt-5 border-b-2 border-ink pb-1 hover:text-flame"
  >
                      Send to another address
                    </button>
                  </div> : <form onSubmit={onSubmit} className="mt-7 space-y-5">{state === "error" && <p role="alert">{result?.message}</p>}
                    <div>
                      <label htmlFor="starter-email" className="label block text-warm">
                        Email address
                      </label>
                      <input
    id="starter-email"
    type="email"
    required
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="you@example.com"
    className="mt-2 w-full border border-ink/30 bg-paper px-4 py-3.5 text-[1rem] placeholder:text-warm/70 focus:border-flame"
  />
                    </div>
                    <div>
                      <label htmlFor="starter-goal" className="label block text-warm">
                        What are you here for?
                      </label>
                      <select
    id="starter-goal"
    value={goal}
    onChange={(e) => setGoal(e.target.value)}
    className="mt-2 w-full border border-ink/30 bg-paper px-4 py-3.5 text-[1rem] focus:border-flame"
  >
                        {GOALS.map((g) => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                    <button
    type="submit"
    disabled={state === "busy"}
    className="label w-full bg-ink px-6 py-4 text-paper transition-colors hover:bg-flame disabled:opacity-60"
  >
                      {state === "busy" ? "Sending\u2026" : "Get the 5-day reset"}
                    </button>
                    <p className="text-xs leading-relaxed text-warm">
                      Sent by email, one message per day. No list-selling, unsubscribe in one
                      click. Submissions go through the Joorchin backend.
                    </p>
                  </form>}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>;
}
function Booking() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("");
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    getAvailability().then((res) => {
      if (cancelled) return;
      setSlots(res.rows);
      setLive(res.live);
      setDay(res.rows[0]?.dayLabel ?? null);
      setLoading(false);
    }).catch(error=>{if(!cancelled){setError(error.message);setLoading(false);}});
    return () => {
      cancelled = true;
    };
  }, []);
  const days = useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    slots.forEach((s) => {
      const list = map.get(s.dayLabel) ?? [];
      list.push(s);
      map.set(s.dayLabel, list);
    });
    return Array.from(map.entries());
  }, [slots]);
  const daySlots = days.find(([label]) => label === day)?.[1] ?? [];
  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!slot) {
      setError("Pick a time first.");
      return;
    }
    if (!name.trim() || !email.includes("@")) {
      setError("Add your name and a valid email so I can send the invite.");
      return;
    }
    setStatus("busy");
    const res = await bookSlot(slot, {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || void 0,
      goal: goal.trim() || void 0
    });
    if (!res.ok) { setResult({message:res.message}); setStatus("error"); return; }
    setResult({ reference: res.reference, message: res.message });
    setStatus("done");
  }
  return <section id="book" className="relative overflow-hidden border-b border-ink bg-ink">
      <img
    src={platformImg}
    alt=""
    aria-hidden
    className="absolute inset-0 h-full w-full object-cover opacity-45"
  />
      <div
    className="absolute inset-0"
    style={{
      background: "linear-gradient(to right, rgba(18,16,13,0.94) 0%, rgba(18,16,13,0.86) 45%, rgba(18,16,13,0.55) 100%)"
    }}
  />

      <div className="relative z-10 px-4 py-16 sm:px-6 lg:pl-24 lg:pr-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="label flex items-center gap-3 text-flame">
              <span className="tnum">LANE 08</span>
              <span className="h-px w-8 bg-flame/50" />
              <span className="text-paper/55">Free · 30 minutes</span>
            </div>
            <h2 className="display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] text-paper">
              Book the
              <br />
              <span className="text-flame">intake call.</span>
            </h2>
            <p className="mt-5 max-w-[42ch] text-[1.0625rem] leading-relaxed text-paper/75">
              Half an hour on the phone or at the studio. We go through your history, your week
              and what you want the bar to say in twelve weeks — then I tell you honestly
              whether I'm the right coach for it.
            </p>
            <ul className="mt-8 space-y-3 border-t border-paper/25 pt-6 text-sm text-paper/75">
              {[
    "No pitch deck, no pressure, no card details",
    "Bring a scan or physio note if you have one",
    "You'll leave with a written first-week plan either way"
  ].map((line) => <li key={line} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-flame" />
                  {line}
                </li>)}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span
    className={`label border px-3 py-2 ${live ? "border-flame text-flame" : "border-paper/35 text-paper/60"}`}
  >
                {loading ? "Loading availability\u2026" : live ? "Availability \xB7 Joorchin live" : "Availability \xB7 demo schedule"}
              </span>
              <a
    href="tel:+442079460188"
    className="label border-b-2 border-flame pb-1 text-paper hover:text-flame"
  >
                Or call +44 20 7946 0188
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="bg-paper p-6 text-ink sm:p-8">
              {status === "done" && result ? <div className="py-4">
                  <span className="label bg-flame px-3 py-2 text-paper">Booked</span>
                  <h3 className="display mt-5 text-[2rem]">See you then.</h3>
                  <p className="mt-3 max-w-[40ch] text-[1.0625rem] leading-relaxed text-ink/75">
                    {result.message} Keep the reference below. Contact the coach for any follow-up information.
                  </p>
                  <div className="mt-6 border-t border-ink/20 pt-4">
                    <p className="label text-warm">Reference</p>
                    <p className="tnum display mt-1 text-[1.5rem]">{result.reference}</p>
                  </div>
                  <div className="mt-6 border-t border-ink/20 pt-4">
                    <p className="label text-warm">Slot</p>
                    <p className="mt-1 text-[1.0625rem] font-semibold">{slot?.label}</p>
                  </div>
                  <button
    type="button"
    onClick={() => {
      setStatus("idle");
      setResult(null);
      setSlot(null);
    }}
    className="label mt-6 border-b-2 border-ink pb-1 hover:text-flame"
  >
                    Book another time
                  </button>
                </div> : <form onSubmit={onSubmit}>{status === "error" && <p role="alert">{result?.message}</p>}
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="display text-[1.75rem]">Pick a slot</h3>
                    <span className="label text-warm">30 min · GMT</span>
                  </div>

                  {loading ? <div className="mt-5 space-y-3" aria-live="polite">
                      {[0, 1, 2].map((i) => <div key={i} className="h-12 animate-pulse bg-paper-2" />)}
                      <p className="label text-warm">Fetching from Joorchin…</p>
                    </div> : <>
                      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Day">
                        {days.map(([label]) => {
    const on = label === day;
    return <button
      key={label}
      type="button"
      onClick={() => {
        setDay(label);
        setSlot(null);
      }}
      aria-pressed={on}
      className={`label border px-3 py-2.5 transition-colors ${on ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink/70 hover:border-flame hover:text-flame"}`}
    >
                              {label}
                            </button>;
  })}
                      </div>

                      <div
    className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4"
    role="group"
    aria-label="Time"
  >
                        {daySlots.map((s) => {
    const on = slot?.id === s.id;
    return <button
      key={s.id}
      type="button"
      disabled={!s.available}
      onClick={() => setSlot(s)}
      aria-pressed={on}
      className={`tnum border px-2 py-3 text-[0.9rem] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${on ? "border-flame bg-flame text-paper" : "border-ink/25 hover:border-flame hover:text-flame"}`}
    >
                              {s.timeLabel}
                            </button>;
  })}
                      </div>
                    </>}

                  <div className="mt-7 grid gap-4 border-t border-ink/20 pt-6 sm:grid-cols-2">
                    <div className="sm:col-span-1">
                      <label htmlFor="bk-name" className="label block text-warm">
                        Name
                      </label>
                      <input
    id="bk-name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    required
    placeholder="Your name"
    className="mt-2 w-full border border-ink/30 bg-paper px-4 py-3 text-[0.975rem] placeholder:text-warm/70 focus:border-flame"
  />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="bk-email" className="label block text-warm">
                        Email
                      </label>
                      <input
    id="bk-email"
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    placeholder="you@example.com"
    className="mt-2 w-full border border-ink/30 bg-paper px-4 py-3 text-[0.975rem] placeholder:text-warm/70 focus:border-flame"
  />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="bk-phone" className="label block text-warm">
                        Phone <span className="text-warm/70">(optional)</span>
                      </label>
                      <input
    id="bk-phone"
    type="tel"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="+44 …"
    className="mt-2 w-full border border-ink/30 bg-paper px-4 py-3 text-[0.975rem] placeholder:text-warm/70 focus:border-flame"
  />
                    </div>
                    <div className="sm:col-span-1">
                      <label htmlFor="bk-slot" className="label block text-warm">
                        Chosen slot
                      </label>
                      <input
    id="bk-slot"
    readOnly
    value={slot?.label ?? "\u2014 none selected \u2014"}
    className="tnum mt-2 w-full border border-ink/20 bg-paper-2 px-4 py-3 text-[0.975rem] text-ink/70"
  />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-goal" className="label block text-warm">
                        What do you want to change?
                      </label>
                      <textarea
    id="bk-goal"
    rows={3}
    value={goal}
    onChange={(e) => setGoal(e.target.value)}
    placeholder="Two or three lines is plenty — injuries, history, what you've tried."
    className="mt-2 w-full resize-none border border-ink/30 bg-paper px-4 py-3 text-[0.975rem] placeholder:text-warm/70 focus:border-flame"
  />
                    </div>
                  </div>

                  {error && <p role="alert" className="mt-4 border-l-2 border-flame bg-flame/8 py-2 pl-3 text-sm text-flame">
                      {error}
                    </p>}

                  <button
    type="submit"
    disabled={status === "busy"}
    className="label mt-5 w-full bg-ink px-6 py-4 text-paper transition-colors hover:bg-flame disabled:opacity-60"
  >
                    {status === "busy" ? "Holding your slot\u2026" : slot ? `Confirm ${slot.dayLabel} \xB7 ${slot.timeLabel}` : "Confirm booking"}
                  </button>
                  <p className="mt-3 text-xs leading-relaxed text-warm">
                    Bookings are held through the Joorchin bookings module and confirmed by
                    email within the hour.
                  </p>
                </form>}
            </div>
          </div>
        </div>
      </div>
    </section>;
}
export {
  Booking,
  Starter
};
