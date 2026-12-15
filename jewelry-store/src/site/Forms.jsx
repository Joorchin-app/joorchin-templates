import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { submitContactMessage } from "@/api/plugins/forms";
import { subscribe } from "@/api/plugins/newsletter";
import Chrome, { Breadcrumb, online, outward } from "./Chrome";

function useSubmission(send, success) {
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event) {
    event.preventDefault();
    if (!online || lock.current) return;
    const form = event.currentTarget;
    lock.current = true;
    setPending(true);
    setMessage("");
    try {
      const result = await send(Object.fromEntries(new FormData(form)));
      if (
        !result ||
        result.ok === false ||
        result.success === false ||
        result.error
      )
        throw new Error("Submission not accepted");
      form.reset();
      setMessage(success);
    } catch {
      setMessage("ارسال ممکن نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  return { submit, pending, message };
}
export function Newsletter() {
  const { submit, pending, message } = useSubmission(
    (data) =>
      subscribe({ email: String(data.email).trim(), source: "ara-home" }),
    "درخواست عضویت دریافت شد. در صورت نیاز، ایمیل تأیید را بررسی کنید.",
  );
  return (
    <section className="ara-newsletter">
      <div className="ara-shell ara-newsletter-grid">
        <div>
          <p className="ara-kicker" lang="en">
            LETTERS FROM ĀRĀ
          </p>
          <h2>نامه‌هایی از آرا</h2>
          <p>از تازه‌ها و روایت‌های آرا باخبر شوید.</p>
        </div>
        <form onSubmit={submit}>
          <label htmlFor="newsletter-email">نشانی ایمیل</label>
          <div className="ara-inline">
            <input
              id="newsletter-email"
              dir="ltr"
              type="email"
              name="email"
              placeholder="Email address"
              autoComplete="email"
              required
              maxLength={254}
              disabled={!online}
            />
            <button className="ara-button" disabled={!online || pending}>
              {pending ? "در حال ارسال…" : "عضویت"} {outward}
            </button>
          </div>
          <small>
            {!online ? (
              "عضویت پس از اتصال فروشگاه فعال می‌شود."
            ) : (
              <>
                با عضویت، <Link to="/guide/privacy">راهنمای حریم خصوصی</Link> را
                می‌پذیرید.
              </>
            )}
          </small>
          <p role="status">{message}</p>
        </form>
      </div>
    </section>
  );
}
export default function Contact() {
  const { submit, pending, message } = useSubmission(
    (data) =>
      submitContactMessage({
        name: String(data.name).trim(),
        phone: String(data.phone).trim(),
        message: String(data.message).trim(),
      }),
    "پیام شما دریافت شد.",
  );
  return (
    <Chrome title="ارتباط با آرا">
      <div className="ara-shell ara-section">
        <Breadcrumb title="ارتباط با ما" />
        <div className="ara-contact-grid">
          <div className="ara-page-intro">
            <p className="ara-kicker" lang="en">
              CLIENT CARE
            </p>
            <h1>گفت‌وگو با آرا</h1>
            <p>
              برای پرسش دربارهٔ انتخاب زیور، مشخصات یا سفارش، برای ما پیام
              بگذارید. اطلاعات کارت بانکی یا رمز عبور را وارد نکنید.
            </p>
            <Link className="ara-text-link" to="/guide/faq">
              پرسش‌های متداول {outward}
            </Link>
          </div>
          <form className="ara-form" onSubmit={submit}>
            <fieldset disabled={!online || pending}>
              <legend>پیام شما</legend>
              <label>
                نام و نام خانوادگی
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                />
              </label>
              <label>
                شماره تماس
                <input
                  name="phone"
                  autoComplete="tel"
                  type="tel"
                  dir="ltr"
                  required
                  minLength={7}
                  maxLength={25}
                />
              </label>
              <label>
                متن پیام
                <textarea
                  name="message"
                  required
                  rows={6}
                  minLength={5}
                  maxLength={2000}
                />
              </label>
              <button className="ara-button">
                {pending ? "در حال ارسال…" : "ارسال پیام"} {outward}
              </button>
            </fieldset>
            <p role="status">
              {online ? message : "فرم پس از اتصال فروشگاه فعال می‌شود."}
            </p>
          </form>
        </div>
      </div>
    </Chrome>
  );
}
