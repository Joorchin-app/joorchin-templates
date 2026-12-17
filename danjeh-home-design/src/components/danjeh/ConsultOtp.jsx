import { useEffect, useState } from "react";
import { formatIranianMobile, toLatinDigits } from "@/api/auth";
import { useLang } from "@/lib/danjeh-i18n";
import { isJoorchinHosted } from "@/site/persistence";

export function VerificationNotice() {
  const { t } = useLang();
  return isJoorchinHosted() ? <p className="dj-muted text-sm">{t("verification.notice")}</p> : null;
}

export function ConsultOtp({ flow, modal = false }) {
  const { t } = useLang();
  const [code, setCode] = useState("");
  const [now, setNow] = useState(Date.now);
  const seconds = Math.max(0, Math.ceil((flow.retryAt - now) / 1000));
  const busy = flow.status === "submitting";

  useEffect(() => {
    if (!seconds) return;
    const timer = window.setTimeout(() => setNow(Date.now()), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds, now]);

  const verify = (event) => {
    event.preventDefault();
    if (code && !busy) void flow.verify(code);
  };

  return (
    <form onSubmit={verify} className={modal ? "dj-modal-body dj-form" : "dj-form"}>
      <p role="status">
        {t("verification.sent")} <bdi dir="ltr">{formatIranianMobile(flow.phone)}</bdi>
      </p>
      <label className="dj-field">
        <span>{t("verification.code")}</span>
        <input
          autoFocus required type="text" inputMode="numeric" autoComplete="one-time-code" dir="ltr"
          value={code} disabled={busy}
          onChange={(e) => setCode(toLatinDigits(e.target.value).replace(/\D/g, ""))}
        />
      </label>
      {flow.error && <p className="dj-error" role="alert">{t(flow.error)}</p>}
      <button type="submit" className="dj-btn dj-btn-primary w-full" disabled={busy || !code}>
        {t(busy ? "contact.sending" : "verification.confirm")}
      </button>
      <div className="dj-form-actions">
        <button type="button" className="dj-link" onClick={flow.reset} disabled={busy}>
          {t("verification.edit")}
        </button>
        <button type="button" className="dj-link" disabled={busy || seconds > 0}
          onClick={() => { setCode(""); setNow(Date.now()); void flow.resend(); }}>
          {seconds ? t("verification.wait", { seconds }) : t("verification.resend")}
        </button>
      </div>
    </form>
  );
}
