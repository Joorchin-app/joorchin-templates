import { useState } from "react";
import { newsletterPost } from "@/site/lib/api";
function NewsletterForm({ source = "footer" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");
  async function onSubmit(event) {
    event.preventDefault();
    setState("busy");
    try {
      const data = await newsletterPost(email, source);
      if (data.ok) {
        setState("done");
        setMessage(data.message ?? "Subscribed.");
        setEmail("");
      } else {
        setState("error");
        setMessage(data.error ?? "Something went wrong.");
      }
    } catch {
      setState("error");
      setMessage("Network error \u2014 try again.");
    }
  }
  return <form onSubmit={onSubmit} className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
    type="email"
    required
    value={email}
    onChange={(event) => setEmail(event.target.value)}
    placeholder="you@workshop.com"
    className="field h-12 flex-1"
    aria-label="Email address"
  />
        <button type="submit" disabled={state === "busy"} className="btn-primary h-12 px-6">
          {state === "busy" ? "Joining\u2026" : "Get trade pricing"}
        </button>
      </div>
      {message ? <p
    className={`mt-2 text-xs ${state === "done" ? "text-mint" : state === "error" ? "text-accent" : "text-zinc-500"}`}
  >
          {message}
        </p> : <p className="mt-2 text-xs text-zinc-500">
          Weekly stock drops, fitment bulletins and workshop offers. Unsubscribe in one click.
        </p>}
    </form>;
}
export {
  NewsletterForm as default
};
