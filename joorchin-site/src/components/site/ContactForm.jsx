import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Info, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/select";
import { createEntity } from "@/api/joorchin";
import { useSite } from "./locale";
import { ActionButton } from "./ui";
import { cn } from "@/lib/utils";

const FIELD_ORDER = ["name", "email", "type", "budget", "message"];
const EMPTY = { name: "", email: "", type: "", timeline: "", budget: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values, messages) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = messages.name;
  if (!values.email.trim()) errors.email = messages.email;
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = messages.emailInvalid;
  if (!values.type) errors.type = messages.type;
  if (!values.budget) errors.budget = messages.budget;
  if (values.message.trim().length < 20) errors.message = messages.message;
  return errors;
}

/** Same enquiry, composed into the visitor's mail app — the honest path when no app identity exists. */
function mailtoHref(email, values, subject) {
  const lines = [
    values.message.trim(),
    "",
    "—",
    values.name.trim(),
    values.email.trim(),
    [values.type, values.timeline, values.budget].filter(Boolean).join(" · "),
  ];
  return `mailto:${email}?subject=${encodeURIComponent(`${subject}: ${values.type}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function Field({ id, label, error, optionalLabel, children }) {
  return (
    <div>
      <Label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-medium leading-none text-ink">
        <span>{label}</span>
        {optionalLabel ? <span className="text-xs font-normal text-stone">{optionalLabel}</span> : null}
      </Label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-clay-deep" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const { c } = useSite();
  const f = c.form;
  // Without an app identity the entity API cannot write; the form then composes an email instead of pretending.
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [serverMessage, setServerMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const timers = useRef([]);
  const successRef = useRef(null);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const update = (key, value) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (attempted) setErrors(validate(next, f.errors));
  };

  const describedBy = (key, id) => (errors[key] ? `${id}-error` : undefined);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const found = validate(values, f.errors);
    setErrors(found);
    setAttempted(true);
    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    if (!configured) {
      window.location.href = mailtoHref(c.meta.email, values, f.label);
      return;
    }
    setStatus("sending");
    setServerMessage("");
    try {
      await createEntity("inquiry", {
        name: values.name.trim(),
        email: values.email.trim(),
        projectType: values.type,
        timeline: values.timeline || undefined,
        budget: values.budget,
        message: values.message.trim(),
      });
      setStatus("sent");
    } catch (error) {
      setStatus("error");
      setServerMessage(error instanceof Error ? error.message : "");
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setAttempted(false);
    setStatus("idle");
    setServerMessage("");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(c.meta.email);
      setCopied(true);
      timers.current.push(window.setTimeout(() => setCopied(false), 2200));
    } catch {
      window.location.href = `mailto:${c.meta.email}`;
    }
  };

  if (status === "sent") {
    const firstName = values.name.trim().split(/\s+/)[0] || "there";
    const [before = "", after = ""] = f.successBody.split("{email}");
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="fade-in flex h-full flex-col justify-center rounded-2xl border border-line bg-paper-raised p-7 outline-none sm:p-10 lg:p-14"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-moss-light/25 text-moss">
          <Check size={28} />
        </span>
        <h3 className="mt-7 font-display text-3xl leading-tight tracking-[-0.02em] text-ink sm:text-4xl rtl:tracking-normal rtl:leading-snug">
          {f.successTitle.replace("{name}", firstName)}
        </h3>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
          {before}
          <span dir="ltr" className="break-all font-medium text-ink">
            {values.email.trim()}
          </span>
          {after}
        </p>

        <dl className="mt-8 grid gap-5 border-t border-line pt-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-stone">{f.successType}</dt>
            <dd className="mt-1.5 text-base text-ink">{values.type}</dd>
          </div>
          <div>
            <dt className="eyebrow text-stone">{f.successBudget}</dt>
            <dd className="mt-1.5 text-base text-ink">{values.budget}</dd>
          </div>
          {values.timeline ? (
            <div>
              <dt className="eyebrow text-stone">{f.successTiming}</dt>
              <dd className="mt-1.5 text-base text-ink">{values.timeline}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <ActionButton variant="secondary" onClick={reset}>
            {f.sendAnother}
          </ActionButton>
          <ActionButton icon={copied ? <Check /> : <Copy />} iconPosition="left" onClick={copyEmail}>
            {copied ? f.copied : f.copyEmail}
          </ActionButton>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} noValidate aria-label={f.label} className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-10 lg:p-12">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="contact-name" label={f.name} error={errors.name}>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={f.namePlaceholder}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name", "contact-name")}
            className="field"
          />
        </Field>
        <Field id="contact-email" label={f.email} error={errors.email}>
          <Input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            placeholder={f.emailPlaceholder}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email", "contact-email")}
            className="field text-start"
          />
        </Field>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field id="contact-type" label={f.type} error={errors.type}>
          <NativeSelect
            id="contact-type"
            name="type"
            value={values.type}
            onChange={(event) => update("type", event.target.value)}
            aria-invalid={Boolean(errors.type)}
            aria-describedby={describedBy("type", "contact-type")}
            className={cn("field", !values.type && "text-stone")}
          >
            <option value="" disabled>
              {f.typePlaceholder}
            </option>
            {f.types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field id="contact-timeline" label={f.timeline} optionalLabel={f.optional}>
          <NativeSelect
            id="contact-timeline"
            name="timeline"
            value={values.timeline}
            onChange={(event) => update("timeline", event.target.value)}
            className={cn("field", !values.timeline && "text-stone")}
          >
            <option value="">{f.timelinePlaceholder}</option>
            {f.timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium text-ink">{f.budget}</legend>
        <div className="mt-2 flex flex-wrap gap-2 pt-0.5">
          {f.budgets.map((budget, index) => {
            const inputId = `contact-budget-${index}`;
            return (
              <label key={budget} htmlFor={inputId} className="relative cursor-pointer">
                <input
                  id={inputId}
                  name="budget"
                  type="radio"
                  value={budget}
                  checked={values.budget === budget}
                  onChange={() => update("budget", budget)}
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby={describedBy("budget", "contact-budget")}
                  className="chip-input"
                />
                <span className="chip">{budget}</span>
              </label>
            );
          })}
        </div>
        <p id="contact-budget-error" className="mt-1.5 text-sm text-clay-deep" role="alert">
          {errors.budget ?? ""}
        </p>
      </fieldset>

      <div className="mt-2">
        <Field id="contact-message" label={f.message} error={errors.message}>
          <Textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder={f.messagePlaceholder}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message", "contact-message")}
            className="field"
          />
        </Field>
      </div>

      {!configured ? (
        <p role="note" className="mt-6 flex gap-3 rounded-xl bg-cream/70 p-4 text-sm leading-relaxed text-ink-soft">
          <Info className="mt-0.5 shrink-0 text-clay-deep" size={18} />
          <span>{f.notConnected}</span>
        </p>
      ) : null}

      {status === "error" ? (
        <p role="alert" className="mt-6 rounded-xl bg-clay-deep/10 p-4 text-sm leading-relaxed text-clay-deep">
          {f.errorGeneric} {serverMessage}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm leading-relaxed text-stone">{f.note}</p>
        {configured ? (
          <Button type="submit" disabled={sending} className="group h-14 shrink-0 px-7 text-base">
            {sending ? f.sending : f.submit}
            {sending ? null : (
              <ArrowRight className="transition-transform duration-200 ease-out group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            )}
          </Button>
        ) : (
          <ActionButton type="submit" size="lg" icon={<Mail />} iconPosition="left">
            {f.emailFallback}
          </ActionButton>
        )}
      </div>
    </form>
  );
}
