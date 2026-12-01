import { useState } from "react";
import { createEntity } from "@/api/joorchin";
import { useLang } from "@/lib/haven-i18n";
import { fmtDate } from "@/lib/format";
import { publishToast } from "./HeartButton";
import Icon from "./Icon";

const configured = Boolean(import.meta.env.VITE_APP_ID);

function isoDate(d) {
  return d.toISOString().split("T")[0];
}

/** "Schedule a Viewing" form — writes to the viewing_request model when the
 *  app runs inside Joorchin; shows a demo confirmation in standalone preview. */
export default function ViewingForm({ prop }) {
  const { locale, t } = useLang();
  const today = new Date();
  const defDate = new Date(today.getTime() + 2 * 864e5);
  const [state, setState] = useState("form"); // form | done
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const date = String(fd.get("date") || "");
    if (!name || !email || !date) {
      setError(t("property.validate"));
      return;
    }
    setError("");
    const payload = {
      name,
      email,
      phone: String(fd.get("phone") || ""),
      property_id: prop.id,
      property_name: (locale === "fa" ? prop.fa.name : prop.en.name),
      preferred_date: date,
      preferred_time: String(fd.get("time") || ""),
      message: String(fd.get("message") || ""),
    };
    if (configured) {
      setPending(true);
      try {
        await createEntity("viewing_request", payload);
      } catch {
        setPending(false);
        setError(t("property.validate"));
        return;
      }
      setPending(false);
    }
    setState({ ...payload, saved: configured });
    publishToast(t("property.successT"));
  }

  if (state !== "form") {
    return (
      <div className="form-success">
        <span className="success-ring"><Icon name="check" /></span>
        <h4>{t("property.successT")}</h4>
        <p>
          {t("property.successP", {
            name: state.name.split(" ")[0],
            prop: state.property_name,
            date: fmtDate(state.preferred_date, locale),
            time: state.preferred_time,
          })}
        </p>
        {!state.saved ? <p className="form-fine" style={{ marginBottom: 14 }}>{t("property.demoNote")}</p> : null}
        <button className="btn btn-outline-dark btn-block" type="button" onClick={() => setState("form")}>
          {t("property.done")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="v-name">{t("property.fullName")}</label>
        <input id="v-name" name="name" required placeholder={t("consult.namePh")} />
      </div>
      <div className="field">
        <label htmlFor="v-email">{t("property.email")}</label>
        <input id="v-email" name="email" type="email" required placeholder={t("consult.emailPh")} />
      </div>
      <div className="field">
        <label htmlFor="v-phone">{t("property.phone")}</label>
        <input id="v-phone" name="phone" type="tel" placeholder={t("consult.phonePh")} />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="v-date">{t("property.date")}</label>
          <input id="v-date" name="date" type="date" required min={isoDate(today)} defaultValue={isoDate(defDate)} />
        </div>
        <div className="field">
          <label htmlFor="v-time">{t("property.time")}</label>
          <select id="v-time" name="time" defaultValue="1:00 PM">
            <option>9:00 AM</option>
            <option>11:00 AM</option>
            <option>1:00 PM</option>
            <option>3:00 PM</option>
            <option>5:00 PM</option>
            <option>{t("property.timeSunset")}</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="v-msg">{t("property.message")}</label>
        <textarea id="v-msg" name="message" rows="2" placeholder={t("property.messagePh")} />
      </div>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <button className="btn btn-gold btn-block" type="submit" disabled={pending}>
        {pending ? "…" : t("property.submit")}
      </button>
      <p className="form-fine">{configured ? t("property.savedNote") : t("property.fine")}</p>
    </form>
  );
}
