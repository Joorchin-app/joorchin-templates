"use client";

import { useState } from "react";

export default function ReviewForm({ partId, slug }: { partId: number; slug: string }) {
  const [open, setOpen] = useState(false);
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="btn-dark">
        ثبت نظر
      </button>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("busy");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ partId, slug, author, title, body, rating }),
      });
      const data = (await response.json()) as { ok: boolean; message?: string; error?: string };
      if (data.ok) {
        setState("done");
        setMessage(data.message ?? "نظر ثبت شد.");
        setAuthor("");
        setTitle("");
        setBody("");
        setOpen(false);
      } else {
        setState("error");
        setMessage(data.error ?? "ثبت نظر ممکن نشد.");
      }
    } catch {
      setState("error");
      setMessage("خطای شبکه — دوباره تلاش کنید.");
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <div>
        <p className="label">امتیاز شما</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`${value} ستاره`}
              className={`h-10 w-10 rounded-lg text-lg transition ${
                value <= rating ? "bg-amber-glow/20 text-amber-glow" : "bg-surface-2 text-zinc-600"
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="review-author">
            نام شما
          </label>
          <input
            id="review-author"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            required
            className="field"
            placeholder="مثلاً علی م."
          />
        </div>
        <div>
          <label className="label" htmlFor="review-title">
            تیتر نظر
          </label>
          <input
            id="review-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="field"
            placeholder="اندازه‌ی دقیق، بدون صدا"
          />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="review-body">
          نتیجه‌ی نصب چطور بود؟
        </label>
        <textarea
          id="review-body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          required
          rows={4}
          className="field"
          placeholder="خودرو، زمان نصب، و اینکه بعد از استفاده چطور کار می‌کند…"
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={state === "busy"} className="btn-primary">
          {state === "busy" ? "در حال ارسال…" : "ثبت نظر"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="btn-ghost">
          انصراف
        </button>
        {message ? (
          <span className={`text-xs ${state === "done" ? "text-mint" : "text-accent"}`}>{message}</span>
        ) : null}
      </div>
    </form>
  );
}
