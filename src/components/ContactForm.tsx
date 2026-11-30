"use client";

import { useState } from "react";
import { Check, Loader2, Send } from "lucide-react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", subject: "", body: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "خطا");
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="card-counter p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-pine text-kraft">
          <Check size={26} />
        </span>
        <h3 className="mt-4 text-3xl text-pine">پیامتان ثبت شد</h3>
        <p className="mt-2 text-sm leading-7 text-ink/70">
          در کمتر از یک ساعت کاری با شما تماس می‌گیریم. اگر فوری است، همین حالا
          زنگ بزنید: ۰۱۳ ۴۲۲۲ ۰۰۰۰
        </p>
        <button
          className="btn btn-ghost mt-5"
          onClick={() => {
            setForm({ name: "", phone: "", subject: "", body: "" });
            setState("idle");
          }}
        >
          پیام دیگری بفرستم
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card-counter p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="نام و نام خانوادگی"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          placeholder="مثلاً سمیرا رستگار"
        />
        <Field
          label="شمارهٔ موبایل"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
          placeholder="۰۹۱۲۱۲۳۴۵۶۷"
          inputMode="numeric"
        />
      </div>
      <div className="mt-4">
        <Field
          label="موضوع"
          value={form.subject}
          onChange={(v) => setForm({ ...form, subject: v })}
          placeholder="سفارش عمده، شکایت، پیشنهاد…"
        />
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-[0.78rem] font-bold text-ink/70">متن پیام</span>
        <textarea
          required
          minLength={10}
          rows={5}
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          placeholder="بنویسید چه می‌خواهید؛ دربارهٔ وزن، زمان تحویل یا فاکتور رسمی…"
          className="w-full border border-pine/40 bg-[#fbf7ee] px-3 py-2.5 text-sm leading-7 outline-none focus:border-pine"
        />
      </label>

      {error && (
        <p className="mt-3 border-r-2 border-persimmon bg-persimmon/10 px-3 py-2 text-[0.8rem] text-persimmon-600">
          {error}
        </p>
      )}

      <button type="submit" disabled={state === "sending"} className="btn btn-fire mt-5 w-full sm:w-auto">
        {state === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> در حال ارسال…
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

function Field({
  label,
  value,
  onChange,
  placeholder,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  inputMode?: "numeric" | "text";
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.78rem] font-bold text-ink/70">{label}</span>
      <input
        required
        value={value}
        inputMode={inputMode}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-pine/40 bg-[#fbf7ee] px-3 py-2.5 text-sm outline-none focus:border-pine"
      />
    </label>
  );
}
