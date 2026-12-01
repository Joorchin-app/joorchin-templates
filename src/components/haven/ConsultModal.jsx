import { createContext, useContext, useEffect, useState } from "react";
import { createEntity } from "@/api/joorchin";
import { useLang } from "@/lib/haven-i18n";
import Icon from "./Icon";
import { publishToast } from "./HeartButton";

const ConsultContext = createContext({ openConsult: () => {} });
export const useConsult = () => useContext(ConsultContext);

const configured = Boolean(import.meta.env.VITE_APP_ID);

export function ConsultProvider({ children }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const key = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  return (
    <ConsultContext.Provider value={{ openConsult: () => setOpen(true) }}>
      {children}
      {open ? <ConsultModal onClose={() => setOpen(false)} /> : null}
    </ConsultContext.Provider>
  );
}

export function ConsultModal({ onClose }) {
  const { t } = useLang();
  const [state, setState] = useState("form"); // form | done
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    if (!name || !email) {
      setError(t("property.validate"));
      return;
    }
    setError("");
    if (configured) {
      setPending(true);
      try {
        await createEntity("inquiry", { name, message: String(fd.get("message") || email) });
      } catch {
        setPending(false);
        setError(String(t("property.copyHint")));
        return;
      }
      setPending(false);
    }
    setState("done");
    publishToast(t("toast.consultSent"));
  }

  return (
    <div className="modal-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={t("consult.title")}>
        <button className="modal-close" aria-label={t("property.close")} onClick={onClose}><Icon name="close" /></button>
        <div className="modal-head">
          <span className="eyebrow">{t("consult.eyebrow")}</span>
          <h3 className="modal-title">{t("consult.title")}</h3>
          <p className="modal-sub">{t("consult.sub")}</p>
        </div>
        {state === "form" ? (
          <form className="consult-form" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="c-name">{t("consult.name")}</label>
              <input id="c-name" name="name" required placeholder={t("consult.namePh")} />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="c-email">{t("consult.email")}</label>
                <input id="c-email" name="email" type="email" required placeholder={t("consult.emailPh")} />
              </div>
              <div className="field">
                <label htmlFor="c-phone">{t("consult.phone")}</label>
                <input id="c-phone" name="phone" type="tel" placeholder={t("consult.phonePh")} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="c-msg">{t("consult.msg")}</label>
              <textarea id="c-msg" name="message" rows="3" placeholder={t("consult.msgPh")} />
            </div>
            {error ? <p className="form-error" role="alert">{error}</p> : null}
            <button className="btn btn-gold btn-block" type="submit" disabled={pending}>
              {pending ? "…" : t("consult.submit")}
            </button>
            <p className="form-fine">{t("consult.fine")}</p>
          </form>
        ) : (
          <div className="form-success">
            <span className="success-ring"><Icon name="check" /></span>
            <h4>{t("consult.successT")}</h4>
            <p>{t("consult.successP")}</p>
            <button className="btn btn-outline-dark btn-block" type="button" onClick={onClose}>{t("consult.close")}</button>
          </div>
        )}
      </div>
    </div>
  );
}
