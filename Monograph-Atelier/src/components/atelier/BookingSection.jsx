import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { createEntity, track } from "@/api/joorchin";
import { isJoorchinConfigured, normalizeJoorchinError } from "@/lib/joorchin-sdk";
import { PROJECT_TYPES } from "@/data/artworks";
import AtelierDropdown from "./AtelierDropdown";
import { toFaDigits } from "./artUtils";
import { ATELIER_EASE, ATELIER_VIEWPORT, sectionHeaderReveal } from "./atelierMotion";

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

export default function BookingSection({ standalone = false }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [confirmation, setConfirmation] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const configured = isJoorchinConfigured();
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
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "نام و نام خانوادگی را وارد کنید.";
    }
    const phone = values.phone.replace(/[\s()-]/g, "");
    if (!phone || !/^[+\d۰-۹]{8,15}$/.test(phone)) {
      next.phone = "شماره تماس معتبر وارد کنید.";
    }
    if (!String(values.type || "").trim()) {
      next.type = "نوع پروژه را انتخاب کنید.";
    }
    if (!values.message.trim() || values.message.trim().length < 3) {
      next.message = "لطفاً یادداشت یا شرح پروژه را بنویسید.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstField = next.name
        ? "field-name"
        : next.phone
          ? "field-phone"
          : next.type
            ? "field-type"
            : "field-message";
      document.getElementById(firstField)?.focus?.();
      return false;
    }
    return true;
  }

  async function submit(event) {
    event.preventDefault();
    if (status === "submitting") return;
    if (!validate()) {
      setStatus("idle");
      return;
    }

    const code = createConfirmationCode();
    const cleanNote = values.message.trim();

    setStatus("submitting");
    setErrorMessage("");

    try {
      if (!configured) {
        // Standalone preview: keep the interaction honest and preserve a local draft.
        const drafts = JSON.parse(window.localStorage.getItem("monograph_atelier_inquiries_v1") || "[]");
        drafts.unshift({
          _id: `local-${Date.now()}`,
          code,
          trackingCode: code,
          name: values.name.trim(),
          phone: values.phone.trim(),
          projectType: values.type,
          preferredDate: values.date.trim(),
          message: cleanNote,
          createdAt: new Date().toISOString(),
        });
        window.localStorage.setItem("monograph_atelier_inquiries_v1", JSON.stringify(drafts.slice(0, 50)));
      } else {
        await createEntity("inquiry", {
          name: values.name.trim().slice(0, 120),
          phone: values.phone.trim().slice(0, 24),
          projectType: String(values.type).trim().slice(0, 120),
          ...(values.date.trim() ? { preferredDate: values.date.trim().slice(0, 80) } : {}),
          trackingCode: code,
          message: cleanNote.slice(0, 2000),
        });
        try {
          track("inquiry_submitted", { projectType: values.type });
        } catch {
          /* analytics must never block booking confirmation */
        }
      }
      setConfirmation(code);
      setStatus("success");
      setValues(INITIAL);
      formRef.current?.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(normalizeJoorchinError(error, "ثبت درخواست ناموفق بود. لطفاً دوباره تلاش کنید."));
    }
  }

  return (
    <section
      id="booking"
      className="atelier-section booking-section"
      style={standalone ? { paddingTop: "3rem" } : undefined}
    >
      <div className="atelier-container">
        <div className="booking-grid">
          <Motion.div
            className="booking-intro"
            variants={sectionHeaderReveal}
            initial="hidden"
            whileInView="visible"
            viewport={ATELIER_VIEWPORT}
          >
            {!standalone && (
              <>
                <span className="section-kicker">08 — COMMISSION A PROJECT</span>
                <h2 className="section-title" style={{ marginTop: "0.9rem" }}>
                  بیایید یک <strong>قاب ماندگار</strong> بسازیم
                </h2>
                <p>
                  برای رزرو جلسه عکاسی، استعلام چاپ یا همکاری، فرم را تکمیل کنید.
                  پاسخ آتلیه حداکثر ظرف ۲۴ ساعت کاری از طریق شماره تماس شما ارسال می‌شود.
                </p>
                <div style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
                  <Link
                    to="/booking-section"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      color: "var(--accent)",
                      textDecoration: "none",
                      borderBottom: "1px solid var(--hairline)",
                      paddingBottom: "0.25rem",
                    }}
                  >
                    OPEN DEDICATED BOOKING PAGE ←
                  </Link>
                </div>
              </>
            )}
            <div className="booking-meta">
              <span>STUDIO — TEHRAN, IRAN · BY APPOINTMENT</span>
              <span>TEL — +98 21 2244 7788</span>
              <span>EMAIL — STUDIO@MONOGRAPH.ATELIER</span>
              <span>HOURS — SAT–WED · 10:00–18:00</span>
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ATELIER_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.08, ease: ATELIER_EASE }}
          >
            <form ref={formRef} className="booking-form" onSubmit={submit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="field-name">NAME — نام و نام خانوادگی *</label>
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
                  <label htmlFor="field-phone">PHONE — شماره تماس *</label>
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
                  <label htmlFor="field-type">PROJECT TYPE — نوع پروژه *</label>
                  <AtelierDropdown
                    id="field-type"
                    name="type"
                    value={values.type}
                    options={PROJECT_TYPES}
                    invalid={Boolean(errors.type)}
                    onChange={(nextValue) => update("type", nextValue)}
                  />
                  {errors.type ? <span className="field-error">{errors.type}</span> : null}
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
                <label htmlFor="field-message">PROJECT NOTES — شرح پروژه *</label>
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
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
