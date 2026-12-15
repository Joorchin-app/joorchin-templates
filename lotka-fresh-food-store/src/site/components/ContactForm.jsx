import { useState } from "react";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { submitContactMessage } from "@/api/plugins/forms";
import { useSiteLanguage } from "@/site/lib/i18n";

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const { t, dir } = useSiteLanguage();
  const [draft, setDraft] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  function update(field, value) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await submitContactMessage({
        name: draft.name.trim(),
        email: draft.email.trim(),
        phone: draft.phone.trim(),
        subject: draft.subject.trim(),
        message: draft.message.trim(),
        source: "lotka-contact-page",
      });
      setStatus("sent");
      setDraft(EMPTY);
    } catch (reason) {
      setStatus("error");
      setError(reason instanceof Error ? reason.message : t("common.unknownError"));
    }
  }

  if (status === "sent") {
    return (
      <div className="contact-success" role="status" dir={dir}>
        <span className="success-mark"><CheckCircle2 size={23} /></span>
        <h2>{t("contact.sentTitle")}</h2>
        <p>{t("contact.sentBody")}</p>
        <button className="button button-outline" type="button" onClick={() => setStatus("idle")}>{t("contact.sendAnother")} <ArrowLeft size={16} /></button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} dir={dir}>
      <div className="form-grid-two">
        <label className="field"><span>{t("contact.name")} <b aria-hidden="true">*</b></span><input name="name" autoComplete="name" required maxLength={120} value={draft.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label className="field"><span>{t("contact.email")}</span><input name="email" type="email" autoComplete="email" maxLength={254} value={draft.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label className="field"><span>{t("contact.phone")}</span><input name="phone" type="tel" autoComplete="tel" dir="ltr" maxLength={40} value={draft.phone} onChange={(event) => update("phone", event.target.value)} /></label>
        <label className="field"><span>{t("contact.subject")}</span><input name="subject" maxLength={180} value={draft.subject} onChange={(event) => update("subject", event.target.value)} /></label>
      </div>
      <label className="field"><span>{t("contact.message")} <b aria-hidden="true">*</b></span><textarea name="message" rows={6} required maxLength={4000} placeholder={t("contact.messagePlaceholder")} value={draft.message} onChange={(event) => update("message", event.target.value)} /></label>
      {error ? <p className="form-message form-message-error" role="alert">{error}</p> : null}
      <div className="contact-form-foot">
        <p className="privacy-note">{t("contact.privacy")}</p>
        <button className="button button-fire" type="submit" disabled={status === "sending"}>{status === "sending" ? t("contact.sending") : t("contact.send")} <Send size={16} /></button>
      </div>
    </form>
  );
}
