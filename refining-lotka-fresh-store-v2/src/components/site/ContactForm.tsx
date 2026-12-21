import { configured } from "@/lib/joorchin";
import { sendMessage } from "@/lib/entities";

import { useState } from "react";
import { Check, Loader2, Send } from "lucide-react";

type State = "idle" | "sending" | "done" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    setError("");
    try {
      await sendMessage(data);
      setState("done");
      form.reset();
    } catch (err) {
      console.error("Contact message submission failed", err);
      setState("error");
      setError("پیام ارسال نشد؛ کمی بعد دوباره تلاش کنید");
    }
  };

  if (state === "done") {
    return (
      <div className="border-2 border-pine bg-kraft p-7 text-center">
        <Check size={34} className="mx-auto text-pine" />
        <p className="mt-3 font-display text-xl text-pine">پیام شما ثبت شد</p>
        <p className="mt-2 text-sm leading-7 text-ink-soft">
          پیشخوان‌دار همان روز با شما تماس می‌گیرد.
        </p>
        <button type="button" className="btn-outline mt-5" onClick={() => setState("idle")}>
          پیام دیگری بنویسم
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="eyebrow text-ink-faint">نام *</span>
          <input name="name" required aria-required="true" autoComplete="name" className="field" placeholder="نام و نام خانوادگی" />
        </label>
        <label className="grid gap-1.5">
          <span className="eyebrow text-ink-faint">تلفن</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field text-left"
            placeholder="۰۹…"
            dir="ltr"
            inputMode="tel"
          />
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className="eyebrow text-ink-faint">ایمیل</span>
        <input name="email" type="email" autoComplete="email" inputMode="email" className="field text-left" placeholder="اختیاری" dir="ltr" />
      </label>
      <label className="grid gap-1.5">
        <span className="eyebrow text-ink-faint">پیام *</span>
        <textarea
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="چه چیزی نیاز دارید؟"
        />
      </label>

      {state === "error" && (
        <p id="contact-form-error" role="alert" className="border-r-4 border-danger bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <button type="submit" disabled={!configured || state === "sending"} className="btn-solid justify-self-start">
        {!configured ? "ارسال پیام در پیش‌نمایش غیرفعال است" : state === "sending" ? (
          <>
            <Loader2 size={17} className="animate-spin" /> در حال ارسال…
          </>
        ) : (
          <>
            <Send size={16} /> ارسال پیام
          </>
        )}
      </button>
    </form>
  );
}
