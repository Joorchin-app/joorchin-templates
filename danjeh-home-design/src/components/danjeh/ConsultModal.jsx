/**
 * Danjeh Home consultation modal — a visitor-facing inquiry form for
 * architecture/interior/curtain consultations. Submits through the platform
 * entity API (savePublic over the consult_request model) when the template is
 * hosted in Joorchin; falls back to local storage otherwise so the flow is
 * always testable.
 */
import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { createEntity } from "@/api/joorchin";
import { createRequestSubmitter } from "@/site/persistence";
import { CONSULT_TYPES } from "@/site/data";
import { text } from "@/site/shared";

const submit = createRequestSubmitter(createEntity);

export default function ConsultModal({ open, onClose, defaultKind = "" }) {
  const { locale, t } = useLang();
  const [kind, setKind] = useState(defaultKind);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [desc, setDesc] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | done | error
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setKind(defaultKind);
      setStatus("idle");
      setCode("");
      setError("");
    }
  }, [open, defaultKind]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      const recordId = await submit(
        { name, phone, kind, city, area, message: desc, consent },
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
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[color:var(--color-bg)] shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-label={t("consult.title")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
          <h2 className="text-base font-semibold">{t("consult.title")}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-[var(--color-muted-foreground)] hover:bg-[var(--color-accent)] hover:text-[var(--color-foreground)]"
            aria-label={t("consult.close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "done" ? (
          <div className="px-5 py-8 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <Check className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold">{t("consult.successTitle")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
              {t("consult.successLead", { code })}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-[var(--color-primary-foreground)]"
            >
              {t("consult.close")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t("consult.name")}</span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t("consult.phone")}</span>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">{t("consult.type")}</span>
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
              >
                <option value="">—</option>
                {CONSULT_TYPES.map((opt) => (
                  <option key={text(opt, locale)} value={text(opt, locale)}>
                    {text(opt, locale)}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t("consult.city")}</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t("consult.area")}</span>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium">{t("consult.desc")}</span>
              <textarea
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full resize-y rounded-lg border border-[var(--color-border)] bg-[color:var(--color-card)] px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
              />
            </label>

            <label className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-muted-foreground)]">
              <input
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[var(--color-primary)]"
              />
              <span>{t("consult.consent")}</span>
            </label>

            {error && (
              <p className="rounded-lg bg-[color:var(--color-destructive)]/10 px-3 py-2 text-xs text-[color:var(--color-destructive)]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full rounded-lg bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-[var(--color-primary-foreground)] transition-opacity disabled:opacity-60"
            >
              {status === "submitting" ? "…" : t("consult.submit")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
