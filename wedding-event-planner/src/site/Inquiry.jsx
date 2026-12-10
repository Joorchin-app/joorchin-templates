import { useState } from "react";
import { createEntity, APP_ID} from "@/api/joorchin";
import { Button } from "@/components/ui/button";
import { savePublic, eventPayload } from "./persistence";
import { text, words, localDay } from "./shared";
import config from "./config.json";
export default function Inquiry({ lang, selected = "" }) {
  const t = words[lang],
    configured = Boolean(APP_ID?.trim());
  const [pending, setPending] = useState(false),
    [status, setStatus] = useState("");
  const newsletter = config.model === "subscriber";
  async function submit(event) {
    event.preventDefault();
    if (pending || !configured) return;
    const form = event.currentTarget,
      values = Object.fromEntries(new FormData(form));
    // Normalize inside the try block so malformed values produce a localized error.
    let payload;
    setPending(true);
    setStatus("");
    try {
      payload = eventPayload(values, lang);
      await savePublic(
        newsletter
          ? (model, data) => createEntity("subscriber", data)
          : (model, data) => createEntity("eventinquiry", data),
        APP_ID,
        config.model,
        payload,
      );
      setStatus(newsletter ? "newsletter" : "sent");
      form.reset();
    } catch {
      setStatus("failed");
    } finally {
      setPending(false);
    }
  }
  return (
    <section id="contact" className="contact">
      <div>
        <span className="eyebrow">{t.contact}</span>
        <h2>{text(config.form, lang)}</h2>
        <p>{configured ? t.consent : t.setup}</p>
      </div>
      <form onSubmit={submit}>
        {!newsletter && (
          <label>
            {t.name}
            <input name="name" required maxLength={120} autoComplete="name" />
          </label>
        )}
        <label>
          {t.email}
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            dir="ltr"
          />
        </label>
        {!newsletter && (
          <>
            <label>
              {t.explore}
              <select
                name="subject"
                key={selected}
                defaultValue={selected || config.cards[0].id}
              >
                {config.cards.map((c) => (
                  <option key={c.id} value={c.id}>
                    {text(c.title, lang)}
                  </option>
                ))}
              </select>
            </label>
            {(config.extra || []).map(([key, type, en, fa]) => (
              <label key={key}>
                {lang === "fa" ? fa : en}
                <input
                  name={key}
                  type={type}
                  required={type !== "url"}
                  min={
                    type === "date"
                      ? localDay()
                      : type === "number"
                        ? 1
                        : undefined
                  }
                  step={type === "number" ? 1 : undefined}
                  maxLength={type === "text" ? 160 : undefined}
                />
              </label>
            ))}
            <label>
              {t.message}
              <textarea name="message" required maxLength={2000} rows={4} />
            </label>
          </>
        )}
        <label className="consent">
          <input name="consent" type="checkbox" required />
          {t.consent}
        </label>
        <Button type="submit" disabled={!configured || pending}>
          {pending ? t.sending : newsletter ? t.subscribe : t.send}
        </Button>
        <p role="status" aria-live="polite">
          {t[status] || status}
        </p>
      </form>
    </section>
  );
}
