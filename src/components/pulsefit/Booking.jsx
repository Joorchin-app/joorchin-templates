import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarPlus, Check, ChevronDown, Clock, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { CAT_STYLE, Container, LevelMeter, SectionHeading, Slant } from "./ui.jsx";
import { createEntity } from "@/api/joorchin";
import { BOOKING_BG, useSite } from "@/lib/pulsefit/data.js";
import { downloadIcs, firstAvailableSessionId, nextOccurrence, upcomingSessions } from "@/lib/pulsefit/time.js";
import { fmt } from "@/lib/pulsefit/i18n.jsx";
import { useBooking } from "@/lib/pulsefit/booking-context.jsx";
import { cn } from "@/lib/pulsefit/cn.js";

/** Joorchin injects VITE_APP_ID for hosted sites; without it there is no backend. */
const CONFIGURED = Boolean(import.meta.env.VITE_APP_ID);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL = { name: "", email: "", phone: "", classId: "", sessionId: "", experience: "new", goals: [], plan: "trial", notes: "", agree: false };

const inputCls = (err) =>
  cn(
    "h-12 w-full border bg-black/50 px-4 text-[15px] text-white transition-colors placeholder:text-white/30 focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:opacity-50",
    err ? "border-blaze focus:border-blaze focus:ring-blaze" : "border-white/15 hover:border-white/30 focus:border-volt focus:ring-volt",
  );

