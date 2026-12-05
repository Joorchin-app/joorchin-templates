import { useId, useState } from "react";
import { Check, Copy } from "lucide-react";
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
 * Newsletter banner: solid Soft Pink surface (#F5DCE5, no gradients) with
 * Blush Pink border, crisp 8px form controls, and framed dog portrait.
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
    <section
      id="newsletter"
      aria-label="عضویت در خبرنامه"
      className="mx-auto max-w-[1280px] px-4 pb-10 sm:px-8 sm:pb-16"
    >
      <div className="relative rounded-xl border border-blush-pink bg-light-secondary-container p-6 sm:p-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="z-10 flex flex-col items-start gap-2 text-start lg:col-span-7">
            <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-light-on-secondary-container sm:text-[34px] sm:leading-[40px]">
              {NEWSLETTER.title}
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-light-on-secondary-container">
              {NEWSLETTER.description}
            </p>

            {revealed ? (
              <div className="mt-2 space-y-2">
                <div className="inline-flex flex-wrap items-center gap-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 text-light-on-surface">
                  <span className="font-label text-[12px] font-semibold">{NEWSLETTER.codeLabel}</span>
                  <span
                    dir="ltr"
                    className="rounded-lg bg-light-primary px-2.5 py-0.5 font-mono text-[12px] font-medium text-light-on-primary"
                  >
                    {NEWSLETTER.code}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1 font-label text-[11px] font-semibold text-light-on-surface transition-colors hover:border-powder-blue"
                  >
                    {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
                    {copied ? NEWSLETTER.copied : NEWSLETTER.copy}
                  </button>
                </div>
                <p role="status" className="font-body text-[12px] text-light-on-secondary-container">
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
                  className="font-label text-[12px] font-semibold text-light-primary underline underline-offset-4"
                >
                  ویرایش ایمیل
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="w-full max-w-lg pt-2">
                <label htmlFor={inputId} className="sr-only">
                  {NEWSLETTER.placeholder}
                </label>
                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                  <input
                    id={inputId}
                    type="text"
                    inputMode="email"
                    autoComplete="email"
                    value={value}
                    onChange={(event) => {
                      setValue(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder={NEWSLETTER.placeholder}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    className="flex-1 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-[14px] leading-[22px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-powder-blue focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="shrink-0 rounded-lg bg-light-primary px-7 py-3 font-label text-[14px] leading-[20px] font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-blue disabled:opacity-60"
                  >
                    {status === "submitting" ? "در حال ثبت..." : NEWSLETTER.cta}
                  </button>
                </div>
                {error ? (
                  <p id={`${inputId}-error`} role="alert" className="mt-1.5 font-label text-[12px] font-semibold text-light-error">
                    {error}
                  </p>
                ) : null}
              </form>
            )}
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="h-48 w-56 overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest sm:h-56 sm:w-72">
              <PetImage src={IMAGES.newsletter} alt={NEWSLETTER.imageAlt} className="size-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
