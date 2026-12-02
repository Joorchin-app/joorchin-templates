import { useEffect, useMemo, useState } from "react";
import { CalendarPlus, Check, ChevronDown, Clock, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { createEntity } from "@/api/joorchin.js";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";
import { clockParts, downloadIcs, firstAvailableSessionId, formatDayLabel, isoDate, nextOccurrence, upcomingSessions } from "@/lib/schedule.js";
import { CAT_STYLE, Button, Container, LevelMeter, SectionHeading, Slant } from "./ui.jsx";
import { CLASSES, CLASS_BY_ID, SESSION_BY_ID, STUDIO_CONTACT, sessionMeta } from "@/content/gym.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EXPERIENCE = ["new", "some", "regular"];
const GOALS = ["fat", "strength", "endurance", "mobility", "stress", "boxing"];
const INTERESTS = ["trial", "dropin", "monthly", "unlimited"];
const EMPTY = { name: "", email: "", phone: "", classId: "", sessionId: "", experience: "new", goals: [], plan: "trial", notes: "", agree: false };

const inputCls = (err) =>
  cn(
    "h-12 w-full border bg-black/50 px-4 text-[15px] text-white transition-colors placeholder:text-white/30 focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:opacity-50",
    err ? "border-blaze focus:border-blaze focus:ring-blaze" : "border-white/15 hover:border-white/30 focus:border-volt focus:ring-volt",
  );

function Field({ id, label, hint, error, className, children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-2 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/60">
        {label}
        {hint && <span className="font-sans text-xs font-medium normal-case tracking-normal text-white/35">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-blaze">
          {error}
        </p>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 border px-4 font-cond text-sm font-bold uppercase tracking-[0.1em] transition-colors",
        active ? "border-volt bg-volt text-black" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
      )}
    >
      {active && <Check className="size-4" strokeWidth={3} aria-hidden />}
      {children}
    </button>
  );
}

function ContactRow({ icon: Icon, label, children, href }) {
  const body = (
    <>
      <Icon className="mt-0.5 size-5 shrink-0 text-blaze" aria-hidden />
      <div>
        <p className="font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/40">{label}</p>
        <div className="mt-1 text-white/80">{children}</div>
      </div>
    </>
  );
  return href ? (
    <a href={href} className="group flex gap-3">
      {body}
    </a>
  ) : (
    <div className="flex gap-3">{body}</div>
  );
}

