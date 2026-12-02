"use client";

import { useState } from "react";

const TOPICS = [
  { value: "fitment", label: "آیا روی خودروی من نصب می‌شود؟" },
  { value: "order", label: "وضعیت سفارش یا ارسال" },
  { value: "returns", label: "مرجوعی یا مطالبه‌ی ضمانت" },
  { value: "trade", label: "باز کردن حساب تعاونی" },
  { value: "part", label: "قطعه‌ای که در کاتالوگ نیست" },
  { value: "jacks", label: "انتخاب جک و بالابر مناسب" },
  { value: "general", label: "موضوع دیگر" },
];

export default function SupportForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    topic: "fitment",
    vehicle: "",
    message: "",
  });
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("busy");
    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok: boolean; message?: string; error?: string };
      if (data.ok) {
        setState("done");
        setMessage(data.message ?? "پیام شما دریافت شد.");
        setValues({ name: "", email: "", topic: "fitment", vehicle: "", message: "" });
      } else {
        setState("error");
        setMessage(data.error ?? "ارسال پیام ممکن نشد.");
      }
    } catch {
      setState("error");
      setMessage("خطای شبکه — دوباره تلاش کنید.");
    }
  }

  if (state === "done") {
    return (
      <div className="card p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint/15 text-2xl">
          ✅
        </span>
        <h3 className="display mt-4 text-lg text-white">پیام شما دریافت شد</h3>
        <p className="mt-2 text-sm leading-loose text-zinc-400">{message}</p>
        <button type="button" onClick={() => setState("idle")} className="btn-dark mt-6">
          ارسال پیام دیگر
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="support-name">
            نام
          </label>
          <input
            id="support-name"
            required
            value={values.name}
            onChange={(event) => setValues((v) => ({ ...v, name: event.target.value }))}
            className="field"
          />
        </div>
        <div>
          <label className="label" htmlFor="support-email">
            ایمیل
          </label>
          <input
            id="support-email"
            type="email"
            required
            value={values.email}
            onChange={(event) => setValues((v) => ({ ...v, email: event.target.value }))}
            className="field"
            dir="ltr"
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="support-topic">
          موضوع درخواست چیست؟
        </label>
        <select
          id="support-topic"
          value={values.topic}
          onChange={(event) => setValues((v) => ({ ...v, topic: event.target.value }))}
          className="field"
        >
          {TOPICS.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="support-vehicle">
          خودرو یا شماره شاسی (اختیاری، پاسخ تطبیق را سریع‌تر می‌کند)
        </label>
        <input
          id="support-vehicle"
          placeholder="گلف GTI مدل ۲۰۱۸، موتور ۲ لیتر TSI"
          value={values.vehicle}
          onChange={(event) => setValues((v) => ({ ...v, vehicle: event.target.value }))}
          className="field"
        />
      </div>

      <div>
        <label className="label" htmlFor="support-message">
          چطور می‌توانیم کمک کنیم؟
        </label>
        <textarea
          id="support-message"
          required
          rows={5}
          value={values.message}
          onChange={(event) => setValues((v) => ({ ...v, message: event.target.value }))}
          className="field"
          placeholder="اگر کد قطعه یا شماره سفارش دارید، همراه بنویسید."
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={state === "busy"} className="btn-primary">
          {state === "busy" ? "در حال ارسال…" : "ارسال پیام"}
        </button>
        {message ? <span className="text-xs text-accent">{message}</span> : null}
      </div>
    </form>
  );
}
