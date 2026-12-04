/**
 * Danjeh Home — contact page.
 * Studio contact details plus the full consultation request form; submits
 * through the persistence seam (consult_request model, public create).
 */
import { useState } from "react";
import { Instagram, MapPin, MessageCircle, Phone, Check } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { createEntity } from "@/api/joorchin";
import { createRequestSubmitter } from "@/site/persistence";
import { WHATSAPP_NUMBER, PHONE_DISPLAY, INSTAGRAM_URL, INSTAGRAM_HANDLE, STUDIO_ADDRESS, CONSULT_TYPES } from "@/site/data";
import { text } from "@/site/shared";
import config from "@/site/config.json";

const submit = createRequestSubmitter(createEntity);

export default function Contact() {
  const { locale, t } = useLang();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    kind: "",
    city: "",
    area: "",
    message: "",
  });
  const [files, setFiles] = useState([]);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      const recordId = await submit(
        {
          name: form.name,
          phone: form.phone,
          kind: form.kind || text(CONSULT_TYPES[0], locale),
          subject: "",
          location: form.city,
          area: form.area,
          message: form.message,
          consent,
        },
        locale,
      );
      setCode(String(recordId).slice(-6).toUpperCase() || "ok");
      setStatus("done");
    } catch (err) {
      setError(err?.message || "The request could not be saved.");
      setStatus("error");
    }
  };

  return (
    <>
      <section className="danjeh-section">
        <div className="container">
          <span className="danjeh-eyebrow-ink">{t("contact.eyebrow")}</span>
          <h1 className="mt-2">{t("contact.title")}</h1>
          <p className="danjeh-muted mt-3 max-w-2xl leading-relaxed">{t("contact.desc")}</p>
        </div>
      </section>

      <section className="danjeh-section pt-0">
        <div className="container grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="danjeh-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-stone-faint text-[var(--stone-deep)]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base">{t("contact.whatsapp")}</h3>
                  <p className="text-sm text-muted-foreground">{t("contact.whatsappSub")}</p>
                </div>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 block rounded-lg bg-primary px-4 py-2.5 text-center text-sm font-medium text-primary-foreground"
              >
                {t("contact.phoneField")} · {PHONE_DISPLAY}
              </a>
            </div>

            <div className="danjeh-card mt-4 p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-stone-faint text-[var(--stone-deep)]">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base">{t("contact.instagram")}</h3>
                  <p className="text-sm text-muted-foreground">{INSTAGRAM_HANDLE}</p>
                </div>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 block rounded-lg border border-border px-4 py-2.5 text-center text-sm font-medium hover:border-[var(--stone-soft)]"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </div>

            <div className="danjeh-card mt-4 p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-stone-faint text-[var(--stone-deep)]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base">{t("contact.address")}</h3>
                  <p className="text-sm text-muted-foreground">{t("contact.hours")}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed">{text(STUDIO_ADDRESS, locale)}</p>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" /> {config.studio.phone.en}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="danjeh-card p-6 sm:p-8">
              {status === "done" ? (
                <div className="py-8 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-7 w-7" />
                  </span>
                  <h2 className="mt-4 text-xl">{t("contact.sentTitle")}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t("contact.sentLead", { code })}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setStatus("idle");
                        setForm({ name: "", phone: "", kind: "", city: "", area: "", message: "" });
                        setConsent(false);
                        setFiles([]);
                      }}
                    >
                      {t("contact.newRequest")}
                    </button>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline"
                    >
                      {t("contact.followUp")}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="danjeh-form">
                  <h2 className="text-lg">{t("contact.formTitle")}</h2>
                  <p className="text-sm text-muted-foreground">{t("contact.formLead")}</p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="danjeh-field">
                      <span>{t("contact.fullName")}</span>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        className="danjeh-input"
                      />
                    </label>
                    <label className="danjeh-field">
                      <span>{t("contact.phoneField")}</span>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        className="danjeh-input"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="danjeh-field">
                      <span>{t("contact.projectType")}</span>
                      <select
                        value={form.kind}
                        onChange={set("kind")}
                        className="danjeh-select"
                      >
                        <option value="">—</option>
                        {CONSULT_TYPES.map((opt) => (
                          <option key={text(opt, locale)} value={text(opt, locale)}>
                            {text(opt, locale)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="danjeh-field">
                      <span>{t("contact.location")}</span>
                      <input
                        type="text"
                        value={form.city}
                        onChange={set("city")}
                        className="danjeh-input"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="danjeh-field">
                      <span>{t("contact.area")}</span>
                      <input
                        type="text"
                        value={form.area}
                        onChange={set("area")}
                        className="danjeh-input"
                      />
                    </label>
                  </div>

                  <label className="danjeh-field">
                    <span>{t("contact.desc")}</span>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={set("message")}
                      className="danjeh-textarea"
                    />
                  </label>

                  <label className="danjeh-field">
                    <span>{t("contact.files")}</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*,.pdf"
                      onChange={(e) =>
                        setFiles(Array.from(e.target.files || []).map((f) => f.name))
                      }
                      className="danjeh-input file:mr-3 file:rounded-md file:border-0 file:bg-stone-faint file:px-2.5 file:py-1 file:text-xs file:text-[var(--stone-deep)]"
                    />
                    <span className="mt-1.5 block text-xs text-muted-foreground">
                      {t("contact.filesNote")}
                    </span>
                    {files.length > 0 && (
                      <span className="mt-1 block text-xs text-[var(--stone)]">
                        {t("contact.filesSelected", { n: files.length })}
                      </span>
                    )}
                  </label>

                  <label className="danjeh-checkbox">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    {t("consult.consent")}
                  </label>

                  {error && (
                    <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity disabled:opacity-60"
                  >
                    {status === "submitting" ? "…" : t("contact.send")}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
