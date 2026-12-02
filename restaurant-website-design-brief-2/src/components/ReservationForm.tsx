"use client";

import { useEffect, useMemo, useState } from "react";

import { RESTAURANT } from "@/data/restaurant";
import { RESTAURANT_FA } from "@/data/menu.fa";
import { addDays, formatClock, isValidISODate, nextOpenDate, prettyDate, slotsForDate, todayISO } from "@/lib/hours";
import { getDict, num, tpl, type Locale } from "@/i18n/config";

type Fields = {
  service: string;
  date: string;
  time: string;
  partySize: string;
  name: string;
  email: string;
  phone: string;
  occasion: string;
  notes: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 7, 8];

const initial = (occasions: string[]): Fields => ({
  service: "dinner",
  date: nextOpenDate(),
  time: "",
  partySize: "2",
  name: "",
  email: "",
  phone: "",
  occasion: occasions[0],
  notes: "",
});

export function ReservationForm({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const t = dict.reserve;
  const [fields, setFields] = useState<Fields>(() => initial(t.occasions));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [confirmed, setConfirmed] = useState<{ code: string } | null>(null);

  const minDate = todayISO();
  const maxDate = useMemo(() => addDays(minDate, 60), [minDate]);
  const slots = useMemo(() => slotsForDate(fields.date), [fields.date]);
  const closed = !isValidISODate(fields.date) || slots.length === 0;

  useEffect(() => {
    if (closed) {
      setFields((f) => (f.time ? { ...f, time: "" } : f));
      return;
    }
    const now = new Date();
    const isToday = fields.date === todayISO();
    const minutes = now.getHours() * 60 + now.getMinutes() + 45;
    const usable = slots.filter((s) => {
      if (!isToday) return true;
      const [h, m] = s.split(":").map(Number);
      return h * 60 + m >= minutes;
    });
    setFields((f) => (f.time && usable.includes(f.time) ? f : { ...f, time: usable[0] ?? slots[0] ?? "" }));
  }, [closed, fields.date, slots]);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!fields.name.trim() || fields.name.trim().length < 2) e.name = t.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) e.email = t.errors.email;
    if (fields.phone.replace(/\D/g, "").length < 10) e.phone = t.errors.phone;
    if (!isValidISODate(fields.date)) e.date = t.errors.date;
    else if (fields.date < minDate) e.date = t.errors.datePast;
    else if (fields.date > maxDate) e.date = t.errors.dateFar;
    if (closed) e.date = t.errors.dateClosed;
    if (!fields.time) e.time = t.errors.time;
    const party = Number(fields.partySize);
    if (!Number.isFinite(party) || party < 1 || party > 8) e.partySize = t.errors.party;
    if (fields.notes.length > 500) e.notes = t.errors.notes;
    return e;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`field-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          phone: fields.phone.trim(),
          service: fields.service,
          date: fields.date,
          time: fields.time,
          partySize: Number(fields.partySize),
          occasion: fields.occasion,
          notes: fields.notes.trim() || null,
          locale,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; code?: string; error?: string; errors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.errors ? Object.values(data.errors)[0] : data.error || t.errors.generic);
        if (data.errors) setErrors(data.errors as Errors);
        return;
      }
      setConfirmed({ code: data.code ?? "" });
      setStatus("success");
    } catch {
      setStatus("error");
      setServerMessage(t.errors.unreachable);
    }
  };

  const calendarUrl = (code: string) => {
    const [y, m, d] = fields.date.split("-").map(Number);
    const [hh, mm] = (fields.time || "19:00").split(":").map(Number);
    const start = `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}T${String(hh).padStart(2, "0")}${String(mm).padStart(2, "0")}00`;
    const endMinutes = hh * 60 + mm + 120;
    const end = `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}T${String(Math.floor(endMinutes / 60) % 24).padStart(2, "0")}${String(endMinutes % 60).padStart(2, "0")}00`;
    const service = t.services.find((s) => s.id === fields.service)?.name ?? "";
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${dict.common.brand} — ${code}`,
      dates: `${start}/${end}`,
      details: `${service}\n${fields.partySize} · ${fields.occasion}\n${locale === "fa" ? RESTAURANT_FA.addressFull : RESTAURANT.address.full}\n${RESTAURANT.phone}`,
      location: RESTAURANT.address.full,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  if (status === "success" && confirmed) {
    return (
      <div className="relative overflow-hidden rounded-[1.75rem] border border-olive/35 bg-[#eef0e4] p-7 sm:p-10">
        <div className="absolute -end-16 -top-16 h-52 w-52 rounded-full bg-olive/12 blur-2xl" aria-hidden="true" />
        <div className="relative">
          <span className="inline-grid h-14 w-14 place-items-center rounded-full bg-olive text-cream">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
              <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3 className="mt-6 font-display text-[clamp(1.6rem,4vw,2.3rem)] font-light leading-tight tracking-tight text-ink">
            {t.successTitle} <span className="font-medium italic text-olive">{t.successAccent}</span>
          </h3>
          <p className="mt-3 max-w-lg text-[0.98rem] leading-relaxed text-ink/72">
            {tpl(t.successBody, { email: fields.email, phone: RESTAURANT.phone })}
          </p>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-olive/25 bg-olive/20 sm:grid-cols-3">
            {[
              {
                k: t.when,
                v: `${prettyDate(fields.date, locale, { weekday: "short", month: "short", day: "numeric" })}, ${formatClock(fields.time, locale)}`,
              },
              {
                k: t.party,
                v: `${num(Number(fields.partySize), locale)} ${fields.partySize === "1" ? dict.reserve.party : dict.reserve.party}`,
              },
              { k: t.confirmation, v: confirmed.code },
            ].map((row) => (
              <div key={row.k} className="bg-[#f6f7ee] p-5">
                <dt className="eyebrow text-[0.53rem] text-olive">{row.k}</dt>
                <dd className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink">{row.v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-sm text-ink/70">
            {t.services.find((s) => s.id === fields.service)?.name}
            {fields.occasion !== t.occasions[0] ? ` · ${fields.occasion}` : ""}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={calendarUrl(confirmed.code)} target="_blank" rel="noreferrer noopener" className="btn-primary w-full sm:w-auto">
              {t.addCalendar}
            </a>
            <a
              href={RESTAURANT.directionsHref}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-ghost w-full !border-olive/40 !text-olive sm:w-auto"
            >
              {dict.common.getDirections}
            </a>
            <button
              type="button"
              onClick={() => {
                setFields(initial(t.occasions));
                setErrors({});
                setConfirmed(null);
                setStatus("idle");
              }}
              className="w-full rounded-full px-5 py-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-ink/60 transition-colors hover:text-terracotta sm:w-auto"
            >
              {t.bookAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative overflow-hidden rounded-[1.75rem] border border-clay/25 bg-cream p-6 shadow-[0_44px_90px_-60px_rgba(53,38,29,0.85)] sm:p-9"
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-terracotta via-brass to-olive" aria-hidden="true" />

      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold tracking-tight">{dict.common.reserveTable}</h3>
        <p className="text-xs italic text-clay">{t.holdNote}</p>
      </div>

      {/* Step 1 — experience (mirrors J-T's ServicePicker step) */}
      <fieldset className="mt-7">
        <legend className="eyebrow flex items-center gap-2 text-[0.6rem] text-terracotta">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-terracotta text-[0.6rem] text-cream">{num(1, locale)}</span>
          {t.stepService}
        </legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {t.services.map((service) => {
            const active = fields.service === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => set("service", service.id)}
                aria-pressed={active}
                className={`rounded-xl border p-4 text-start transition-all duration-300 ${
                  active
                    ? "border-terracotta bg-terracotta/8 shadow-[0_14px_26px_-22px_rgba(192,90,52,1)]"
                    : "border-clay/25 bg-[#fffcf6] hover:border-clay/55"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-[0.98rem] font-semibold leading-tight text-ink">{service.name}</span>
                  <span
                    className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                      active ? "border-terracotta bg-terracotta text-cream" : "border-clay/40"
                    }`}
                  >
                    {active && (
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" aria-hidden="true">
                        <path d="m2 6 2.5 2.5L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                </span>
                <span className="mt-1 block text-[0.78rem] leading-snug text-ink/60">{service.desc}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Step 2 — when */}
      <fieldset className="mt-8 border-t border-clay/15 pt-7">
        <legend className="eyebrow flex items-center gap-2 text-[0.6rem] text-terracotta">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-terracotta text-[0.6rem] text-cream">{num(2, locale)}</span>
          {t.stepWhen}
        </legend>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="field-date" className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">
              {t.dateLabel}
            </label>
            <input
              id="field-date"
              name="date"
              type="date"
              className={`field ${errors.date ? "field-error" : ""}`}
              value={fields.date}
              min={minDate}
              max={maxDate}
              onChange={(e) => set("date", e.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "err-date" : undefined}
              required
            />
            {errors.date && (
              <p id="err-date" className="mt-1.5 text-xs font-semibold text-[#b3261e]">
                {errors.date}
              </p>
            )}
            <p className="mt-1.5 text-xs text-ink/55">{t.hoursHint}</p>
          </div>

          <div>
            <span className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">{t.partyLabel}</span>
            <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-4" role="radiogroup" aria-label={t.partyLabel}>
              {PARTY_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={fields.partySize === String(size)}
                  onClick={() => set("partySize", String(size))}
                  className={`rounded-xl border py-2.5 font-display text-base font-semibold transition-all duration-200 ${
                    fields.partySize === String(size)
                      ? "border-terracotta bg-terracotta text-cream shadow-[0_10px_20px_-12px_rgba(192,90,52,1)]"
                      : "border-clay/25 bg-[#fffcf6] text-ink/70 hover:border-clay/60 hover:text-ink"
                  }`}
                >
                  {num(size, locale)}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-ink/55">
              {t.largerParty.split("?")[0]}?{" "}
              <a href={RESTAURANT.phoneHref} className="font-bold text-terracotta underline underline-offset-2">
                {dict.common.callUs}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-5">
          <span className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">{t.timeLabel}</span>
          {closed ? (
            <p className="rounded-xl border border-dashed border-clay/40 bg-parchment/60 px-4 py-6 text-center text-sm text-ink/60">
              {isValidISODate(fields.date) ? tpl(t.closedNotice, { date: prettyDate(fields.date, locale) }) : t.errors.date}{" "}
              <a href={RESTAURANT.phoneHref} className="font-bold text-terracotta underline underline-offset-2">
                {t.callHost}
              </a>
            </p>
          ) : (
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
              {slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => set("time", slot)}
                  aria-pressed={fields.time === slot}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-[0.85rem] font-bold tabular-nums transition-all duration-200 ${
                    fields.time === slot
                      ? "border-espresso bg-espresso text-cream"
                      : "border-clay/25 bg-[#fffcf6] text-ink/70 hover:border-clay/60 hover:text-ink"
                  }`}
                >
                  {formatClock(slot, locale)}
                </button>
              ))}
            </div>
          )}
          {errors.time && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.time}</p>}
        </div>
      </fieldset>

      {/* Step 3 — who */}
      <fieldset className="mt-8 border-t border-clay/15 pt-7">
        <legend className="eyebrow flex items-center gap-2 text-[0.6rem] text-terracotta">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-terracotta text-[0.6rem] text-cream">{num(3, locale)}</span>
          {t.stepWho}
        </legend>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="field-name" className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">
              {t.nameLabel}
            </label>
            <input
              id="field-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder={t.namePlaceholder}
              className={`field ${errors.name ? "field-error" : ""}`}
              value={fields.name}
              onChange={(e) => set("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              required
            />
            {errors.name && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="field-phone" className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">
              {t.phoneLabel}
            </label>
            <input
              id="field-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              placeholder={t.phonePlaceholder}
              className={`field text-start ${errors.phone ? "field-error" : ""}`}
              value={fields.phone}
              onChange={(e) => set("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              required
            />
            {errors.phone && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.phone}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="field-email" className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">
              {t.emailLabel}
            </label>
            <input
              id="field-email"
              name="email"
              type="email"
              autoComplete="email"
              dir="ltr"
              placeholder={t.emailPlaceholder}
              className={`field text-start ${errors.email ? "field-error" : ""}`}
              value={fields.email}
              onChange={(e) => set("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              required
            />
            {errors.email && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="field-occasion" className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">
              {t.occasionLabel} <span className="font-normal normal-case tracking-normal text-ink/45">{dict.common.optional}</span>
            </label>
            <select id="field-occasion" name="occasion" className="field" value={fields.occasion} onChange={(e) => set("occasion", e.target.value)}>
              {t.occasions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="field-notes" className="mb-1.5 block text-[0.78rem] font-bold uppercase tracking-[0.1em] text-clay">
              {t.notesLabel}
            </label>
            <input
              id="field-notes"
              name="notes"
              type="text"
              maxLength={500}
              placeholder={t.notesPlaceholder}
              className={`field ${errors.notes ? "field-error" : ""}`}
              value={fields.notes}
              onChange={(e) => set("notes", e.target.value)}
            />
            {errors.notes && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.notes}</p>}
          </div>
        </div>
      </fieldset>

      <div className="mt-8 rounded-2xl bg-parchment/70 p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="eyebrow text-[0.55rem] text-clay">{t.summaryLabel}</p>
          <p className="text-xs text-ink/55">
            {locale === "fa" ? RESTAURANT_FA.addressLine1 : RESTAURANT.address.line1} ·{" "}
            <span className="ltr-inline">{RESTAURANT.phone}</span>
          </p>
        </div>
        <p className="mt-2 font-display text-[1.12rem] font-medium tracking-tight text-ink">
          {fields.time ? formatClock(fields.time, locale) : "—"} ·{" "}
          {isValidISODate(fields.date) ? prettyDate(fields.date, locale) : t.dateLabel} ·{" "}
          <span className="text-terracotta">
            {num(Number(fields.partySize), locale)}
          </span>
        </p>
        <p className="mt-1 text-[0.82rem] text-ink/60">
          {t.services.find((s) => s.id === fields.service)?.name}
        </p>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-5 rounded-xl border border-[#b3261e]/35 bg-[#fdecea] px-4 py-3 text-sm font-semibold text-[#8a1c14]">
          {serverMessage}{" "}
          <a href={RESTAURANT.phoneHref} className="underline underline-offset-2">
            {dict.common.call} <span className="ltr-inline">{RESTAURANT.phone}</span>
          </a>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full !py-4 text-base disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:flex-1"
        >
          {status === "submitting" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />
              {t.submitting}
            </>
          ) : (
            <>
              {t.confirm}
              <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
                <path d="M5 12h13m-5.5-6L19 12l-6.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
        <p className="text-center text-xs leading-relaxed text-ink/55 sm:max-w-[16rem] sm:text-start">{t.policy}</p>
      </div>
    </form>
  );
}
