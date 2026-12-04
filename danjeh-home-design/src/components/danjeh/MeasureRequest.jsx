/**
 * Danjeh Home — on-site curtain measurement request modal.
 * Submits through the persistence seam (consult_request model with the
 * curtain-measurement kind), with the same public validation as the
 * consultation form.
 */
import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { createEntity } from "@/api/joorchin";
import { createRequestSubmitter } from "@/site/persistence";

const submit = createRequestSubmitter(createEntity);

export default function MeasureRequest({ open, onClose }) {
  const { locale, t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setStatus("idle");
      setCode("");
      setError("");
    }
  }, [open]);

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
        {
          name,
          phone,
          kind: "درخواست اندازه‌گیری پرده",
          subject: t("curtainsPage.measureTitle"),
          location: city,
          area,
          message: "",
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
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-background shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-label={t("curtainsPage.measureTitle")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold">{t("curtainsPage.measureTitle")}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label={t("consult.close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "done" ? (
          <div className="px-5 py-8 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
              <Check className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-base font-semibold">{t("consult.successTitle")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("curtainsPage.measureSuccess", { code })}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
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
                  className="danjeh-input"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t("consult.phone")}</span>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="danjeh-input"
                />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t("consult.city")}</span>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="danjeh-input"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">{t("consult.area")}</span>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="danjeh-input"
                />
              </label>
            </div>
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
              {status === "submitting" ? "…" : t("curtain.order")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
