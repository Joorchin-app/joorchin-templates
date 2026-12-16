import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { subscribe } from "@/api/plugins/newsletter";
import { persianErrorMessage } from "@/lib/persian-error";

export default function NewsletterForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "loading") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    setMessage("");
    try {
      await subscribe({ email: String(data.get("email") || "").trim(), source: "footer" });
      setStatus("success");
      setMessage("درخواست عضویت ارسال شد؛ تأیید نهایی به تنظیمات خبرنامه فروشگاه وابسته است.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(persianErrorMessage(error, "ثبت درخواست انجام نشد. لطفاً کمی بعد دوباره تلاش کنید."));
    }
  }

  return (
    <form className="fh-newsletter" onSubmit={handleSubmit}>
      <label className="fh-newsletter__label" htmlFor="fh-newsletter-email">نامه‌های تازه از فرم و خانه</label>
      <p className="fh-newsletter__hint">برای دریافت خبرهای تازه، نشانی ایمیل خود را ثبت کنید.</p>
      <div className="fh-newsletter__control">
        <input id="fh-newsletter-email" name="email" type="email" dir="ltr" autoComplete="email" placeholder="نشانی ایمیل" required aria-label="نشانی ایمیل" disabled={status === "loading"} />
        <button type="submit" aria-label="ثبت درخواست عضویت" disabled={status === "loading"}>
          {status === "success" ? <Check aria-hidden="true" size={18} /> : <ArrowLeft aria-hidden="true" size={18} />}
        </button>
      </div>
      <p className={`fh-newsletter__status ${status === "error" ? "is-error" : ""}`} role={status === "error" ? "alert" : "status"} aria-live="polite">
        {status === "loading" ? "در حال ثبت درخواست…" : message}
      </p>
    </form>
  );
}