function Field({ id, label, error, hint, className, children }) {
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
      className={cn("inline-flex h-10 items-center gap-1.5 border px-4 font-cond text-sm font-bold uppercase tracking-[0.1em] transition-colors", active ? "border-volt bg-volt text-black" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white")}
    >
      {active && <Check className="size-4" strokeWidth={3} />}
      {children}
    </button>
  );
}

function Success({ form, date, onReset }) {
  const { t, f, classMap, coachMap, sessionMap } = useSite();
  const s = sessionMap[form.sessionId];
  const cls = classMap[s.classId];
  const coach = coachMap[s.coachId];
  const waitlist = s.spots === 0;
  const first = form.name.trim().split(/\s+/)[0];
  const plan = t.booking.plans.find((p) => p.id === form.plan);
  const sc = t.booking.success;
  const details = [
    { label: sc.class, value: cls.name },
    { label: sc.when, value: `${f.date(date)} · ${f.time(s.time)}` },
    { label: sc.coach, value: coach.name },
    { label: sc.studio, value: s.room },
  ];
  return (
    <div className="flex flex-col items-center py-4 text-center" role="status" aria-live="polite">
      <div className="relative grid size-20 place-items-center rounded-full bg-volt text-black">
        <span className="absolute inset-0 animate-ping rounded-full bg-volt/40" />
        <Check className="relative size-10" strokeWidth={3} />
      </div>
      <p className="mt-7 font-cond text-sm font-bold uppercase tracking-[0.3em] text-blaze">{waitlist ? sc.waitlisted : sc.confirmed}</p>
      <h3 className="mt-2 font-display text-5xl uppercase leading-none sm:text-6xl">{waitlist ? sc.onList : fmt(sc.youIn, { name: first })}</h3>
      <p className="mt-4 max-w-md text-white/60">{waitlist ? fmt(sc.waitlistText, { cls: cls.name }) : fmt(sc.confirmedText, { email: form.email })}</p>
      {!CONFIGURED && (
        <p className="mt-4 border border-volt/40 bg-volt/10 px-4 py-2 font-cond text-sm font-bold uppercase tracking-[0.12em] text-volt">{sc.previewNote}</p>
      )}
      <dl className="mt-8 grid w-full grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 text-start sm:grid-cols-4">
        {details.map((d) => (
          <div key={d.label} className="bg-ink-900 p-4">
            <dt className="font-cond text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">{d.label}</dt>
            <dd className="mt-1 font-display text-lg uppercase leading-tight">{d.value}</dd>
          </div>
        ))}
      </dl>
      {plan && form.plan !== "trial" && <p className="mt-5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-volt">{fmt(sc.planInterest, { plan: plan.label, sub: plan.sub })}</p>}
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        {!waitlist && (
          <button
            type="button"
            onClick={() =>
              downloadIcs({
                title: `${cls.name} @ PulseFit Studio`,
                start: date,
                minutes: cls.duration,
                location: fmt(t.booking.calendar.location, { address: t.studio.address }),
                description: fmt(t.booking.calendar.description, { coach: coach.name, room: s.room }),
              })
            }
            className="inline-flex h-12 -skew-x-12 items-center justify-center bg-blaze px-7 font-cond text-base font-bold uppercase tracking-[0.12em] text-black transition hover:bg-white"
          >
            <span className="inline-flex skew-x-12 items-center gap-2">
              <CalendarPlus className="size-5" />
              {sc.addCal}
            </span>
          </button>
        )}
        <button type="button" onClick={onReset} className="inline-flex h-12 -skew-x-12 items-center justify-center border-2 border-white/25 px-7 font-cond text-base font-bold uppercase tracking-[0.12em] text-white transition hover:border-volt hover:text-volt">
          <span className="skew-x-12">{sc.bookAnother}</span>
        </button>
      </div>
      <p className="mt-6 font-cond text-xs font-bold uppercase tracking-[0.16em] text-white/40">{sc.arrive}</p>
    </div>
  );
}

export function Booking() {
  const { t, f, lang, classMap, coachMap, sessionMap } = useSite();
  const { request } = useBooking();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const [confirmedDate, setConfirmedDate] = useState(null);
  const [flash, setFlash] = useState(false);
  // Read the latest localized sessions without re-running the prefill on language changes.
  const sessionMapRef = useRef(sessionMap);
  sessionMapRef.current = sessionMap;

  const sessions = useMemo(() => (form.classId ? upcomingSessions(form.classId) : []), [form.classId]);
  const selectedClass = form.classId ? classMap[form.classId] : undefined;
  const selected = sessions.find((x) => x.session.id === form.sessionId);
  const tb = t.booking;

  useEffect(() => {
    if (!request) return;
    setStatus("idle");
    setSubmitError("");
    setForm((prev) => {
      const next = { ...prev };
      const sm = sessionMapRef.current;
      if (request.sessionId && sm[request.sessionId]) {
        next.classId = sm[request.sessionId].classId;
        next.sessionId = request.sessionId;
      } else if (request.classId && request.classId !== prev.classId) {
        next.classId = request.classId;
        next.sessionId = firstAvailableSessionId(request.classId);
      }
      if (request.plan) next.plan = request.plan;
      return next;
    });
    setErrors((e) => ({ ...e, classId: undefined, sessionId: undefined }));
    setFlash(true);
    const id = window.setTimeout(() => setFlash(false), 1500);
    return () => window.clearTimeout(id);
  }, [request]);

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((e) => (key in e ? { ...e, [key]: undefined } : e));
  };
  const onClassChange = (classId) => {
    setForm((prev) => ({ ...prev, classId, sessionId: classId ? firstAvailableSessionId(classId) : "" }));
    setErrors((e) => ({ ...e, classId: undefined, sessionId: undefined }));
  };
  const toggleGoal = (g) => set("goals", form.goals.includes(g) ? form.goals.filter((x) => x !== g) : [...form.goals, g]);

  const validate = (fm) => {
    const e = {};
    if (fm.name.trim().length < 2) e.name = tb.errors.name;
    if (!EMAIL_RE.test(fm.email.trim())) e.email = tb.errors.email;
    if (fm.phone.trim() && fm.phone.replace(/\D/g, "").length < 7) e.phone = tb.errors.phone;
    if (!fm.classId) e.classId = tb.errors.class;
    if (!fm.sessionId) e.sessionId = tb.errors.session;
    if (!fm.agree) e.agree = tb.errors.agree;
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    const firstKey = Object.keys(e)[0];
    if (firstKey) {
      document.getElementById(`bk-${firstKey}`)?.focus();
      return;
    }
    const chosen = sessions.find((x) => x.session.id === form.sessionId);
    const cls = classMap[form.classId];
    setStatus("loading");
    setSubmitError("");
    try {
      await createEntity("booking", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        className: cls.name,
        sessionId: form.sessionId,
        sessionLabel: `${f.date(chosen.date)} · ${f.time(chosen.session.time)}`,
        experience: form.experience,
        goals: form.goals.join(", "),
        plan: form.plan,
        notes: form.notes.trim(),
        language: lang,
      });
      setConfirmedDate(nextOccurrence(chosen.session.day, chosen.session.time));
      setStatus("success");
    } catch (err) {
      setSubmitError(tb.errorPrefix + (err instanceof Error ? err.message : String(err)));
      setStatus("idle");
    }
  };

  const reset = () => {
    setForm((prev) => ({ ...INITIAL, name: prev.name, email: prev.email, phone: prev.phone, agree: prev.agree }));
    setErrors({});
    setSubmitError("");
    setStatus("idle");
    setConfirmedDate(null);
  };

  return (
    <section id="book" className="relative isolate overflow-hidden bg-ink-950 pb-32 pt-32 lg:pb-44 lg:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src={BOOKING_BG} alt="" loading="lazy" className="h-full w-full object-cover object-center opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />
      </div>
      <Slant position="top" fill="#0b0b0b" accent="#ff5f1f" />

      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading index={tb.index} eyebrow={tb.eyebrow} title={<>{tb.titleA}<span className="text-volt">{tb.titleB}</span></>} description={tb.desc} />
          <ol className="mt-10 space-y-6">
            {tb.steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid size-12 shrink-0 -skew-x-12 place-items-center border border-volt/40 bg-volt/5 font-display text-xl text-volt">
                  <span className="skew-x-12">{f.n(`0${i + 1}`)}</span>
                </span>
                <div>
                  <p className="font-display text-2xl uppercase leading-tight tracking-wide">{s.title}</p>
                  <p className="mt-1 text-white/55">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-blaze" />
              <div>
                <p className="font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/40">{tb.findUs}</p>
                <p className="mt-1 text-white/80">{t.studio.street}</p>
                <p className="text-white/80">{t.studio.city}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-blaze" />
              <div>
                <p className="font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/40">{tb.hoursTitle}</p>
                {t.studio.hours.map((h) => (
                  <p key={h} className="mt-1 text-sm text-white/80">
                    {h}
                  </p>
                ))}
              </div>
            </div>
            <a href={`tel:${t.studio.phoneHref}`} className="group flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-blaze" />
              <div>
                <p className="font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/40">{tb.callDesk}</p>
                <p className="mt-1 text-white/80 transition-colors group-hover:text-volt" lang="en">
                  {t.studio.phone}
                </p>
              </div>
            </a>
            <a href={`mailto:${t.studio.email}`} className="group flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-blaze" />
              <div>
                <p className="font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/40">{tb.emailLabel}</p>
                <p className="mt-1 text-white/80 transition-colors group-hover:text-volt" lang="en">
                  {t.studio.email}
                </p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className={cn("relative border border-white/10 bg-ink-900/90 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-10", flash && "animate-flash")}>
            <span aria-hidden className="absolute -top-px start-0 h-1 w-1/3 bg-blaze" />
            <span aria-hidden className="absolute -top-px start-1/3 h-1 w-16 bg-volt" />
            {status === "success" && confirmedDate ? (
              <Success form={form} date={confirmedDate} onReset={reset} />
            ) : (
              <>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <p className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-blaze">{tb.freeTrial}</p>
                    <h3 className="mt-2 font-display text-4xl uppercase leading-none sm:text-5xl">{tb.formTitle}</h3>
                  </div>
                  <p className="flex items-center gap-2 font-cond text-sm font-semibold uppercase tracking-[0.14em] text-white/50">
                    <Clock className="size-4 text-volt" />
                    {tb.takes30}
                  </p>
                </div>
                {!CONFIGURED && <p className="mb-6 border border-volt/40 bg-volt/10 px-4 py-2 font-cond text-xs font-bold uppercase tracking-[0.12em] text-volt">{tb.success.previewNote}</p>}
                <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                  <Field id="bk-name" label={tb.name} error={errors.name}>
                    <input id="bk-name" type="text" autoComplete="name" placeholder={tb.namePh} value={form.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "bk-name-error" : undefined} className={inputCls(errors.name)} />
                  </Field>
                  <Field id="bk-email" label={tb.email} error={errors.email}>
                    <input id="bk-email" type="email" autoComplete="email" placeholder={tb.emailPh} value={form.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "bk-email-error" : undefined} className={inputCls(errors.email)} />
                  </Field>
                  <Field id="bk-phone" label={tb.phone} hint={tb.optional} error={errors.phone}>
                    <input id="bk-phone" type="tel" autoComplete="tel" placeholder={tb.phonePh} value={form.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "bk-phone-error" : undefined} className={inputCls(errors.phone)} />
                  </Field>
                  <Field id="bk-classId" label={tb.classLabel} error={errors.classId}>
                    <div className="relative">
                      <select id="bk-classId" value={form.classId} onChange={(e) => onClassChange(e.target.value)} aria-invalid={!!errors.classId} aria-describedby={errors.classId ? "bk-classId-error" : undefined} className={cn(inputCls(errors.classId), "appearance-none pe-10", !form.classId && "text-white/40")}>
                        <option value="">{tb.selectClass}</option>
                        {t.classes.items.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name} — {t.categories[c.category]} · {t.levels[c.level - 1]}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-white/50" />
                    </div>
                  </Field>
                  <Field id="bk-sessionId" label={tb.date} error={errors.sessionId} className="sm:col-span-2">
                    <div className="relative">
                      <select id="bk-sessionId" value={form.sessionId} disabled={!form.classId} onChange={(e) => set("sessionId", e.target.value)} aria-invalid={!!errors.sessionId} aria-describedby={errors.sessionId ? "bk-sessionId-error" : undefined} className={cn(inputCls(errors.sessionId), "appearance-none pe-10")}>
                        {!form.classId && <option value="">{tb.chooseClassFirst}</option>}
                        {sessions.map(({ session: s, date }) => (
                          <option key={s.id} value={s.id}>
                            {f.date(date)} · {f.time(s.time)} · {coachMap[s.coachId].name.split(" ")[0]} · {s.spots === 0 ? t.schedule.fullWaitlist : fmt(t.schedule.spotsLeft, { n: f.n(s.spots) })}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-white/50" />
                    </div>
                  </Field>

                  {selectedClass && (
                    <div className="flex items-center gap-4 border border-white/10 bg-white/[0.03] p-3 sm:col-span-2">
                      <img src={selectedClass.image} alt="" className="h-16 w-20 shrink-0 object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-display text-xl uppercase leading-none">{selectedClass.name}</span>
                          <span className={cn("font-cond text-xs font-bold uppercase tracking-[0.16em]", CAT_STYLE[selectedClass.category].text)}>
                            {selectedClass.categoryLabel} · {f.n(selectedClass.duration)} {t.classes.min}
                          </span>
                        </p>
                        <p className="mt-1 truncate text-sm text-white/55">
                          {selected ? `${f.date(selected.date)} · ${f.time(selected.session.time)} · ${coachMap[selected.session.coachId].name} · ${selected.session.room}` : selectedClass.tagline}
                        </p>
                      </div>
                      <LevelMeter level={selectedClass.level} label={selectedClass.levelLabel} className="hidden sm:inline-flex" />
                    </div>
                  )}

                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2.5 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/60">{tb.experience}</legend>
                    <div className="flex flex-wrap gap-2">
                      {tb.experienceOptions.map((x) => (
                        <Chip key={x.id} active={form.experience === x.id} onClick={() => set("experience", x.id)}>
                          {x.label}
                        </Chip>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2.5 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                      {tb.goalsTitle} <span className="font-sans font-medium normal-case tracking-normal text-white/35">{tb.goalsHint}</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {tb.goals.map((g) => (
                        <Chip key={g} active={form.goals.includes(g)} onClick={() => toggleGoal(g)}>
                          {g}
                        </Chip>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="sm:col-span-2">
                    <legend className="mb-2.5 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/60">{tb.interest}</legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {tb.plans.map((p) => {
                        const active = form.plan === p.id;
                        return (
                          <button key={p.id} type="button" aria-pressed={active} onClick={() => set("plan", p.id)} className={cn("border px-3 py-3 text-start transition-colors", active ? "border-blaze bg-blaze/10" : "border-white/15 hover:border-white/40")}>
                            <span className={cn("block font-display text-lg uppercase leading-none", active ? "text-blaze" : "text-white")}>{p.label}</span>
                            <span className="mt-1 block font-cond text-xs font-semibold uppercase tracking-[0.12em] text-white/45">{p.sub}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                  <Field id="bk-notes" label={tb.notesLabel} hint={tb.optional} className="sm:col-span-2">
                    <textarea id="bk-notes" rows={3} placeholder={tb.notesPh} value={form.notes} onChange={(e) => set("notes", e.target.value)} className={cn(inputCls(), "h-auto resize-none py-3")} />
                  </Field>
                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input id="bk-agree" type="checkbox" checked={form.agree} onChange={(e) => set("agree", e.target.checked)} aria-invalid={!!errors.agree} aria-describedby={errors.agree ? "bk-agree-error" : undefined} className="peer sr-only" />
                      <span aria-hidden className={cn("mt-0.5 grid size-5 shrink-0 place-items-center border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-volt", form.agree ? "border-volt bg-volt text-black" : errors.agree ? "border-blaze" : "border-white/30")}>
                        {form.agree && <Check className="size-3.5" strokeWidth={3.5} />}
                      </span>
                      <span className="text-sm leading-relaxed text-white/65">{tb.waiver}</span>
                    </label>
                    {errors.agree && (
                      <p id="bk-agree-error" className="mt-1.5 ps-8 text-sm font-medium text-blaze">
                        {errors.agree}
                      </p>
                    )}
                  </div>
                  {submitError && (
                    <p role="alert" className="border border-blaze/50 bg-blaze/10 px-4 py-3 text-sm text-blaze sm:col-span-2">
                      {submitError}
                    </p>
                  )}
                  <div className="pt-2 sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group/button relative inline-flex h-14 w-full -skew-x-12 select-none items-center justify-center overflow-hidden bg-blaze font-cond text-lg font-bold uppercase tracking-[0.12em] text-black transition hover:bg-white hover:shadow-[0_0_44px_-4px_rgba(255,95,31,0.8)] disabled:pointer-events-none disabled:opacity-70 sm:h-16 sm:text-xl"
                    >
                      <span className="relative z-10 inline-flex skew-x-12 items-center gap-2.5">
                        {status === "loading" ? (
                          <>
                            <LoaderCircle className="size-5 animate-spin" />
                            {tb.submitting}
                          </>
                        ) : (
                          tb.submit
                        )}
                      </span>
                      {status !== "loading" && <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shine bg-gradient-to-r from-transparent via-white/55 to-transparent" />}
                    </button>
                    <p className="mt-4 text-center text-xs text-white/40">{tb.noCard}</p>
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
