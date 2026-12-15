import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Send,
  Calendar,
} from "lucide-react";
import { useEntityList, useEntityMutation } from "@/api/hooks";
import { submitContactMessage, submitForm } from "@/api/plugins/forms";
import { toast } from "sonner";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import ContactChannels from "@/components/firm/ContactChannels";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { lang, pick } = useSite();
  const t = useCopy(lang);
  const [searchParams] = useSearchParams();

  const preselectedService = searchParams.get("service") || "";
  const preselectedAdvisor = searchParams.get("advisor") || "";
  const initialTab = searchParams.get("tab") === "general" ? "general" : "consultation";

  const [tab, setTab] = useState(initialTab);

  // Live service & team options from Joorchin
  const servicesQuery = useEntityList("service", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 30,
  });
  const teamQuery = useEntityList("team_member", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 30,
  });

  const services = servicesQuery.data ?? [];
  const advisors = teamQuery.data ?? [];

  const engagementMut = useEntityMutation("engagementrequest");

  // Consultation form state (null fields fall back to URL params or active language default)
  const [cForm, setCForm] = useState({
    clientName: "",
    email: "",
    phone: "",
    company: "",
    clientType: null,
    service: null,
    advisor: null,
    preferredDate: "",
    message: "",
    consent: false,
  });
  const [cErrors, setCErrors] = useState({});
  const [cStatus, setCStatus] = useState({ state: "idle", error: "" });

  const resolvedClientType =
    cForm.clientType && t.contactPage.fields.clientTypes.includes(cForm.clientType)
      ? cForm.clientType
      : t.contactPage.fields.clientTypes[0];
  const resolvedService = cForm.service ?? preselectedService;
  const resolvedAdvisor = cForm.advisor ?? preselectedAdvisor;

  // General message form state
  const [gForm, setGForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    consent: false,
  });
  const [gErrors, setGErrors] = useState({});
  const [gStatus, setGStatus] = useState({ state: "idle", error: "" });

  const handleConsultationSubmit = async (event) => {
    event.preventDefault();
    if (cStatus.state === "submitting") return;

    const errs = {};
    if (!cForm.clientName.trim()) errs.clientName = t.contactPage.validationName;
    if (!EMAIL_RE.test(cForm.email.trim())) errs.email = t.contactPage.validationEmail;
    if (!cForm.preferredDate.trim()) errs.preferredDate = t.contactPage.validationDate;
    if (!cForm.message.trim()) errs.message = t.contactPage.validationMessage;
    if (!cForm.consent) errs.consent = t.contactPage.validationConsent;

    setCErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setCStatus({ state: "submitting", error: "" });

    const matchedService = services.find((s) => s.slug === resolvedService);
    const serviceLabel = matchedService
      ? pick(matchedService, "title")
      : resolvedService || t.categories.all;

    const advisorNote = resolvedAdvisor ? ` [Preferred advisor: ${resolvedAdvisor}]` : "";
    const clientTypeNote = resolvedClientType ? ` [Type: ${resolvedClientType}]` : "";
    const composedMessage = `${cForm.message.trim()}${clientTypeNote}${advisorNote}`;

    let persisted = false;
    let lastError = null;

    // 1. Persist structured intake record in the Joorchin `engagementrequest` collection
    try {
      await engagementMut.mutateAsync({
        action: "create",
        data: {
          clientName: cForm.clientName.trim(),
          email: cForm.email.trim(),
          phone: cForm.phone.trim(),
          company: cForm.company.trim(),
          service: serviceLabel,
          preferredDate: cForm.preferredDate.trim(),
          message: composedMessage,
          status: "new",
        },
      });
      persisted = true;
    } catch (err) {
      lastError = err;
    }

    // 2. Deliver to the Joorchin Forms plugin consultation inbox
    try {
      await submitForm("consultation", {
        clientName: cForm.clientName.trim(),
        email: cForm.email.trim(),
        phone: cForm.phone.trim(),
        company: cForm.company.trim(),
        clientType: resolvedClientType,
        service: serviceLabel,
        advisor: resolvedAdvisor,
        preferredDate: cForm.preferredDate.trim(),
        message: cForm.message.trim(),
        language: lang,
      });
      persisted = true;
    } catch (err) {
      if (!persisted) lastError = err;
    }

    if (persisted) {
      setCStatus({ state: "success", error: "" });
      toast.success(t.contactPage.successConsultationTitle);
      setCForm({
        clientName: "",
        email: "",
        phone: "",
        company: "",
        clientType: null,
        service: "",
        advisor: "",
        preferredDate: "",
        message: "",
        consent: false,
      });
    } else {
      const msg =
        lastError instanceof Error && lastError.message
          ? lastError.message
          : t.states.errorHint;
      setCStatus({ state: "error", error: msg });
      toast.error(msg);
    }
  };

  const handleGeneralSubmit = async (event) => {
    event.preventDefault();
    if (gStatus.state === "submitting") return;

    const errs = {};
    if (!gForm.name.trim()) errs.name = t.contactPage.validationName;
    if (!EMAIL_RE.test(gForm.email.trim())) errs.email = t.contactPage.validationEmail;
    if (!gForm.message.trim()) errs.message = t.contactPage.validationMessage;
    if (!gForm.consent) errs.consent = t.contactPage.validationConsent;

    setGErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setGStatus({ state: "submitting", error: "" });

    try {
      await submitContactMessage({
        name: gForm.name.trim(),
        email: gForm.email.trim(),
        phone: gForm.phone.trim() || undefined,
        subject: gForm.subject.trim() || t.contactPage.tabGeneral,
        message: gForm.message.trim(),
      });

      setGStatus({ state: "success", error: "" });
      toast.success(t.contactPage.successGeneralTitle);
      setGForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        consent: false,
      });
    } catch (err) {
      const msg =
        err instanceof Error && err.message ? err.message : t.states.errorHint;
      setGStatus({ state: "error", error: msg });
      toast.error(msg);
    }
  };

  const inputClass = (hasErr) =>
    cn(
      "h-11 w-full rounded-lg border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring/25",
      hasErr
        ? "border-[color:var(--error-ink)] focus:border-[color:var(--error-ink)]"
        : "border-input focus:border-primary",
    );

  return (
    <main>
      <SeoHead
        title={t.contactPage.seoTitle}
        description={t.contactPage.seoDesc}
      />

      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {t.nav.contact}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {t.contactPage.headline}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {t.contactPage.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left 7-column Dual Form Desk */}
            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label={t.nav.contact}
                className="mb-8 inline-flex rounded-xl border border-border bg-card p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "consultation"}
                  onClick={() => setTab("consultation")}
                  className={cn(
                    "pressable inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                    tab === "consultation"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.contactPage.tabConsultation}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "general"}
                  onClick={() => setTab("general")}
                  className={cn(
                    "pressable inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                    tab === "general"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.contactPage.tabGeneral}</span>
                </button>
              </div>

              {tab === "consultation" ? (
                <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                  {cStatus.state === "success" && (
                    <div
                      role="status"
                      className="mb-6 flex items-start gap-3 rounded-lg p-4 text-sm"
                      style={{
                        backgroundColor: "var(--success-bg)",
                        color: "var(--success-ink)",
                      }}
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <div>
                        <p className="font-semibold">
                          {t.contactPage.successConsultationTitle}
                        </p>
                        <p className="mt-1 opacity-90">
                          {t.contactPage.successConsultationBody}
                        </p>
                      </div>
                    </div>
                  )}

                  {cStatus.state === "error" && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 rounded-lg p-4 text-sm"
                      style={{
                        backgroundColor: "var(--error-bg)",
                        color: "var(--error-ink)",
                      }}
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <p>{cStatus.error}</p>
                    </div>
                  )}

                  <form onSubmit={handleConsultationSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.name} *
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={cForm.clientName}
                          onChange={(e) => {
                            setCForm((p) => ({ ...p, clientName: e.target.value }));
                            if (cErrors.clientName) setCErrors((p) => ({ ...p, clientName: "" }));
                          }}
                          className={inputClass(Boolean(cErrors.clientName))}
                        />
                        {cErrors.clientName && (
                          <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                            {cErrors.clientName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.email} *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          dir="ltr"
                          required
                          autoComplete="email"
                          value={cForm.email}
                          onChange={(e) => {
                            setCForm((p) => ({ ...p, email: e.target.value }));
                            if (cErrors.email) setCErrors((p) => ({ ...p, email: "" }));
                          }}
                          className={inputClass(Boolean(cErrors.email))}
                        />
                        {cErrors.email && (
                          <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                            {cErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.phone}
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          dir="ltr"
                          autoComplete="tel"
                          value={cForm.phone}
                          onChange={(e) => setCForm((p) => ({ ...p, phone: e.target.value }))}
                          className={inputClass(false)}
                        />
                      </div>

                      <div>
                        <label htmlFor="c-company" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.company}
                        </label>
                        <input
                          id="c-company"
                          type="text"
                          autoComplete="organization"
                          value={cForm.company}
                          onChange={(e) => setCForm((p) => ({ ...p, company: e.target.value }))}
                          className={inputClass(false)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-type" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.clientType}
                        </label>
                        <select
                          id="c-type"
                          value={resolvedClientType}
                          onChange={(e) => setCForm((p) => ({ ...p, clientType: e.target.value }))}
                          className={inputClass(false)}
                        >
                          {t.contactPage.fields.clientTypes.map((ct) => (
                            <option key={ct} value={ct}>
                              {ct}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="c-service" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.service}
                        </label>
                        <select
                          id="c-service"
                          value={resolvedService}
                          onChange={(e) => setCForm((p) => ({ ...p, service: e.target.value }))}
                          className={inputClass(false)}
                        >
                          <option value="">{t.categories.all}</option>
                          {services.map((s) => (
                            <option key={s.id || s.slug} value={s.slug}>
                              {pick(s, "title")}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="c-date" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.preferredDate} *
                        </label>
                        <input
                          id="c-date"
                          type="date"
                          required
                          value={cForm.preferredDate}
                          onChange={(e) => {
                            setCForm((p) => ({ ...p, preferredDate: e.target.value }));
                            if (cErrors.preferredDate) {
                              setCErrors((p) => ({ ...p, preferredDate: "" }));
                            }
                          }}
                          className={inputClass(Boolean(cErrors.preferredDate))}
                        />
                        {cErrors.preferredDate && (
                          <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                            {cErrors.preferredDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="c-advisor" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.advisor}
                        </label>
                        <select
                          id="c-advisor"
                          value={resolvedAdvisor}
                          onChange={(e) => setCForm((p) => ({ ...p, advisor: e.target.value }))}
                          className={inputClass(false)}
                        >
                          <option value="">{t.specialties.all}</option>
                          {advisors.map((m) => (
                            <option key={m.id || m.slug} value={m.slug || pick(m, "name")}>
                              {pick(m, "name")}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t.contactPage.fields.message} *
                      </label>
                      <textarea
                        id="c-message"
                        rows={4}
                        required
                        value={cForm.message}
                        onChange={(e) => {
                          setCForm((p) => ({ ...p, message: e.target.value }));
                          if (cErrors.message) setCErrors((p) => ({ ...p, message: "" }));
                        }}
                        className={cn(inputClass(Boolean(cErrors.message)), "h-auto py-3")}
                      />
                      {cErrors.message && (
                        <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                          {cErrors.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted-foreground">
                        <input
                          type="checkbox"
                          checked={cForm.consent}
                          onChange={(e) => {
                            setCForm((p) => ({ ...p, consent: e.target.checked }));
                            if (cErrors.consent) setCErrors((p) => ({ ...p, consent: "" }));
                          }}
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-[color:var(--primary)]"
                        />
                        <span>{t.contactPage.fields.consent}</span>
                      </label>
                      {cErrors.consent && (
                        <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                          {cErrors.consent}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={cStatus.state === "submitting"}
                      className="pressable inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {cStatus.state === "submitting"
                        ? t.contactPage.submitting
                        : t.contactPage.submitConsultation}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                  {gStatus.state === "success" && (
                    <div
                      role="status"
                      className="mb-6 flex items-start gap-3 rounded-lg p-4 text-sm"
                      style={{
                        backgroundColor: "var(--success-bg)",
                        color: "var(--success-ink)",
                      }}
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <div>
                        <p className="font-semibold">{t.contactPage.successGeneralTitle}</p>
                        <p className="mt-1 opacity-90">{t.contactPage.successGeneralBody}</p>
                      </div>
                    </div>
                  )}

                  {gStatus.state === "error" && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 rounded-lg p-4 text-sm"
                      style={{
                        backgroundColor: "var(--error-bg)",
                        color: "var(--error-ink)",
                      }}
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <p>{gStatus.error}</p>
                    </div>
                  )}

                  <form onSubmit={handleGeneralSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="g-name" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.name} *
                        </label>
                        <input
                          id="g-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={gForm.name}
                          onChange={(e) => {
                            setGForm((p) => ({ ...p, name: e.target.value }));
                            if (gErrors.name) setGErrors((p) => ({ ...p, name: "" }));
                          }}
                          className={inputClass(Boolean(gErrors.name))}
                        />
                        {gErrors.name && (
                          <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                            {gErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="g-email" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.email} *
                        </label>
                        <input
                          id="g-email"
                          type="email"
                          dir="ltr"
                          required
                          autoComplete="email"
                          value={gForm.email}
                          onChange={(e) => {
                            setGForm((p) => ({ ...p, email: e.target.value }));
                            if (gErrors.email) setGErrors((p) => ({ ...p, email: "" }));
                          }}
                          className={inputClass(Boolean(gErrors.email))}
                        />
                        {gErrors.email && (
                          <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                            {gErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="g-phone" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.phone}
                        </label>
                        <input
                          id="g-phone"
                          type="tel"
                          dir="ltr"
                          autoComplete="tel"
                          value={gForm.phone}
                          onChange={(e) => setGForm((p) => ({ ...p, phone: e.target.value }))}
                          className={inputClass(false)}
                        />
                      </div>

                      <div>
                        <label htmlFor="g-subject" className="mb-1.5 block text-sm font-medium text-foreground">
                          {t.contactPage.fields.subject}
                        </label>
                        <input
                          id="g-subject"
                          type="text"
                          value={gForm.subject}
                          onChange={(e) => setGForm((p) => ({ ...p, subject: e.target.value }))}
                          className={inputClass(false)}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="g-message" className="mb-1.5 block text-sm font-medium text-foreground">
                        {t.contactPage.fields.message} *
                      </label>
                      <textarea
                        id="g-message"
                        rows={5}
                        required
                        value={gForm.message}
                        onChange={(e) => {
                          setGForm((p) => ({ ...p, message: e.target.value }));
                          if (gErrors.message) setGErrors((p) => ({ ...p, message: "" }));
                        }}
                        className={cn(inputClass(Boolean(gErrors.message)), "h-auto py-3")}
                      />
                      {gErrors.message && (
                        <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                          {gErrors.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted-foreground">
                        <input
                          type="checkbox"
                          checked={gForm.consent}
                          onChange={(e) => {
                            setGForm((p) => ({ ...p, consent: e.target.checked }));
                            if (gErrors.consent) setGErrors((p) => ({ ...p, consent: "" }));
                          }}
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-[color:var(--primary)]"
                        />
                        <span>{t.contactPage.fields.consent}</span>
                      </label>
                      {gErrors.consent && (
                        <p className="mt-1.5 text-xs" style={{ color: "var(--error-ink)" }}>
                          {gErrors.consent}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={gStatus.state === "submitting"}
                      className="pressable inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {gStatus.state === "submitting"
                        ? t.contactPage.submitting
                        : t.contactPage.submitGeneral}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Right 5-column Direct Channels & Confidentiality Guard */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-5 text-lg font-semibold text-foreground">
                  {t.contactPage.officeDetailsHeading}
                </h2>
                <ContactChannels placement="contact" showEmptyNote />
              </div>

              <div
                className="rounded-xl border border-border p-6 sm:p-7"
                style={{ backgroundColor: "var(--surface-tint)" }}
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <h2 className="text-sm font-semibold text-foreground">
                      {t.contactPage.confidentialityTitle}
                    </h2>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t.contactPage.confidentialityBody}
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
