import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, CalendarPlus, Check, ChevronDown, Info, Phone } from "lucide-react";
import {
  CLASSES,
  CLASS_MAP,
  DAYS,
  DAY_LONG,
  PLAN_MAP,
  STUDIO,
  TIME_SLOTS,
  type ClassId,
  type Day,
  type TimeSlot,
} from "@/data/content";
import { nextOccurrence, slotFromMinutes } from "@/lib/schedule";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

/** What another part of the page has asked the form to pre-select. */
export interface Prefill {
  classId: ClassId | null;
  day: Day | null;
  time: number | null;
  sessionId: string | null;
  planId: string | null;
  ts: number;
}

type ClassChoice = ClassId | "unsure";
type Level = "beginner" | "intermediate" | "advanced";
type ErrorKey = "name" | "email" | "phone" | "day" | "slot";

interface FormState {
  name: string;
  email: string;
  phone: string;
  classId: ClassChoice;
  day: Day | "";
  slot: TimeSlot | "";
  level: Level;
  goals: string;
  reminders: boolean;
}
type Errors = Partial<Record<ErrorKey, string>>;

const INITIAL: FormState = {
  name: "",
  email: "",
  phone: "",
  classId: "unsure",
  day: "",
  slot: "",
  level: "beginner",
  goals: "",
  reminders: true,
};

const CLASS_CHOICES: { id: ClassChoice; label: string; dot: string }[] = [
  ...CLASSES.map((cls) => ({ id: cls.id as ClassChoice, label: cls.name, dot: cls.dot })),
  { id: "unsure", label: "Not sure yet", dot: "bg-bone/40" },
];

const PERKS = [
  "Any HIIT, yoga or strength session",
  "No card needed to book",
  "A coach texts you to say hi",
  "Towel, locker and cold brew included",
];

const LEVELS: { id: Level; label: string }[] = [
  { id: "beginner", label: "Beginner — new to this" },
  { id: "intermediate", label: "Intermediate — I train sometimes" },
  { id: "advanced", label: "Advanced — I train weekly" },
];

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "Tell us your name so the coach knows who to cheer for.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = "That email doesn't look right. Mind checking it?";
  if (form.phone.trim() && form.phone.replace(/\D/g, "").length < 7) errors.phone = "That number looks a little short.";
  if (!form.day) errors.day = "Pick a day that works for you.";
  if (!form.slot) errors.slot = "Pick a time window.";
  return errors;
}

