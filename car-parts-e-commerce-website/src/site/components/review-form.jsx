import { useState } from "react";
import { reviewsPost } from "@/site/lib/api";
function ReviewForm({ partId, slug }) {
  const [open, setOpen] = useState(false);
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");
  if (!open) {
    return <button type="button" onClick={() => setOpen(true)} className="btn-dark">
        ثبت نظر
      </button>;
  }
  async function submit(event) {
    event.preventDefault();
    setState("busy");
    try {
      const data = await reviewsPost({ partId, author, title, body, rating });
      if (data.ok) {
        setState("done");
        setMessage(data.message ?? "\u0646\u0638\u0631 \u062B\u0628\u062A \u0634\u062F.");
        setAuthor("");
        setTitle("");
        setBody("");
        setOpen(false);
      } else {
        setState("error");
        setMessage(data.error ?? "\u062B\u0628\u062A \u0646\u0638\u0631 \u0645\u0645\u06A9\u0646 \u0646\u0634\u062F.");
      }
    } catch {
      setState("error");
      setMessage("\u062E\u0637\u0627\u06CC \u0634\u0628\u06A9\u0647 \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.");
    }
  }
  return <form onSubmit={submit} className="card space-y-4 p-6">
      <div>
        <p className="label">امتیاز شما</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => <button
    key={value}
    type="button"
    onClick={() => setRating(value)}
    aria-label={`${value} \u0633\u062A\u0627\u0631\u0647`}
    className={`h-10 w-10 rounded-lg text-lg transition ${value <= rating ? "bg-amber-glow/20 text-amber-glow" : "bg-surface-2 text-zinc-600"}`}
  >
              ★
            </button>)}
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
          {state === "busy" ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644\u2026" : "\u062B\u0628\u062A \u0646\u0638\u0631"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="btn-ghost">
          انصراف
        </button>
        {message ? <span className={`text-xs ${state === "done" ? "text-mint" : "text-accent"}`}>{message}</span> : null}
      </div>
    </form>;
}
export {
  ReviewForm as default
};
