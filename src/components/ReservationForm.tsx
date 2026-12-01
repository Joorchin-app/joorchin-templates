"use client";

import { useEffect, useMemo, useState } from "react";

import { RESTAURANT } from "@/data/restaurant";
import { formatClock, formatDate, formatShortDate } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";
import { addDays, isValidISODate, nextOpenDate, slotsForDate, todayISO } from "@/lib/hours";

type Fields = {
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
type ErrorKey =
  | "name"
  | "email"
  | "phone"
  | "date"
  | "datePast"
  | "dateHorizon"
  | "dateClosed"
  | "time"
  | "partySize"
  | "notes"
  | "generic"
  | "network"
  | "server";

const PARTY_SIZES = ["1", "2", "3", "4", "5", "6", "7", "8"];

export function ReservationForm() {
  const { t, list, locale } = useI18n();
  const occasions = list("occasions");

  const initial = (): Fields => ({
    date: nextOpenDate(),
    time: "",
    partySize: "2",
    name: "",
    email: "",
    phone: "",
    occasion: occasions[0] ?? "",
    notes: "",
  });

  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [confirmed, setConfirmed] = useState<{ code: string } | null>(null);

  const err = (key: ErrorKey) => t(`form.errors.${key}`);

  const minDate = todayISO();
  const maxDate = useMemo(() => addDays(minDate, 60), [minDate]);
  const slots = useMemo(() => slotsForDate(fields.date), [fields.date]);
  const closed = !isValidISODate(fields.date) || slots.length === 0;

  useEffect(() => {
    if (closed) {
      setFields((f) => ({ ...f, time: "" }));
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
    setFields((f) => {
      if (f.time && usable.includes(f.time)) return f;
      return { ...f, time: usable[0] ?? slots[0] ?? "" };
    });
  }, [closed, fields.date, slots]);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!fields.name.trim() || fields.name.trim().length < 2) e.name = err("name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) e.email = err("email");
    if (fields.phone.replace(/\D/g, "").length < 10) e.phone = err("phone");
    if (!isValidISODate(fields.date)) e.date = err("date");
    else if (fields.date < minDate) e.date = err("datePast");
    else if (fields.date > maxDate) e.date = err("dateHorizon");
    if (closed) e.date = err("dateClosed");
    if (!fields.time) e.time = err("time");
    const party = Number(fields.partySize);
    if (!Number.isFinite(party) || party < 1 || party > 8) e.partySize = err("partySize");
    if (fields.notes.length > 500) e.notes = err("notes");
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
          date: fields.date,
          time: fields.time,
          partySize: Number(fields.partySize),
          occasion: fields.occasion,
          notes: fields.notes.trim() || null,
          locale,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        error?: string;
        errors?: Record<string, string>;
      };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerMessage(data.error || err("generic"));
        if (data.errors) setErrors(data.errors as Errors);
        return;
      }
      setConfirmed({ code: data.code ?? "" });
      setStatus("success");
    } catch {
      setStatus("error");
      setServerMessage(err("network"));
    }
  };

  const calendarUrl = (code: string) => {
    const [y, m, d] = fields.date.split("-").map(Number);
    const [hh, mm] = fields.time.split(":").map(Number);
    const start = `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}T${String(hh).padStart(2, "0")}${String(mm || 0).padStart(2, "0")}00`;
    const endMinutes = hh * 60 + mm + 120;
    const eh = String(Math.floor(endMinutes / 60) % 24).padStart(2, "0");
    const em = String(endMinutes % 60).padStart(2, "0");
    const end = `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}T${eh}${em}00`;
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${t("brand.name")} (${code})`,
      dates: `${start}/${end}`,
      details: `${fields.partySize} · ${fields.occasion}\n${RESTAURANT.address.full}\n${RESTAURANT.phone}`,
      location: RESTAURANT.address.full,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  if (status === "success" && confirmed) {
    const guests = Number(fields.partySize) === 1 ? t("form.guestOne") : t("form.guestMany", { n: fields.partySize });
    return (
      <div className="relative overflow-hidden rounded-[1.75rem] border border-olive/35 bg-[#eef0e4] p-7 sm:p-10">
        <div className="absolute -end-16 -top-16 h-52 w-52 rounded-full bg-olive/12 blur-2xl" aria-hidden="true" />
        <div className="relative">
          <span className="inline-grid h-14 w-14 place-items-center rounded-full bg-olive text-cream">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden="true">
              <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3 className="mt-6 font-display text-[clamp(1.6rem,4vw,2.3rem)] font-light leading-tight text-ink">
            {t("form.successTitle")}{" "}
            <span className="font-medium italic text-olive">{t("form.successEmphasis")}</span>
          </h3>
          <p className="mt-3 max-w-lg text-[0.97rem] leading-relaxed text-ink/72">
            {t("form.successBody", { email: fields.email, phone: RESTAURANT.phone })}
          </p>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-olive/25 bg-olive/20 sm:grid-cols-3">
            {[
              {
                k: t("form.when"),
                v: `${formatShortDate(fields.date, locale)}, ${formatClock(fields.time, locale)}`,
              },
              { k: t("form.party"), v: guests },
              { k: t("form.confirmation"), v: confirmed.code },
            ].map((row) => (
              <div key={row.k} className="bg-[#f6f7ee] p-5">
                <dt className="eyebrow text-[0.53rem] text-olive">{row.k}</dt>
                <dd className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink">{row.v}</dd>
              </div>
            ))}
          </dl>

          {fields.occasion && fields.occasion !== occasions[0] && (
            <p className="mt-5 text-sm text-ink/70">
              {t("form.noted", { occasion: fields.occasion })}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={calendarUrl(confirmed.code)} target="_blank" rel="noreferrer noopener" className="btn-primary w-full sm:w-auto">
              {t("form.addToCalendar")}
            </a>
            <a
              href={RESTAURANT.directionsHref}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-ghost w-full !border-olive/40 !text-olive sm:w-auto"
            >
              {t("visit.directions")}
            </a>
            <button
              type="button"
              onClick={() => {
                setFields(initial());
                setErrors({});
                setConfirmed(null);
                setStatus("idle");
              }}
              className="w-full rounded-full px-5 py-3 text-[0.8rem] font-bold text-ink/60 transition-colors hover:text-terracotta sm:w-auto"
            >
              {t("form.bookAnother")}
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
        <h3 className="font-display text-2xl font-semibold tracking-tight">{t("form.title")}</h3>
        <p className="text-xs italic text-clay">{t("form.subtitle")}</p>
      </div>

      <fieldset className="mt-7">
        <legend className="eyebrow flex items-center gap-2 text-[0.6rem] text-terracotta">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-terracotta text-[0.6rem] text-cream">1</span>
          {t("form.step1")}
        </legend>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="field-date" className="mb-1.5 block text-[0.78rem] font-bold text-clay">
              {t("form.date")}
            </label>
            <input
              id="field-date"
              name="date"
              type="date"
              dir="ltr"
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
            <p className="mt-1.5 text-xs text-ink/55">
              {isValidISODate(fields.date) ? formatDate(fields.date, locale) : t("form.chooseDate")} ·{" "}
              {t("form.closedMonday")}
            </p>
          </div>

          <div>
            <span className="mb-1.5 block text-[0.78rem] font-bold text-clay">{t("form.partySize")}</span>
            <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label={t("form.partySize")}>
              {PARTY_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={fields.partySize === size}
                  onClick={() => set("partySize", size)}
                  className={`rounded-xl border py-2.5 font-display text-lg font-semibold transition-all duration-200 ${
                    fields.partySize === size
                      ? "border-terracotta bg-terracotta text-cream shadow-[0_10px_20px_-12px_rgba(192,90,52,1)]"
                      : "border-clay/25 bg-[#fffcf6] text-ink/70 hover:border-clay/60 hover:text-ink"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-ink/55">
              {t("form.partyHint")}{" "}
              <a href={RESTAURANT.phoneHref} className="font-bold text-terracotta underline underline-offset-2">
                {t("form.callLink")}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-5">
          <span className="mb-1.5 block text-[0.78rem] font-bold text-clay">{t("form.time")}</span>
          {closed ? (
            <p className="rounded-xl border border-dashed border-clay/40 bg-parchment/60 px-4 py-6 text-center text-sm text-ink/60">
              {t("form.closedThatDay", {
                date: isValidISODate(fields.date) ? formatDate(fields.date, locale) : "",
              })}{" "}
              <a href={RESTAURANT.phoneHref} className="font-bold text-terracotta underline underline-offset-2">
                {t("form.callHost")}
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
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-[0.84rem] font-bold transition-all duration-200 ${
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

      <fieldset className="mt-8 border-t border-clay/15 pt-7">
        <legend className="eyebrow flex items-center gap-2 text-[0.6rem] text-terracotta">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-terracotta text-[0.6rem] text-cream">2</span>
          {t("form.step2")}
        </legend>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="field-name" className="mb-1.5 block text-[0.78rem] font-bold text-clay">
              {t("form.name")}
            </label>
            <input
              id="field-name"
              name="name"
              type="text"
              autoComplete="name"
              className={`field ${errors.name ? "field-error" : ""}`}
              value={fields.name}
              onChange={(e) => set("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              required
            />
            {errors.name && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="field-phone" className="mb-1.5 block text-[0.78rem] font-bold text-clay">
              {t("form.phone")}
            </label>
            <input
              id="field-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              placeholder="(503) 555-0142"
              className={`field ${errors.phone ? "field-error" : ""}`}
              value={fields.phone}
              onChange={(e) => set("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              required
            />
            {errors.phone && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.phone}</p>}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="field-email" className="mb-1.5 block text-[0.78rem] font-bold text-clay">
              {t("form.email")}
            </label>
            <input
              id="field-email"
              name="email"
              type="email"
              autoComplete="email"
              dir="ltr"
              placeholder="you@example.com"
              className={`field ${errors.email ? "field-error" : ""}`}
              value={fields.email}
              onChange={(e) => set("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              required
            />
            {errors.email && <p className="mt-1.5 text-xs font-semibold text-[#b3261e]">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="field-occasion" className="mb-1.5 block text-[0.78rem] font-bold text-clay">
              {t("form.occasion")}{" "}
              <span className="font-normal text-ink/45">{t("form.optional")}</span>
            </label>
            <select
              id="field-occasion"
              name="occasion"
              className="field"
              value={fields.occasion}
              onChange={(e) => set("occasion", e.target.value)}
            >
              {occasions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="field-notes" className="mb-1.5 block text-[0.78rem] font-bold text-clay">
              {t("form.notes")}
            </label>
            <input
              id="field-notes"
              name="notes"
              type="text"
              maxLength={500}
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
          <p className="eyebrow text-[0.55rem] text-clay">{t("form.summary")}</p>
          <p className="text-xs text-ink/55">
            {locale === "fa" ? RESTAURANT.address.line2Fa : RESTAURANT.address.line1} ·{" "}
            <span dir="ltr">{RESTAURANT.phone}</span>
          </p>
        </div>
        <p className="mt-2 font-display text-[1.1rem] font-medium tracking-tight text-ink">
          {fields.time ? formatClock(fields.time, locale) : "—"} ·{" "}
          {isValidISODate(fields.date) ? formatDate(fields.date, locale) : t("form.chooseDate")} ·{" "}
          <span className="text-terracotta">
            {Number(fields.partySize) === 1
              ? t("form.guestOne")
              : t("form.guestMany", { n: fields.partySize })}
          </span>
        </p>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-5 rounded-xl border border-[#b3261e]/35 bg-[#fdecea] px-4 py-3 text-sm font-semibold text-[#8a1c14]">
          {serverMessage}{" "}
          <a href={RESTAURANT.phoneHref} className="underline underline-offset-2">
            {t("form.callPhone", { phone: RESTAURANT.phone })}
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
              {t("form.submitting")}
            </>
          ) : (
            <>
              {t("form.submit")}
              <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
                <path d="M5 12h13m-5.5-6L19 12l-6.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
        <p className="text-center text-xs leading-relaxed text-ink/55 sm:max-w-[16rem] sm:text-start">
          {t("form.legal")}
        </p>
      </div>
    </form>
  );
}