function downloadInvite(day: Day, slotMinutes: number, title: string) {
  const start = nextOccurrence(day, slotMinutes);
  const end = new Date(start.getTime() + 45 * 60_000);
  const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PulseFit Studio//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@pulsefit.studio`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:PulseFit Studio - ${title} (free class)`,
    "DESCRIPTION:Arrive 10 minutes early. Bring water and a smile.",
    `LOCATION:${STUDIO.street}\\, ${STUDIO.city}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "pulsefit-free-class.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function BookingForm({ prefill }: { prefill: Prefill | null }) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [flash, setFlash] = useState(false);

  // A "Book" button elsewhere on the page hands its selection over
  useEffect(() => {
    if (!prefill) return;
    setStatus("idle");
    setForm((prev) => ({
      ...prev,
      classId: prefill.classId ?? prev.classId,
      day: prefill.day ?? prev.day,
      slot: prefill.time != null ? slotFromMinutes(prefill.time) : prev.slot,
    }));
    setErrors({});
    setFlash(false);
    const raf = requestAnimationFrame(() => setFlash(true));
    const timer = window.setTimeout(() => setFlash(false), 1500);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [prefill]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key as ErrorKey]) return prev;
      const next = { ...prev };
      delete next[key as ErrorKey];
      return next;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = (Object.keys(found) as ErrorKey[])[0];
    if (first) {
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => setStatus("done"), 900);
  };

  const reset = () => {
    setForm(INITIAL);
    setErrors({});
    setStatus("idle");
  };

  const slot = TIME_SLOTS.find((item) => item.id === form.slot);
  const className = form.classId === "unsure" ? "Coach's pick" : CLASS_MAP[form.classId].name;
  const plan = prefill?.planId ? PLAN_MAP[prefill.planId] : undefined;
  const picked = [form.classId !== "unsure" ? className : null, form.day ? DAY_LONG[form.day] : null, slot ? slot.label : null].filter(
    (item): item is string => Boolean(item)
  );

  return (
    <section id="book" className="relative overflow-hidden bg-ink-800 py-24 md:py-32">
      <div className="container-x grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Pitch */}
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-lime">
            <span className="h-px w-8 bg-lime" />
            06 · Free class pass
          </p>
          <h2 className="display text-6xl text-bone sm:text-7xl lg:text-8xl">
            Your first class
            <br />
            <span className="text-stroke-lime">is on us.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
            Fill this in and we'll hold a spot in the session you pick. A coach will text you within the hour to say hi and
            answer anything. No card. No pitch. Just a workout.
          </p>

          <div className="relative isolate mt-10">
            <div
              className="absolute -inset-x-3 -inset-y-5 -z-10 bg-neon sm:-inset-x-5"
              style={{ clipPath: "polygon(0 5%, 100% 0, 100% 95%, 0 100%)" }}
              aria-hidden
            />
            <ul className="space-y-3 px-2 py-3 text-base font-semibold text-ink sm:px-5">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={3} />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={STUDIO.phoneHref}
            className="group mt-10 inline-flex items-center gap-4 text-sm text-mist transition-colors duration-200 hover:text-bone"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center border border-bone/25 text-lime transition-colors duration-200 group-hover:border-lime">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-semibold text-bone">Prefer to talk? {STUDIO.phone}</span>
              <span className="block">Mon – Fri, 6 AM – 9 PM</span>
            </span>
          </a>
        </Reveal>

        {/* Form */}
        <Reveal delay={120}>
          <div className={cn("relative border bg-ink p-6 shadow-card md:p-10", flash ? "flash-ring border-lime" : "border-bone/10")}>
            {status === "done" ? (
              <div className="py-4 text-center" role="status">
                <div className="mx-auto grid h-20 w-20 place-items-center bg-lime">
                  <Check className="h-10 w-10 text-ink" strokeWidth={3} />
                </div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-lime">You're booked</p>
                <h3 className="display mt-3 text-6xl text-bone sm:text-7xl">See you, {form.name.trim().split(/\s+/)[0]}.</h3>
                <p className="mx-auto mt-5 max-w-md leading-relaxed text-mist">
                  Your free-class pass is on its way to <span className="font-semibold text-bone">{form.email.trim()}</span>. Show
                  it at the front desk, {STUDIO.street}, and come 10 minutes early.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-px border border-bone/10 bg-bone/10 text-left">
                  {[
                    { label: "Class", value: className },
                    { label: "Day", value: DAY_LONG[form.day as Day] },
                    { label: "Time", value: slot ? slot.hint : "" },
                  ].map((item) => (
                    <div key={item.label} className="bg-ink-800 p-4">
                      <div className="text-xs font-bold uppercase tracking-[0.18em] text-mist">{item.label}</div>
                      <div className="mt-1.5 text-base font-semibold leading-snug text-bone">{item.value}</div>
                    </div>
                  ))}
                </div>
                {plan && (
                  <p className="mt-5 text-sm text-mist">
                    We'll walk you through the <span className="font-semibold text-lime">{plan.name}</span> plan after class.
                    No pressure either way.
                  </p>
                )}

                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button
                    onClick={() => downloadInvite(form.day as Day, slot?.minutes ?? 0, className)}
                    icon={<CalendarPlus className="h-5 w-5" />}
                  >
                    Add to calendar
                  </Button>
                  <Button variant="ghost" onClick={reset}>
                    Book another class
                  </Button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-bone/10 pb-6">
                  <div>
                    <h3 className="display text-5xl text-bone">Book your free class</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">Takes 30 seconds. We'll hold your spot and text you to confirm.</p>
                  </div>
                  <span className="display shrink-0 bg-lime px-3.5 py-2.5 text-4xl leading-none text-ink">$0</span>
                </div>

                {(picked.length > 0 || plan) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {plan && (
                      <span className="bg-neon px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink">
                        {plan.name} plan · first class free
                      </span>
                    )}
                    {picked.map((item) => (
                      <span
                        key={item}
                        className="border border-lime/50 bg-lime/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-lime"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="field-name" label="Full name" error={errors.name}>
                    <input
                      id="field-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jordan Lee"
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      className={cn("field", errors.name && "field-error")}
                    />
                  </Field>
                  <Field id="field-email" label="Email" error={errors.email}>
                    <input
                      id="field-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className={cn("field", errors.email && "field-error")}
                    />
                  </Field>
                  <Field id="field-phone" label="Phone" optional error={errors.phone}>
                    <input
                      id="field-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(555) 000-0000"
                      value={form.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      className={cn("field", errors.phone && "field-error")}
                    />
                  </Field>
                  <Field id="field-level" label="Experience">
                    <Select id="field-level" value={form.level} onChange={(value) => update("level", value as Level)}>
                      {LEVELS.map((level) => (
                        <option key={level.id} value={level.id}>
                          {level.label}
                        </option>
                      ))}
                    </Select>
                  </Field>
                </div>

                <fieldset>
                  <legend className="mb-2.5 text-xs font-bold uppercase tracking-[0.2em] text-mist">Class type</legend>
                  <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Class type">
                    {CLASS_CHOICES.map((choice) => {
                      const selected = form.classId === choice.id;
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => update("classId", choice.id)}
                          className={cn(
                            "flex cursor-pointer items-center gap-2.5 border px-3 py-3.5 text-left text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
                            selected ? "border-lime bg-lime/10 text-bone" : "border-bone/15 text-bone/75 hover:border-bone/45 hover:text-bone"
                          )}
                        >
                          <span className={cn("h-2.5 w-2.5 shrink-0", choice.dot)} />
                          {choice.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="field-day" label="Preferred day" error={errors.day}>
                    <Select
                      id="field-day"
                      value={form.day}
                      invalid={Boolean(errors.day)}
                      onChange={(value) => update("day", value as Day | "")}
                    >
                      <option value="">Choose a day</option>
                      {DAYS.map((day) => (
                        <option key={day} value={day}>
                          {DAY_LONG[day]}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field id="field-slot" label="Preferred time" error={errors.slot}>
                    <Select
                      id="field-slot"
                      value={form.slot}
                      invalid={Boolean(errors.slot)}
                      onChange={(value) => update("slot", value as TimeSlot | "")}
                    >
                      <option value="">Choose a time</option>
                      {TIME_SLOTS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label} · {item.hint}
                        </option>
                      ))}
                    </Select>
                  </Field>
                </div>

                <Field id="field-goals" label="What are you training for?" optional>
                  <textarea
                    id="field-goals"
                    rows={3}
                    placeholder="First pull-up, a faster 5K, or just feeling like myself again"
                    value={form.goals}
                    onChange={(event) => update("goals", event.target.value)}
                    className="field"
                  />
                </Field>

                <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-bone/80">
                  <input
                    type="checkbox"
                    checked={form.reminders}
                    onChange={(event) => update("reminders", event.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "mt-0.5 grid h-5 w-5 shrink-0 place-items-center border transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime",
                      form.reminders ? "border-lime bg-lime" : "border-bone/35 bg-ink-800"
                    )}
                  >
                    {form.reminders && <Check className="h-3.5 w-3.5 text-ink" strokeWidth={3.5} />}
                  </span>
                  Text me a reminder 30 minutes before class
                </label>

                <div className="pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={status === "submitting"}
                    icon={<ArrowRight className="h-5 w-5" />}
                  >
                    {status === "submitting" ? "Holding your spot" : "Claim My Free Class"}
                  </Button>
                  <p className="mt-4 text-center text-xs leading-relaxed text-mist">
                    No card. No contract. If it's not for you, we'll never email you again.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-xs font-bold uppercase tracking-[0.2em] text-mist">
        {label}
        {optional && <span className="font-medium normal-case tracking-normal text-mist/70">Optional</span>}
      </label>
      {children}
      {error && (
        <p className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-neon" role="alert">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  value,
  invalid,
  onChange,
  children,
}: {
  id: string;
  value: string;
  invalid?: boolean;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        aria-invalid={invalid}
        onChange={(event) => onChange(event.target.value)}
        className={cn("field", invalid && "field-error")}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-lime" />
    </div>
  );
}
