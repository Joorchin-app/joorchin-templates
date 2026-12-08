/**
 * Danjeh Home — on-site curtain measurement request modal.
 * Saves a consult_request with the measurement kind; hosted errors are shown
 * to the visitor together with a WhatsApp alternative.
 */
import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { createEntity } from "@/api/joorchin";
import { createRequestSubmitter, KINDS, trackingCode } from "@/site/persistence";
import { useStudio } from "@/site/content";

const submit = createRequestSubmitter(createEntity);

export default function MeasureRequest({ open, onClose, model = "", size = "" }) {
  const { locale, t } = useLang();
  const studio = useStudio();
  const first = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", city: "", windows: "" });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    setStatus("idle");
    setResult(null);
    setForm((f) => ({ ...f, windows: size || f.windows }));
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => first.current?.focus(), 30);
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, onClose, size]);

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
          kind: KINDS.measure,
          subject: model,
          location: form.city,
          area: form.windows,
          services: ["طراحی و اجرای پرده‌های خاص"],
          message: [t("measure.title"), model, form.windows].filter(Boolean).join(" — "),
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

  return (
    <div className="dj-modal-backdrop" onClick={onClose}>
      <div className="dj-modal" role="dialog" aria-modal="true" aria-labelledby="dj-measure-title" onClick={(e) => e.stopPropagation()}>
        <div className="dj-modal-head">
          <h2 id="dj-measure-title">{t("measure.title")}</h2>
          <button type="button" onClick={onClose} className="dj-icon-btn" aria-label={t("common.close")}>
            <X className="h-5 w-5" />
          </button>
        </div>
        {status === "done" ? (
          <div className="dj-modal-body dj-success" role="status">
            <span className="dj-success-mark"><Check className="h-6 w-6" /></span>
            <h3>{t(result?.local ? "contact.localTitle" : "consult.successTitle")}</h3>
            {result?.local ? <p className="dj-note">{t("contact.sentLocal")}</p> : <p>{t("measure.success", { code: trackingCode(result?.id) })}</p>}
            <button type="button" onClick={onClose} className="dj-btn dj-btn-primary w-full">{t("common.close")}</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="dj-modal-body dj-form">
            <p className="dj-muted text-sm">{t("measure.lead")}</p>
            {model ? <p className="dj-chip-static">{t("measure.model")}: {model}</p> : null}
            <div className="dj-form-row">
              <label className="dj-field">
                <span>{t("consult.name")} *</span>
                <input ref={first} required autoComplete="name" value={form.name} onChange={set("name")} />
              </label>
              <label className="dj-field">
                <span>{t("consult.phone")} *</span>
                <input required type="tel" inputMode="tel" dir="ltr" autoComplete="tel" value={form.phone} onChange={set("phone")} />
              </label>
            </div>
            <label className="dj-field">
              <span>{t("consult.city")}</span>
              <input value={form.city} onChange={set("city")} placeholder={t("contact.locationPh")} />
            </label>
            <label className="dj-field">
              <span>{t("measure.windows")}</span>
              <input value={form.windows} onChange={set("windows")} />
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
            <button type="submit" disabled={status === "submitting"} className="dj-btn dj-btn-primary w-full">
              {status === "submitting" ? t("contact.sending") : t("measure.submit")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
