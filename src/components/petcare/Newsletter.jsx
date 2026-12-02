import { useId, useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { createEntity } from "@/api/joorchin";
import { normalizeIranianMobile } from "@/api/auth";
import { IMAGES, NEWSLETTER } from "@/content/petcare";
import { PetImage } from "./PetImage";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SITE_CONNECTED = Boolean(import.meta.env.VITE_APP_ID);

/** Accepts an email address or an Iranian mobile number. */
function parseContact(raw) {
  const value = String(raw || "").trim();
  if (EMAIL_RE.test(value)) return { channel: "email", contact: value.toLowerCase() };
  const mobile = normalizeIranianMobile(value);
  if (mobile) return { channel: "phone", contact: mobile };
  return null;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    field.remove();
    return ok;
  }
}

/**
 * Newsletter banner (DESIGN.md §4.11): warm orange-gold banner with an
 * email/phone input and an instant discount-code reveal.
 *
 * The signup is written to the `newsletter_subscriber` model through the
 * Joorchin visitor API. The code is only a client-side reward: when the write
 * fails the banner says so instead of claiming the subscription was saved.
 */
export function Newsletter() {
  const inputId = useId();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | saved | unsaved
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const revealed = status === "saved" || status === "unsaved";

  async function submit(event) {
    event.preventDefault();
    const parsed = parseContact(value);
    if (!parsed) {
      setError(NEWSLETTER.invalid);
      return;
    }
    setError("");
    setStatus("submitting");
    try {
      await createEntity("newsletter_subscriber", parsed);
      setStatus("saved");
    } catch {
      setStatus("unsaved");
    }
  }

  async function handleCopy() {
    const ok = await copyText(NEWSLETTER.code);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="newsletter" aria-label="عضویت در خبرنامه" className="pt-16 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="newsletter-warm-bg relative rounded-[2.5rem] p-6 shadow-soft sm:p-10 lg:px-16 lg:py-12">
          {/* Cute dog overlapping the top-left edge (left = end in RTL) */}
          <div className="absolute -top-10 end-4 size-24 rotate-6 overflow-hidden rounded-3xl border-4 border-white bg-cream-200 shadow-card sm:-top-14 sm:end-10 sm:size-32 lg:end-16">
            <PetImage src={IMAGES.newsletter} alt={NEWSLETTER.imageAlt} className="size-full object-cover" />
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-black text-orange-ink">
                <Sparkles aria-hidden className="size-3.5" />
                هدیه ویژه
              </span>
              <h2 className="mt-3 text-2xl leading-snug font-black text-ink sm:text-3xl">{NEWSLETTER.title}</h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-ink/80 sm:text-base">{NEWSLETTER.description}</p>
            </div>

            <div className="lg:col-span-5">
              {revealed ? (
                <div className="rounded-3xl border border-cream-300 bg-white p-5 shadow-soft">
                  <p className="text-xs font-bold text-muted">{NEWSLETTER.codeLabel}</p>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <b dir="ltr" className="text-2xl font-black tracking-[0.18em] text-sage-dark sm:text-3xl">
                      {NEWSLETTER.code}
                    </b>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-orange-light px-4 text-xs font-black text-orange-ink transition-colors hover:bg-orange hover:text-ink"
                    >
                      {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                      {copied ? NEWSLETTER.copied : NEWSLETTER.copy}
                    </button>
                  </div>
                  <p role="status" className="mt-3 text-xs leading-6 text-muted">
                    {status === "saved"
                      ? "ثبت شد! کد را هنگام تسویه‌حساب وارد کنید."
                      : SITE_CONNECTED
                        ? "ثبت ایمیل انجام نشد، اما کد تخفیف برای شما فعال است."
                        : "سایت هنوز به جورچین متصل نیست، بنابراین ایمیل شما ثبت نشد. کد تخفیف همچنان قابل استفاده است."}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setCopied(false);
                    }}
                    className="mt-2 text-xs font-bold text-orange-ink underline underline-offset-4"
                  >
                    ویرایش ایمیل
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-2">
                  <label htmlFor={inputId} className="sr-only">
                    {NEWSLETTER.placeholder}
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id={inputId}
                      type="text"
                      inputMode="email"
                      dir="ltr"
                      autoComplete="email"
                      value={value}
                      onChange={(event) => {
                        setValue(event.target.value);
                        if (error) setError("");
                      }}
                      placeholder={NEWSLETTER.placeholder}
                      aria-invalid={error ? "true" : undefined}
                      aria-describedby={error ? `${inputId}-error` : undefined}
                      className="h-12 flex-1 rounded-full border border-cream-300 bg-white px-5 text-start text-sm text-ink placeholder:text-muted focus:border-orange focus:ring-2 focus:ring-orange/30 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="h-12 shrink-0 rounded-full bg-orange px-6 text-sm font-black text-ink shadow-glow transition-colors hover:bg-orange-dark disabled:opacity-60"
                    >
                      {status === "submitting" ? "در حال ثبت..." : NEWSLETTER.cta}
                    </button>
                  </div>
                  {error ? (
                    <p id={`${inputId}-error`} role="alert" className="px-2 text-xs font-bold text-ink">
                      {error}
                    </p>
                  ) : null}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
