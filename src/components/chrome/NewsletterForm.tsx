"use client";

import { useState } from "react";

export default function NewsletterForm({
  source = "footer",
  compact = false,
}: {
  source?: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setState("done");
      setMsg(`You are in — code FIRST10 is live in your bag.`);
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (state === "done") {
    return (
      <div className="border border-forest bg-white/40 p-5">
        <p className="label text-forest">Confirmed</p>
        <p className="mt-2 text-sm leading-relaxed">{msg}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="self-end">
      <div className="flex items-end gap-3">
        <label className="flex-1">
          <span className="label text-muted">Email address</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="field mt-1"
          />
        </label>
        <button className="btn-ink shrink-0" disabled={state === "busy"}>
          {state === "busy" ? "Sending…" : compact ? "Join" : "Claim 10%"}
        </button>
      </div>
      {state === "error" && <p className="mt-2 text-xs text-vermilion">{msg}</p>}
      <p className="mt-3 text-xs text-muted">
        One email a month. Unsubscribe in a click. Code applies at checkout.
      </p>
    </form>
  );
}
