import { useEffect, useRef, useState } from "react";
import { createEntity } from "@/api/joorchin";
import { toFaDigits } from "./artUtils";

const PROJECT_TYPES = [
  "عکاسی معماری",
  "پرتره ادیتوریال",
  "کمپین مد و لوکس",
  "طبیعت بی‌جان و محصول",
  "چاپ نسخه محدود",
  "استعلام خرید نسخه محدود",
  "همکاری و پروژه ویژه",
];

const INITIAL = {
  name: "",
  phone: "",
  type: PROJECT_TYPES[0],
  date: "",
  message: "",
};

function createConfirmationCode() {
  return `MG-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function BookingSection() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [confirmation, setConfirmation] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  const formRef = useRef(null);

  // Pre-fill from Prints / Services CTAs.
  useEffect(() => {
    function onPrefill(event) {
      const detail = event.detail || {};
      setValues((current) => ({
        ...current,
        type: PROJECT_TYPES.includes(detail.type) ? detail.type : "استعلام خرید نسخه محدود",
        message: detail.message || current.message,
      }));
      setStatus("idle");
      setErrorMessage("");
    }
    window.addEventListener("monograph:prefill-booking", onPrefill);
    return () => window.removeEventListener("monograph:prefill-booking", onPrefill);
  }, []);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!values.name.trim() || values.name.trim().length < 2) next.name = "نام و نام خانوادگی را وارد کنید.";
    const phone = values.phone.replace(/[\s()-]/g, "");
    if (!phone || !/^[+\d۰-۹]{8,15}$/.test(phone)) next.phone = "شماره تماس معتبر وارد کنید.";
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = "لطفاً توضیح کوتاهی درباره پروژه بنویسید (حداقل ۱۰ نویسه).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function submit(event) {
    event.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    const code = createConfirmationCode();
    const composedMessage = [
      `کد پیگیری: ${code}`,
      `نوع پروژه: ${values.type}`,
      `شماره تماس: ${values.phone.trim()}`,
      values.date ? `تاریخ پیشنهادی: ${values.date}` : null,
      "---",
      values.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    setStatus("submitting");
    setErrorMessage("");

    try {
      if (!configured) {
        // Standalone preview: keep the interaction honest and preserve a local draft.
        const drafts = JSON.parse(window.localStorage.getItem("monograph_atelier_inquiries_v1") || "[]");
        drafts.unshift({
          code,
          name: values.name.trim(),
          phone: values.phone.trim(),
          type: values.type,
          date: values.date,
          message: values.message.trim(),
          createdAt: new Date().toISOString(),
        });
        window.localStorage.setItem("monograph_atelier_inquiries_v1", JSON.stringify(drafts.slice(0, 50)));
      } else {
        await createEntity("inquiry", {
          name: values.name.trim().slice(0, 120),
          message: composedMessage.slice(0, 2000),
        });
      }
      setConfirmation(code);
      setStatus("success");
      setValues(INITIAL);
      formRef.current?.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "ثبت درخواست ناموفق بود. لطفاً دوباره تلاش کنید.");
    }
  }

  return (
    <section id="booking" className="atelier-section booking-section">
      <div className="atelier-container">
        <div className="booking-grid">
          <div className="booking-intro">
            <span className="section-kicker">08 — COMMISSION A PROJECT</span>
            <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
              بیایید یک <strong>قاب ماندگار</strong> بسازیم
            </h2>
            <p>
              برای رزرو جلسه عکاسی، استعلام چاپ یا همکاری، فرم را تکمیل کنید.
              پاسخ آتلیه حداکثر ظرف ۲۴ ساعت کاری از طریق شماره تماس شما ارسال می‌شود.
            </p>
            <div className="booking-meta">
              <span>STUDIO — TEHRAN, IRAN · BY APPOINTMENT</span>
              <span>TEL — +98 21 2244 7788</span>
              <span>EMAIL — STUDIO@MONOGRAPH.ATELIER</span>
              <span>HOURS — SAT–WED · 10:00–18:00</span>
            </div>
          </div>

          <div>
            <form ref={formRef} className="booking-form" onSubmit={submit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="field-name">NAME — نام و نام خانوادگی</label>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder="مثلاً سارا محمدی"
                    value={values.name}
                    aria-invalid={Boolean(errors.name)}
                    onChange={(event) => update("name", event.target.value)}
                  />
                  {errors.name ? <span className="field-error">{errors.name}</span> : null}
                </div>
                <div className="form-field">
                  <label htmlFor="field-phone">PHONE — شماره تماس</label>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={20}
                    autoComplete="tel"
                    inputMode="tel"
                    dir="ltr"
                    placeholder="0912 000 0000"
                    value={values.phone}
                    aria-invalid={Boolean(errors.phone)}
                    onChange={(event) => update("phone", event.target.value)}
                  />
                  {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="field-type">PROJECT TYPE — نوع پروژه</label>
                  <select
                    id="field-type"
                    name="type"
                    value={values.type}
                    onChange={(event) => update("type", event.target.value)}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="field-date">PREFERRED DATE — تاریخ پیشنهادی</label>
                  <input
                    id="field-date"
                    name="date"
                    type="text"
                    dir="ltr"
                    placeholder="1405/03/15"
                    value={values.date}
                    onChange={(event) => update("date", event.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="field-message">PROJECT NOTES — شرح پروژه</label>
                <textarea
                  id="field-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={2000}
                  placeholder="درباره فضا، تعداد فریم‌ها، حس‌وهال موردنظر و هر جزئیات دیگری بنویسید..."
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  onChange={(event) => update("message", event.target.value)}
                />
                {errors.message ? <span className="field-error">{errors.message}</span> : null}
              </div>

              <div className="booking-submit-row">
                <button type="submit" className="btn-solid" disabled={status === "submitting"}>
                  {status === "submitting" ? "در حال ثبت..." : "ثبت درخواست"}
                  <span aria-hidden="true">←</span>
                </button>
                <span className="submit-note">
                  {configured ? "SECURE · JOORCHIN ENTITY API" : "LOCAL PREVIEW · DRAFT SAVED IN BROWSER"}
                </span>
              </div>

              {status === "success" ? (
                <div id="booking-confirm-msg" className="booking-confirm" role="status">
                  <span className="confirm-code">{confirmation || "MG-1405"}</span>
                  <span className="confirm-text">
                    درخواست شما ثبت شد. کد پیگیری <strong>{toFaDigits((confirmation || "MG-1405").replace("MG-", ""))}</strong> را
                    نگه دارید؛ آتلیه حداکثر ظرف ۲۴ ساعت کاری با شما تماس می‌گیرد.
                  </span>
                </div>
              ) : null}

              {status === "error" ? (
                <div className="booking-error" role="alert">
                  {errorMessage}
                </div>
              ) : null}

              {!configured && status !== "success" ? (
                <p className="submit-note" style={{ direction: "rtl", textAlign: "start", lineHeight: 2 }}>
                  حالت پیش‌نمایش مستقل: درخواست در مرورگر شما ذخیره می‌شود. پس از انتشار در جورچین،
                  درخواست‌ها مستقیماً به مدل «درخواست‌ها» متصل می‌شوند.
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
