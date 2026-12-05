import { useState } from "react";
import { createEntity } from "@/api/joorchin";
import config from "./config.json";
import { subscribe } from "./persistence";
import { EMAIL_RE, text, words } from "./shared";

const APP_ID = import.meta.env.VITE_APP_ID || "";

/**
 * Newsletter sign-up against the declared `newsletter` model. Success is only
 * reported after the SDK confirms a persisted row; an unconfigured app explains
 * the setup requirement instead of pretending to save.
 */
export default function NewsletterForm({ lang }) {
  const t = words[lang];
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState("idle"); // idle | sending | ok | error
  const [message, setMessage] = useState("");

  const configured = Boolean(APP_ID.trim());

  async function onSubmit(event) {
    event.preventDefault();
    if (state === "sending") return;
    setMessage("");
    if (!EMAIL_RE.test(email.trim())) {
      setState("error");
      setMessage(t.invalidEmail);
      return;
    }
    if (!consent) {
      setState("error");
      setMessage(t.consentRequired);
      return;
    }
    if (!configured) {
      setState("error");
      setMessage(t.connectRequired);
      return;
    }
    setState("sending");
    try {
      await subscribe(createEntity, APP_ID, {
        email,
        consent: true,
        language: lang,
        source: "footer",
      });
      setState("ok");
      setMessage(t.subscribed);
      setEmail("");
      setConsent(false);
    } catch {
      setState("error");
      setMessage(t.consentError);
    }
  }

  return (
    <form className="newsletter-form" onSubmit={onSubmit} noValidate>
      <div className="row">
        <label className="field" style={{ flex: "1 1 220px" }}>
          <span className="visually-hidden">{t.email}</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder={t.email}
            aria-label={t.email}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state !== "sending") setState("idle");
            }}
            aria-invalid={state === "error" ? "true" : undefined}
          />
        </label>
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? t.sending : t.subscribe}
        </button>
      </div>
      <label className="consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (state !== "sending") setState("idle");
          }}
          required
        />
        <span>{text(config.newsletter.consent, lang)}</span>
      </label>
      <p
        className={`status ${state === "ok" ? "ok-text" : state === "error" ? "error-text" : ""}`}
        role="status"
        aria-live="polite"
        data-tone={state === "ok" ? "ok" : state === "error" ? "error" : undefined}
      >
        {state === "ok" || state === "error" ? message : t.newsletterNote}
      </p>
    </form>
  );
}
