/**
 * Danjeh Home consultation modal — the quick inquiry form opened from the
 * header CTA, the floating mobile button and the service/project buttons.
 * Submits into the consult_request model through the persistence seam; when
 * hosted, server errors are shown (never replaced by a fake success).
 */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { createEntity } from "@/api/joorchin";
import { createRequestSubmitter, KINDS, trackingCode } from "@/site/persistence";
import { PROJECT_TYPES } from "@/site/data";
import { text } from "@/site/shared";
import { useStudio } from "@/site/content";

const submit = createRequestSubmitter(createEntity);

export default function ConsultModal({ open, onClose, defaults = {} }) {
  const { locale, t } = useLang();
  const studio = useStudio();
  const firstField = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", type: "", city: "", area: "", desc: "" });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    setStatus("idle");
    setResult(null);
    setForm((f) => ({ ...f, type: defaults.type || "", desc: defaults.desc || f.desc }));
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => firstField.current?.focus(), 30);
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, defaults, onClose]);

  if (!open) return null;
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await submit(
        {
          name: form.name,
          phone: form.phone,
          kind: KINDS.consult,
          subject: [form.type, defaults.subject].filter(Boolean).join(" — "),
          location: form.city,
          area: form.area,
          services: defaults.services,
          message: form.desc,
          consent,
        },
        locale,
      );
      setResult(res);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const types = PROJECT_TYPES.map((x) => text(x, locale));
  if (form.type && !types.includes(form.type)) types.unshift(form.type);

  return (
    <div className="dj-modal-backdrop" onClick={onClose}>
      <div className="dj-modal" role="dialog" aria-modal="true" aria-labelledby="dj-consult-title" onClick={(e) => e.stopPropagation()}>
        <div className="dj-modal-head">
          <h2 id="dj-consult-title">{t("consult.title")}</h2>
          <button type="button" onClick={onClose} className="dj-icon-btn" aria-label={t("common.close")}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "done" ? (
          <div className="dj-modal-body dj-success" role="status">
            <span className="dj-success-mark"><Check className="h-6 w-6" /></span>
            <h3>{t(result?.local ? "contact.localTitle" : "consult.successTitle")}</h3>
            {result?.local ? <p className="dj-note">{t("contact.sentLocal")}</p> : <p>{t("consult.successLead", { code: trackingCode(result?.id) })}</p>}
            <button type="button" onClick={onClose} className="dj-btn dj-btn-primary w-full">{t("common.close")}</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="dj-modal-body dj-form">
            <p className="dj-muted text-sm">{t("consult.lead")}</p>
            <div className="dj-form-row">
              <label className="dj-field">
                <span>{t("consult.name")} *</span>
                <input ref={firstField} required autoComplete="name" value={form.name} onChange={set("name")} />
              </label>
              <label className="dj-field">
                <span>{t("consult.phone")} *</span>
                <input required type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={form.phone} onChange={set("phone")} />
              </label>
            </div>
            <div className="dj-form-row">
              <label className="dj-field">
                <span>{t("consult.type")}</span>
                <select value={form.type} onChange={set("type")}>
                  <option value="">{t("contact.select")}</option>
                  {types.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </label>
              <label className="dj-field">
                <span>{t("consult.city")}</span>
                <input value={form.city} onChange={set("city")} placeholder={t("contact.locationPh")} />
              </label>
            </div>
            <label className="dj-field">
              <span>{t("consult.desc")} *</span>
              <textarea required rows={3} value={form.desc} onChange={set("desc")} />
            </label>
            <label className="dj-check">
              <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>{t("consult.consent")}</span>
            </label>
            {status === "error" ? (
              <p className="dj-error" role="alert">
                {t("contact.error")}
                {studio.whatsappHref ? (
                  <>{" "}<a href={studio.whatsappHref} target="_blank" rel="noreferrer">{t("contact.whatsapp")}</a></>
                ) : null}
              </p>
            ) : null}
            <div className="dj-form-actions">
              <button type="submit" disabled={status === "submitting"} className="dj-btn dj-btn-primary">
                {status === "submitting" ? t("contact.sending") : t("consult.submit")}
              </button>
              <Link to="/contact" onClick={onClose} className="dj-link">{t("consult.fullForm")}</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
