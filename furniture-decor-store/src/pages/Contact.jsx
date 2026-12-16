import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { submitContactMessage } from "@/api/plugins/forms";
import { useContactInfo } from "@/api/plugins/contact-info";
import ContactChannels from "@/components/store/ContactChannels";
import { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import { SeoHead } from "@/seo/SeoHead";
import { persianErrorMessage } from "@/lib/persian-error";
import { toLatinDigits } from "@/lib/persian-format";

export default function ContactPage() {
  const { byPlacement, loading: contactLoading, error: contactFetchError } = useContactInfo();
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [contactError, setContactError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "loading") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = toLatinDigits(String(formData.get("phone") || "").trim());
    const body = String(formData.get("message") || "").trim();
    if (!email && !phone) {
      setContactError("برای پاسخ‌گویی، ایمیل یا شماره‌ی تماس را وارد کنید.");
      return;
    }
    setContactError("");
    setStatus("loading");
    setMessage("");
    try {
      await submitContactMessage({ name, email, phone, message: body });
      setStatus("success");
      setMessage("پیام شما با موفقیت به فرم تماس فروشگاه ارسال شد.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(persianErrorMessage(error, "ارسال پیام انجام نشد. اتصال فرم فروشگاه را بررسی کنید و دوباره تلاش کنید."));
    }
  }

  return (
    <>
      <SeoHead title="تماس با فرم و خانه" description="ارسال پیام به فرم و خانه از طریق فرم تماس فروشگاه." />
      <main id="main" className="fh-main fh-page fh-contact-page">
        <div className="fh-container">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>تماس با ما</span></nav>
          <header className="fh-page-heading"><h1>گفت‌وگو را شروع کنیم.</h1><p>پیام خود را برای ما بفرستید. راه‌های تماس نمایش‌داده‌شده از اطلاعاتی می‌آیند که فروشگاه در جورچین ثبت کرده است.</p></header>
          <div className="fh-contact-layout">
            <section className="fh-contact-form-panel" aria-labelledby="fh-contact-form-title">
              <h2 id="fh-contact-form-title">برای ما بنویسید</h2>
              <form className="fh-form" onSubmit={handleSubmit}>
                <label htmlFor="fh-contact-name">نام</label>
                <input id="fh-contact-name" name="name" autoComplete="name" required maxLength={120} />
                <div className="fh-form__row">
                  <div><label htmlFor="fh-contact-email">ایمیل</label><input id="fh-contact-email" name="email" type="email" dir="ltr" autoComplete="email" /></div>
                  <div><label htmlFor="fh-contact-phone">شماره‌ی تماس</label><input id="fh-contact-phone" name="phone" type="tel" dir="ltr" autoComplete="tel" inputMode="tel" /></div>
                </div>
                <p className="fh-form__hint">یکی از دو راه تماس را وارد کنید.</p>
                <label htmlFor="fh-contact-message">پیام شما</label>
                <textarea id="fh-contact-message" name="message" required minLength={4} maxLength={4000} rows={6} />
                {contactError ? <p className="fh-form__error" role="alert">{contactError}</p> : null}
                {message ? <p className={`fh-form__result ${status === "error" ? "is-error" : ""}`} role={status === "error" ? "alert" : "status"} aria-live="polite">{status === "success" ? <Check aria-hidden="true" size={17} /> : null}{status === "loading" ? "در حال ارسال پیام…" : message}</p> : null}
                <button className="fh-button" type="submit" disabled={status === "loading"}>{status === "loading" ? "در حال ارسال…" : "ارسال پیام"}<ArrowLeft aria-hidden="true" size={17} /></button>
              </form>
            </section>
            <aside className="fh-contact-info" aria-labelledby="fh-contact-info-title">
              <h2 id="fh-contact-info-title">راه‌های ارتباطی فروشگاه</h2>
              {contactLoading ? <LoadingState compact label="در حال دریافت راه‌های ارتباطی فروشگاه…" /> : contactFetchError ? <ErrorState compact message="دریافت اطلاعات تماس فروشگاه انجام نشد. می‌توانید از فرم پیام استفاده کنید." /> : byPlacement.contact?.length ? <ContactChannels channels={byPlacement.contact} /> : <p className="fh-contact-info__empty">هنوز راه ارتباطی عمومی از سوی فروشگاه ثبت نشده است. می‌توانید از فرم پیام استفاده کنید.</p>}
              <div className="fh-contact-info__note"><span aria-hidden="true" /><p>برای پرسش درباره‌ی سفارش یا کالا، شناسه‌ی مربوط را در متن پیام بنویسید.</p></div>
              <Link className="fh-text-link" to="/information">اطلاعات خرید و قوانین <ArrowLeft aria-hidden="true" size={16} /></Link>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
