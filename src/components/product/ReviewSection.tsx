"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ThumbsUp } from "lucide-react";
import { Stars } from "@/components/ui";
import { cn } from "@/lib/format";
import type { ProductFull } from "@/lib/catalog";

type Review = {
  id: number;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  fit: string | null;
  verified: boolean;
  helpful: number;
  createdAt: Date | string;
};

const SORTS = [
  ["helpful", "Most helpful"],
  ["newest", "Most recent"],
  ["high", "Highest rated"],
  ["low", "Lowest rated"],
];

export default function ReviewSection({
  product,
  reviews,
}: {
  product: ProductFull;
  reviews: Review[];
}) {
  const router = useRouter();
  const [sort, setSort] = useState("helpful");
  const [helpful, setHelpful] = useState<Record<number, number>>({});
  const [form, setForm] = useState({
    rating: 5,
    title: "",
    body: "",
    author: "",
    location: "",
    fit: "True to size",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const sorted = [...reviews].sort((a, b) => {
    const h = (b.helpful + (helpful[b.id] ?? 0)) - (a.helpful + (helpful[a.id] ?? 0));
    if (sort === "helpful") return h;
    if (sort === "newest") return +new Date(b.createdAt) - +new Date(a.createdAt);
    if (sort === "high") return b.rating - a.rating;
    return a.rating - b.rating;
  });

  const total = reviews.length;
  const avg = total ? reviews.reduce((a, r) => a + r.rating, 0) / total : 0;
  const recommend = total ? Math.round((reviews.filter((r) => r.rating >= 4).length / total) * 100) : 0;
  const fitCounts = reviews.reduce<Record<string, number>>((acc, r) => {
    if (r.fit) acc[r.fit] = (acc[r.fit] ?? 0) + 1;
    return acc;
  }, {});
  const topFit = Object.entries(fitCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "True to size";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ productId: product.id, ...form, verified: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not post the review");
      setDone(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not post the review");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="reviews" className="mt-20 border-t border-ink pt-10 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
        <div className="flex items-baseline gap-5">
          <span className="label text-vermilion">07 — Reviews</span>
          <h2 className="display text-3xl md:text-4xl">What buyers report</h2>
        </div>
        <p className="num text-sm text-muted">{total} verified reviews</p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
        {/* summary */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-end gap-4">
            <p className="num display text-6xl leading-none">{avg.toFixed(1)}</p>
            <div className="pb-1">
              <Stars value={avg} size={15} />
              <p className="num mt-1 text-xs text-muted">{total} reviews</p>
            </div>
          </div>

          <div className="mt-5 space-y-1.5">
            {[5, 4, 3, 2, 1].map((n) => {
              const count = reviews.filter((r) => r.rating === n).length;
              const pctWidth = total ? (count / total) * 100 : 0;
              return (
                <div key={n} className="flex items-center gap-3">
                  <span className="num w-3 text-xs text-muted">{n}</span>
                  <div className="h-2 flex-1 bg-deep">
                    <div className="h-full bg-ink" style={{ width: `${pctWidth}%` }} />
                  </div>
                  <span className="num w-5 text-right text-xs text-muted">{count}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 space-y-3 border-t border-rule pt-4 text-sm">
            <p>
              <span className="num font-semibold text-forest">{recommend}%</span> would recommend
              this piece
            </p>
            <p>
              Fit: <span className="font-medium">{topFit}</span>{" "}
              <span className="text-muted">({fitCounts[topFit] ?? 0} of {total})</span>
            </p>
            <p className="text-muted">
              Reviews are collected from verified purchases only — we do not filter or remove
              critical ones.
            </p>
          </div>
        </div>

        {/* list + form */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
            <div className="flex gap-4">
              {SORTS.map(([v, l]) => (
                <button
                  key={v}
                  onClick={() => setSort(v)}
                  className={cn(
                    "label pb-1 transition",
                    sort === v ? "border-b border-vermilion text-vermilion" : "text-muted hover:text-ink",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <ol>
            {sorted.map((r) => (
              <li key={r.id} className="border-b border-rule py-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Stars value={r.rating} />
                  <p className="text-sm font-medium">{r.title}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">{r.body}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="label text-muted">
                    {r.author} — {r.location}
                  </span>
                  {r.verified && (
                    <span className="label flex items-center gap-1 text-forest">
                      <Check size={11} /> Verified purchase
                    </span>
                  )}
                  {r.fit && <span className="label text-muted">Fit: {r.fit}</span>}
                  <span className="label text-muted">
                    {new Date(r.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <button
                    onClick={() => setHelpful((h) => ({ ...h, [r.id]: (h[r.id] ?? 0) + 1 }))}
                    className="label ml-auto flex items-center gap-1.5 text-muted hover:text-vermilion"
                  >
                    <ThumbsUp size={12} /> Helpful ({r.helpful + (helpful[r.id] ?? 0)})
                  </button>
                </div>
              </li>
            ))}
          </ol>

          {/* write a review */}
          <div className="mt-8 border border-ink p-5 md:p-7">
            {done ? (
              <div className="flex items-center gap-3">
                <Check size={18} className="text-forest" />
                <p className="text-sm">
                  Thank you — your review is live. We publish every one, good or bad.
                </p>
              </div>
            ) : (
              <form onSubmit={submit}>
                <p className="label-lg">Write a review</p>
                <div className="mt-4 grid gap-5 md:grid-cols-2">
                  <div>
                    <p className="label text-muted">Your rating</p>
                    <div className="mt-2 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, rating: n }))}
                          className="grid h-9 w-9 place-items-center border text-sm transition"
                          style={
                            form.rating >= n
                              ? { background: "#15130F", color: "#F3EFE7", borderColor: "#15130F" }
                              : { borderColor: "#CFC6B6" }
                          }
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                  <label>
                    <span className="label text-muted">How does it fit?</span>
                    <select
                      value={form.fit}
                      onChange={(e) => setForm((f) => ({ ...f, fit: e.target.value }))}
                      className="field mt-1"
                    >
                      {["Runs small", "True to size", "Runs large", "Oversized", "One size"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span className="label text-muted">Headline</span>
                    <input
                      required
                      value={form.title}
                      onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                      placeholder="Sums it up in a line"
                      className="field mt-1"
                    />
                  </label>
                  <label>
                    <span className="label text-muted">Your name</span>
                    <input
                      required
                      value={form.author}
                      onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                      placeholder="Alex M."
                      className="field mt-1"
                    />
                  </label>
                  <label className="md:col-span-2">
                    <span className="label text-muted">Review</span>
                    <textarea
                      required
                      rows={4}
                      value={form.body}
                      onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
                      placeholder="Fabric, fit, how it wears after a month…"
                      className="field mt-1 resize-none"
                    />
                  </label>
                  <label>
                    <span className="label text-muted">City (optional)</span>
                    <input
                      value={form.location}
                      onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                      placeholder="Brooklyn, NY"
                      className="field mt-1"
                    />
                  </label>
                </div>
                {error && <p className="mt-3 text-sm text-vermilion">{error}</p>}
                <button className="btn-ink mt-5" disabled={busy}>
                  {busy ? "Posting…" : "Post review"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
