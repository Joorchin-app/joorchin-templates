import { configured } from "@/lib/joorchin";
import { sendMessage } from "@/lib/entities";

import { useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      await sendMessage(form);
      setState("sent");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "پیام ارسال نشد.");
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className="rounded-2xl border border-line bg-paper p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-deep text-ice">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 13l4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 className="mt-4 font-heading text-xl font-bold">پیامتان رسید</h2>
        <p className="mt-2 text-sm text-ink-soft">
          در ساعات کاری، حداکثر تا یک ساعت بعد پاسخ می‌دهیم. برای سفارش فوری تماس بگیرید.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-6 rounded-full border border-deep px-6 py-2.5 text-sm font-bold text-deep transition hover:bg-deep hover:text-ice"
        >
          پیام دیگری بفرستم
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-paper p-6 md:p-8">
      {state === "error" && error ? (
        <p role="alert" className="mb-4 rounded-lg bg-clay/10 px-4 py-3 text-sm text-clay">
          {error}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-ink-soft">
            نام <span className="text-clay">*</span>
          </span>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-line bg-ice/50 px-4 py-3 text-sm outline-none transition focus:border-deep"
            placeholder="نام و نام خانوادگی"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-ink-soft">شمارهٔ تماس</span>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="num w-full rounded-lg border border-line bg-ice/50 px-4 py-3 text-sm outline-none transition focus:border-deep"
            placeholder="۰۹۱۲…"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-bold text-ink-soft">ایمیل</span>
        <input
          type="email"
          dir="ltr"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full rounded-lg border border-line bg-ice/50 px-4 py-3 text-left text-sm outline-none transition focus:border-deep"
          placeholder="you@example.com"
        />
      </label>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-bold text-ink-soft">
          پیام <span className="text-clay">*</span>
        </span>
        <textarea
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-lg border border-line bg-ice/50 px-4 py-3 text-sm outline-none transition focus:border-deep"
          placeholder="سفارش، زمان تحویل، نوع برش یا هر سوال دیگری…"
        />
      </label>

      <button
        type="submit"
        disabled={!configured || state === "sending"}
        className="mt-5 w-full rounded-full bg-deep py-3.5 text-sm font-bold text-ice transition hover:bg-ink disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {!configured ? "ارسال پیام در پیش‌نمایش غیرفعال است" : state === "sending" ? "در حال ارسال…" : "ارسال پیام"}
      </button>

      <p className="mt-4 text-[0.75rem] leading-relaxed text-ink-soft">
        اطلاعات شما فقط برای پاسخ به همین درخواست استفاده می‌شود و در اختیار شخص ثالثی قرار
        نمی‌گیرد.
      </p>
    </form>
  );
}