function SuccessView({ confirmed, onReset }) {
  const { t, locale } = useCopy();
  const { session, date, name, email } = confirmed;
  const cls = CLASS_BY_ID[session.classId];
  const meta = sessionMeta(session);
  const waitlist = session.spots === 0;
  const first = name.split(/\s+/)[0];
  const { clock, suffix } = clockParts(session.time, locale, t("common.am"), t("common.pm"));
  const className = t(`classes.items.${cls.id}.name`);
  const details = [
    { label: t("booking.details.class"), value: className },
    { label: t("booking.details.when"), value: `${formatDayLabel(date, locale)} · ${clock} ${suffix}` },
    { label: t("booking.details.coach"), value: t(`trainers.items.${session.coachId}.name`) },
    { label: t("booking.details.studio"), value: t(`rooms.${meta.roomKey}`) },
  ];

  const addToCalendar = () => {
    const start = new Date(date);
    const [h, m] = session.time.split(":").map(Number);
    start.setHours(h, m, 0, 0);
    downloadIcs({
      title: `${className} @ PulseFit Studio`,
      start,
      minutes: cls.duration,
      location: `PulseFit Studio, ${t("studio.address")}`,
      description: `${t(`trainers.items.${session.coachId}.name`)} · ${t(`rooms.${meta.roomKey}`)}`,
    });
  };

  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center py-4 text-center">
      <div className="relative grid size-20 place-items-center rounded-full bg-volt text-black">
        <span className="absolute inset-0 animate-ping rounded-full bg-volt/40" />
        <Check className="relative size-10" strokeWidth={3} aria-hidden />
      </div>
      <p className="mt-7 font-cond text-sm font-bold uppercase tracking-[0.3em] text-blaze">
        {waitlist ? t("booking.successBadgeWaitlist") : t("booking.successBadge")}
      </p>
      <h3 className="mt-2 font-display text-5xl uppercase leading-none sm:text-6xl">
        {waitlist ? t("booking.successTitleWaitlist") : t("booking.successTitle", { name: first })}
      </h3>
      <p className="mt-4 max-w-md text-white/60">
        {waitlist ? t("booking.successBodyWaitlist", { name: className }) : t("booking.successBody", { email })}
      </p>

      <dl className="mt-8 grid w-full grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 text-start sm:grid-cols-4">
        {details.map((d) => (
          <div key={d.label} className="bg-ink-900 p-4">
            <dt className="font-cond text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">{d.label}</dt>
            <dd className="mt-1 font-display text-lg uppercase leading-tight">{d.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        {!waitlist && (
          <Button onClick={addToCalendar}>
            <CalendarPlus className="size-5" aria-hidden />
            {t("booking.calendar")}
          </Button>
        )}
        <Button variant="outline" onClick={onReset}>
          {t("booking.another")}
        </Button>
      </div>
      <p className="mt-6 font-cond text-xs font-bold uppercase tracking-[0.16em] text-white/40">{t("booking.reminder")}</p>
    </div>
  );
}

export default function Booking({ request }) {
  const { t, num, digits, locale } = useCopy();
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [confirmed, setConfirmed] = useState(null);
  const [flash, setFlash] = useState(false);

  const sessions = useMemo(() => (form.classId ? upcomingSessions(form.classId) : []), [form.classId]);
  const selected = sessions.find((x) => x.session.id === form.sessionId);
  const selectedClass = form.classId ? CLASS_BY_ID[form.classId] : undefined;

  // Prefill when another section asks for a class, session or plan
  useEffect(() => {
    if (!request) return undefined;
    setForm((f) => {
      const next = { ...f };
      if (request.sessionId && SESSION_BY_ID[request.sessionId]) {
        next.sessionId = request.sessionId;
        next.classId = SESSION_BY_ID[request.sessionId].classId;
      } else if (request.classId) {
        next.classId = request.classId;
        next.sessionId = firstAvailableSessionId(request.classId);
      }
      if (request.plan) next.plan = request.plan;
      return next;
    });
    setStatus("idle");
    setErrors({});
    setFlash(true);
    const timer = window.setTimeout(() => setFlash(false), 1500);
    return () => window.clearTimeout(timer);
  }, [request]);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onClassChange = (classId) => {
    setForm((f) => ({ ...f, classId, sessionId: classId ? firstAvailableSessionId(classId) : "" }));
    setErrors((e) => ({ ...e, classId: undefined, sessionId: undefined }));
  };

  const toggleGoal = (goal) =>
    set("goals", form.goals.includes(goal) ? form.goals.filter((g) => g !== goal) : [...form.goals, goal]);

  const validate = (f) => {
    const e = {};
    if (f.name.trim().length < 2) e.name = t("booking.errors.name");
    if (!EMAIL_RE.test(f.email.trim())) e.email = t("booking.errors.email");
    if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 7) e.phone = t("booking.errors.phone");
    if (!f.classId) e.classId = t("booking.errors.classId");
    if (!f.sessionId) e.sessionId = t("booking.errors.sessionId");
    if (!f.agree) e.agree = t("booking.errors.waiver");
    return e;
  };

  async function onSubmit(event) {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      document.getElementById(`bk-${firstKey}`)?.focus();
      return;
    }
    // Without an app identity the platform rejects writes, so say so instead of faking a booking.
    if (!configured) {
      setStatus("unavailable");
      return;
    }
    const session = SESSION_BY_ID[form.sessionId];
    const date = nextOccurrence(session.day, session.time);
    setStatus("sending");
    try {
      await createEntity("booking", {
        full_name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        class_id: form.classId,
        class_name: t(`classes.items.${form.classId}.name`),
        session_date: isoDate(date),
        session_time: session.time,
        coach_id: session.coachId,
        plan: form.plan,
        experience: form.experience,
        goals: form.goals.join(","),
        notes: form.notes.trim(),
        locale,
        waiver_accepted: true,
      });
      setConfirmed({ session, date, name: form.name.trim(), email: form.email.trim() });
      setStatus("success");
    } catch (error) {
      console.warn("[booking] submission failed", error);
      setStatus("error");
    }
  }

  const reset = () => {
    setForm((f) => ({ ...EMPTY, name: f.name, email: f.email, phone: f.phone, agree: f.agree }));
    setErrors({});
    setStatus("idle");
    setConfirmed(null);
  };

  const sessionLabel = ({ session, date }) => {
    const { clock, suffix } = clockParts(session.time, locale, t("common.am"), t("common.pm"));
    const coach = t(`trainers.items.${session.coachId}.name`).split(" ")[0];
    const spots = session.spots === 0 ? t("schedule.full") : t("schedule.spots", { n: num(session.spots) });
    return `${formatDayLabel(date, locale)} · ${clock} ${suffix} · ${coach} · ${spots}`;
  };

  const planLabel = (id) => t(`booking.interestItems.${id}.label`);
  const describedBy = (k) => (errors[k] ? `bk-${k}-error` : undefined);
  const interestedPlan = form.plan !== "trial" ? form.plan : null;

  return (
    <section id="book" className="relative isolate overflow-hidden bg-ink-950 pb-32 pt-32 lg:pb-44 lg:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src={image("booking-kettlebell")} alt="" loading="lazy" className="h-full w-full object-cover object-center opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />
      </div>
      <Slant position="top" fill="#0b0b0b" accent="#ff5f1f" />

      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            index={t("booking.index")}
            eyebrow={t("booking.eyebrow")}
            title={
              <>
                {t("booking.titleA")} <span className="text-volt">{t("booking.titleB")}</span>
              </>
            }
            description={t("booking.desc")}
          />

          <ol className="mt-10 space-y-6">
            {t("booking.steps").map((step, i) => (
              <li key={step.title} className="flex gap-5">
                <span className="grid size-12 shrink-0 -skew-x-12 place-items-center border border-volt/40 bg-volt/5 font-display text-xl text-volt">
                  <span className="skew-x-12">{digits(String(i + 1).padStart(2, "0"))}</span>
                </span>
                <div>
                  <p className="font-display text-2xl uppercase leading-tight tracking-wide">{step.title}</p>
                  <p className="mt-1 text-white/55">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
            <ContactRow icon={MapPin} label={t("booking.find")}>
              <p>{t("studio.street")}</p>
              <p>{t("studio.city")}</p>
            </ContactRow>
            <ContactRow icon={Clock} label={t("booking.hours")}>
              {t("studio.hours").map((h) => (
                <p key={h} className="text-sm">
                  {h}
                </p>
              ))}
            </ContactRow>
            <ContactRow icon={Phone} label={t("booking.callDesk")} href={`tel:${STUDIO_CONTACT.phoneHref}`}>
              <span className="transition-colors group-hover:text-volt" dir="ltr">
                {t("studio.phone")}
              </span>
            </ContactRow>
            <ContactRow icon={Mail} label={t("booking.emailLabel")} href={`mailto:${STUDIO_CONTACT.emailHref}`}>
              <span className="transition-colors group-hover:text-volt" dir="ltr">
                {t("studio.email")}
              </span>
            </ContactRow>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className={cn("relative border border-white/10 bg-ink-900/90 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-10", flash && "animate-flash")}>
            <span aria-hidden className="absolute -top-px start-0 h-1 w-1/3 bg-blaze" />
            <span aria-hidden className="absolute -top-px start-1/3 h-1 w-16 bg-volt" />

            {status === "success" && confirmed ? (
              <SuccessView confirmed={confirmed} onReset={reset} />
            ) : (
              <>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <p className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-blaze">{t("booking.freeTrial")}</p>
                    <h3 className="mt-2 font-display text-4xl uppercase leading-none sm:text-5xl">{t("booking.formTitle")}</h3>
                  </div>
                  <p className="flex items-center gap-2 font-cond text-sm font-semibold uppercase tracking-[0.14em] text-white/50">
                    <Clock className="size-4 text-volt" aria-hidden />
                    {t("booking.takes")}
                  </p>
                </div>

                {!configured && (
                  <div role="note" className="mb-6 border border-volt/30 bg-volt/5 p-4 text-sm leading-relaxed text-white/80">
                    {t("booking.errors.unavailable")}{" "}
                    <a href={`tel:${STUDIO_CONTACT.phoneHref}`} className="font-semibold text-volt underline-offset-4 hover:underline" dir="ltr">
                      {t("studio.phone")}
                    </a>
                  </div>
                )}
                {status === "unavailable" && (
                  <p role="alert" className="mb-6 border border-blaze/40 bg-blaze/10 p-4 text-sm text-white/85">
                    {t("booking.errors.unavailable")}
                  </p>
                )}
                {status === "error" && (
                  <p role="alert" className="mb-6 border border-blaze/40 bg-blaze/10 p-4 text-sm text-white/85">
                    {t("booking.errors.submit")}
                  </p>
                )}

                <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                  <Field id="bk-name" label={t("booking.name")} error={errors.name}>
                    <input
                      id="bk-name"
                      type="text"
                      autoComplete="name"
                      placeholder={t("booking.namePh")}
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      aria-describedby={describedBy("name")}
                      className={inputCls(errors.name)}
                    />
                  </Field>
                  <Field id="bk-email" label={t("booking.emailField")} error={errors.email}>
                    <input
                      id="bk-email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      placeholder={t("booking.emailPh")}
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby={describedBy("email")}
                      className={inputCls(errors.email)}
                    />
                  </Field>
                  <Field id="bk-phone" label={t("booking.phone")} hint={t("booking.optional")} error={errors.phone}>
                    <input
                      id="bk-phone"
                      type="tel"
                      dir="ltr"
                      autoComplete="tel"
                      placeholder={t("booking.phonePh")}
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                      aria-describedby={describedBy("phone")}
                      className={inputCls(errors.phone)}
                    />
                  </Field>
                  <Field id="bk-classId" label={t("booking.classField")} error={errors.classId}>
                    <div className="relative">
                      <select
                        id="bk-classId"
                        value={form.classId}
                        onChange={(e) => onClassChange(e.target.value)}
                        aria-invalid={!!errors.classId}
                        aria-describedby={describedBy("classId")}
                        className={cn(inputCls(errors.classId), "appearance-none pe-10", !form.classId && "text-white/40")}
                      >
                        <option value="">{t("booking.classPh")}</option>
                        {CLASSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {t(`classes.items.${c.id}.name`)} — {t(`types.${c.category}`)} · {t(`levels.${c.level}`)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-white/50" aria-hidden />
                    </div>
                  </Field>

                  <Field id="bk-sessionId" label={t("booking.sessionField")} error={errors.sessionId} className="sm:col-span-2">
                    <div className="relative">
                      <select
                        id="bk-sessionId"
                        value={form.sessionId}
                        disabled={!form.classId}
                        onChange={(e) => set("sessionId", e.target.value)}
                        aria-invalid={!!errors.sessionId}
                        aria-describedby={describedBy("sessionId")}
                        className={cn(inputCls(errors.sessionId), "appearance-none pe-10")}
                      >
                        {!form.classId && <option value="">{t("booking.pickClassFirst")}</option>}
                        {sessions.map((entry) => (
                          <option key={entry.session.id} value={entry.session.id}>
                            {sessionLabel(entry)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-white/50" aria-hidden />
                    </div>
                  </Field>

                  {selectedClass && (
                    <div className="flex items-center gap-4 border border-white/10 bg-white/[0.03] p-3 sm:col-span-2">
                      <img src={image(selectedClass.image)} alt="" className="h-16 w-20 shrink-0 object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-display text-xl uppercase leading-none">{t(`classes.items.${selectedClass.id}.name`)}</span>
                          <span className={cn("font-cond text-xs font-bold uppercase tracking-[0.16em]", CAT_STYLE[selectedClass.category].text)}>
                            {t(`types.${selectedClass.category}`)} · {t("classes.min", { n: num(selectedClass.duration) })}
                          </span>
                        </p>
                        <p className="mt-1 truncate text-sm text-white/55">{selected ? sessionLabel(selected) : t(`classes.items.${selectedClass.id}.tagline`)}</p>
                      </div>
                      <LevelMeter level={selectedClass.level} className="hidden sm:inline-flex" />
                    </div>
                  )}

                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2.5 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/60">{t("booking.level")}</legend>
                    <div className="flex flex-wrap gap-2">
                      {EXPERIENCE.map((x) => (
                        <Chip key={x} active={form.experience === x} onClick={() => set("experience", x)}>
                          {t(`booking.exp.${x}`)}
                        </Chip>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2.5 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                      {t("booking.goals")} <span className="font-sans font-medium normal-case tracking-normal text-white/35">{t("booking.goalsHint")}</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {GOALS.map((g) => (
                        <Chip key={g} active={form.goals.includes(g)} onClick={() => toggleGoal(g)}>
                          {t(`booking.goalItems.${g}`)}
                        </Chip>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2.5 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/60">{t("booking.interest")}</legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {INTERESTS.map((p) => {
                        const active = form.plan === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            aria-pressed={active}
                            onClick={() => set("plan", p)}
                            className={cn("border px-3 py-3 text-start transition-colors", active ? "border-blaze bg-blaze/10" : "border-white/15 hover:border-white/40")}
                          >
                            <span className={cn("block font-display text-lg uppercase leading-none", active ? "text-blaze" : "text-white")}>{planLabel(p)}</span>
                            <span className="mt-1 block font-cond text-xs font-semibold uppercase tracking-[0.12em] text-white/45">{t(`booking.interestItems.${p}.sub`)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <Field id="bk-notes" label={t("booking.notes")} hint={t("booking.optional")} className="sm:col-span-2">
                    <textarea
                      id="bk-notes"
                      rows={3}
                      placeholder={t("booking.notesPh")}
                      value={form.notes}
                      maxLength={1000}
                      onChange={(e) => set("notes", e.target.value)}
                      className={cn(inputCls(), "h-auto resize-none py-3")}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        id="bk-agree"
                        type="checkbox"
                        checked={form.agree}
                        onChange={(e) => set("agree", e.target.checked)}
                        aria-invalid={!!errors.agree}
                        aria-describedby={describedBy("agree")}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-volt",
                          form.agree ? "border-volt bg-volt text-black" : errors.agree ? "border-blaze" : "border-white/30",
                        )}
                      >
                        {form.agree && <Check className="size-3.5" strokeWidth={3.5} />}
                      </span>
                      <span className="text-sm leading-relaxed text-white/65">{t("booking.waiver")}</span>
                    </label>
                    {errors.agree && (
                      <p id="bk-agree-error" className="mt-1.5 ps-8 text-sm font-medium text-blaze">
                        {errors.agree}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 sm:col-span-2">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      arrow={status !== "sending"}
                      shine={status !== "sending"}
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? (
                        <>
                          <LoaderCircle className="size-5 animate-spin" aria-hidden />
                          {t("booking.sending")}
                        </>
                      ) : (
                        t("booking.submit")
                      )}
                    </Button>
                    <p className="mt-4 text-center text-xs text-white/40">{t("booking.footnote")}</p>
                    {interestedPlan && <span className="sr-only">{t("booking.interestedIn", { plan: planLabel(interestedPlan), sub: t(`booking.interestItems.${interestedPlan}.sub`) })}</span>}
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </Container>

      <Slant fill="#000000" accent="#ccff00" flip />
    </section>
  );
}
