/**
 * Danjeh Home — contact & consultation.
 * Full consultation form (name, phone, project type, location, area, budget,
 * requested services, description, optional images / floor plans) saved into
 * the consult_request model, plus the studio's contact channels
 * (`contact-info` plugin) and a map when the channel carries a pin.
 *
 * Anonymous visitors cannot upload files to the app, so selected file names
 * are recorded with the request and the visitor is offered a WhatsApp link to
 * send the files themselves — no upload is ever faked.
 */
import { useState } from "react";
import { Check, Instagram, Mail, MapPin, MessageCircle, Navigation, Paperclip, Phone } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { createEntity } from "@/api/joorchin";
import { createRequestSubmitter, KINDS, trackingCode } from "@/site/persistence";
import { BUDGETS, PROJECT_TYPES } from "@/site/data";
import { img, mapDirectionsUrl, mapEmbedUrl, neshanUrl, numText, text, withMessage } from "@/site/shared";
import { useServices, useStudio } from "@/site/content";
import { usePageMeta } from "@/components/danjeh/kit";

const submit = createRequestSubmitter(createEntity);
const EMPTY = { name: "", phone: "", type: "", location: "", area: "", budget: "", message: "" };

export default function Contact() {
  const { locale, t } = useLang();
  usePageMeta(t("seo.contact"), t("seo.contactDesc"), img("studio"));
  const studio = useStudio();
  const { items: services } = useServices();
  const [form, setForm] = useState(EMPTY);
  const [picked, setPicked] = useState([]);
  const [files, setFiles] = useState([]);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const toggle = (value) => setPicked((list) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await submit(
        {
          name: form.name,
          phone: form.phone,
          kind: KINDS.consult,
          subject: form.type,
          location: form.location,
          area: form.area,
          budget: form.budget,
          services: picked,
          message: form.message,
          attachments: files,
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

  const reset = () => {
    setForm(EMPTY);
    setPicked([]);
    setFiles([]);
    setConsent(false);
    setResult(null);
    setStatus("idle");
  };

  const code = trackingCode(result?.id);
  const lat = studio.mapLat;
  const lng = studio.mapLng;
  const hasMap = Number.isFinite(lat) && Number.isFinite(lng);

  return (
    <>
      <section className="dj-page-head">
        <div className="dj-container">
          <span className="dj-eyebrow">{t("contact.eyebrow")}</span>
          <h1 className="dj-h1">{t("contact.title")}</h1>
          <p className="dj-lead">{t("contact.desc")}</p>
        </div>
      </section>

      <section className="dj-section dj-pt-0">
        <div className="dj-container dj-contact">
          <aside className="dj-channels">
            {studio.whatsappHref ? (
              <a className="dj-channel" href={studio.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle className="h-5 w-5" />
                <span><strong>{t("contact.whatsapp")}</strong><small>{t("contact.whatsappSub")}</small></span>
              </a>
            ) : null}
            {studio.phoneHref ? (
              <a className="dj-channel" href={studio.phoneHref}>
                <Phone className="h-5 w-5" />
                <span>
                  <strong>{t("contact.phone")}</strong>
                  <small dir="ltr" className="dj-ltr">{studio.phone}</small>
                </span>
              </a>
            ) : null}
            {studio.emailHref ? (
              <a className="dj-channel" href={studio.emailHref}>
                <Mail className="h-5 w-5" />
                <span><strong>{t("contact.email")}</strong><small dir="ltr" className="dj-ltr">{studio.email}</small></span>
              </a>
            ) : null}
            {studio.instagramUrl ? (
              <a className="dj-channel" href={studio.instagramUrl} target="_blank" rel="noreferrer">
                <Instagram className="h-5 w-5" />
                <span><strong>{t("contact.instagram")}</strong><small dir="ltr" className="dj-ltr">@{studio.instagramHandle}</small></span>
              </a>
            ) : null}
            {studio.address ? (
              <div className="dj-channel">
                <MapPin className="h-5 w-5" />
                <span>
                  <strong>{t("contact.address")}</strong>
                  <small>{text(studio.address, locale)}</small>
                  {studio.postalCode ? <small dir="ltr" className="dj-ltr">{studio.postalCode}</small> : null}
                  {studio.hours ? <small>{text(studio.hours, locale)}</small> : null}
                </span>
              </div>
            ) : null}
          </aside>

          <div className="dj-form-panel">
            {status === "done" ? (
              <div className="dj-success" role="status">
                <span className="dj-success-mark"><Check className="h-6 w-6" /></span>
                <h2 className="dj-h3">{t(result?.local ? "contact.localTitle" : "contact.sentTitle")}</h2>
                {result?.local ? <p className="dj-note">{t("contact.sentLocal")}</p> : <p>{t("contact.sentLead", { code })}</p>}
                <div className="dj-actions">
                  {files.length && studio.whatsappHref ? (
                    <a className="dj-btn dj-btn-primary" href={withMessage(studio.whatsappHref, t("contact.filesWa", { code }))} target="_blank" rel="noreferrer">
                      <Paperclip className="h-4 w-4" /> {t("contact.sendFiles")}
                    </a>
                  ) : null}
                  <button type="button" className="dj-btn dj-btn-outline" onClick={reset}>{t("contact.newRequest")}</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="dj-form" noValidate={false}>
                <h2 className="dj-h3">{t("contact.formTitle")}</h2>
                <p className="dj-muted text-sm">{t("contact.formLead")}</p>
                <div className="dj-form-row">
                  <label className="dj-field">
                    <span>{t("contact.fullName")} *</span>
                    <input required autoComplete="name" value={form.name} onChange={set("name")} />
                  </label>
                  <label className="dj-field">
                    <span>{t("contact.phoneField")} *</span>
                    <input required type="tel" inputMode="tel" dir="ltr" autoComplete="tel" value={form.phone} onChange={set("phone")} />
                  </label>
                </div>
                <div className="dj-form-row">
                  <label className="dj-field">
                    <span>{t("contact.projectType")}</span>
                    <select value={form.type} onChange={set("type")}>
                      <option value="">{t("contact.select")}</option>
                      {PROJECT_TYPES.map((x) => <option key={text(x, "en")} value={text(x, locale)}>{text(x, locale)}</option>)}
                    </select>
                  </label>
                  <label className="dj-field">
                    <span>{t("contact.location")}</span>
                    <input value={form.location} onChange={set("location")} placeholder={t("contact.locationPh")} />
                  </label>
                </div>
                <div className="dj-form-row">
                  <label className="dj-field">
                    <span>{t("contact.area")}</span>
                    <input inputMode="numeric" value={form.area} onChange={set("area")} />
                  </label>
                  <label className="dj-field">
                    <span>{t("contact.budget")}</span>
                    <select value={form.budget} onChange={set("budget")}>
                      <option value="">{t("contact.select")}</option>
                      {BUDGETS.map((x) => <option key={text(x, "en")} value={text(x, locale)}>{text(x, locale)}</option>)}
                    </select>
                  </label>
                </div>
                <fieldset className="dj-field dj-services-pick">
                  <legend>{t("contact.services")}</legend>
                  <div>
                    {services.map((s) => {
                      const value = text(s.title, "fa");
                      return (
                        <label key={s.id} className={`dj-pill ${picked.includes(value) ? "is-on" : ""}`}>
                          <input type="checkbox" className="sr-only" checked={picked.includes(value)} onChange={() => toggle(value)} />
                          {text(s.title, locale)}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                <label className="dj-field">
                  <span>{t("contact.description")} *</span>
                  <textarea required rows={5} value={form.message} onChange={set("message")} placeholder={t("contact.descriptionPh")} />
                </label>
                <label className="dj-field dj-file">
                  <span>{t("contact.files")}</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,application/pdf,.dwg"
                    onChange={(e) => setFiles(Array.from(e.target.files || []).map((f) => f.name).slice(0, 20))}
                  />
                  <small>{t("contact.filesNote")}</small>
                  {files.length ? <small className="dj-file-count">{t("contact.filesSelected", { n: numText(files.length, locale) })}</small> : null}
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
                <button type="submit" disabled={status === "submitting"} className="dj-btn dj-btn-primary dj-btn-block">
                  {status === "submitting" ? t("contact.sending") : t("contact.send")}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {hasMap ? (
        <section className="dj-section dj-section-cream" aria-labelledby="dj-map-title">
          <div className="dj-container">
            <h2 id="dj-map-title" className="dj-h3">{t("contact.map")}</h2>
            <div className="dj-map">
              <iframe
                title={t("contact.map")}
                src={mapEmbedUrl(lat, lng)}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="dj-map-foot">
              {studio.address ? <p className="dj-muted text-sm">{text(studio.address, locale)}</p> : null}
              <div className="dj-actions">
                <a className="dj-btn dj-btn-outline" href={neshanUrl(lat, lng)} target="_blank" rel="noreferrer"><Navigation className="h-4 w-4" /> {t("contact.neshan")}</a>
                <a className="dj-btn dj-btn-outline" href={mapDirectionsUrl(lat, lng)} target="_blank" rel="noreferrer"><Navigation className="h-4 w-4" /> {t("contact.directions")}</a>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
