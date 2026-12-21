import { useMemo, useState } from "react";
import { MessageSquare, Phone } from "lucide-react";
import { normalizeIranianMobile } from "@/api/auth";
import { useContactInfo } from "@/api/plugins/contact-info";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ErrorState } from "@/components/nursery/States";

/**
 * Inquiry form that never pretends to submit anywhere itself.
 * The shop's contact channels come strictly from the contact-info plugin
 * (`contact` placement); a valid request is handed to the visitor's SMS app
 * addressed to the configured channel. Phone is normalised with the shared
 * Iranian-mobile helper before anything is composed.
 */
export default function InquiryForm({
  heading,
  intro,
  subjectOptions,
  defaultSubject,
  submitLabel = "ارسال درخواست با پیامک",
}) {
  const { byPlacement, loading, error } = useContactInfo();
  const contactRows = byPlacement?.contact ?? [];
  const smsChannel = contactRows.find((row) => row.kind === "sms" || row.kind === "message");
  const phoneChannel = contactRows.find((row) => row.kind === "phone");

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [subject, setSubject] = useState(defaultSubject || subjectOptions?.[0] || "");
  const [details, setDetails] = useState("");
  const [touched, setTouched] = useState(false);

  const normalizedMobile = normalizeIranianMobile(mobile);
  const errors = {
    name: name.trim().length >= 2 ? "" : "نام خود را بنویسید تا بتوانیم خطاب‌تان کنیم.",
    mobile: normalizedMobile ? "" : "شماره موبایل معتبر وارد کنید؛ شماره با همان قالب همیشگی موبایل ایران پذیرفته می‌شود.",
    details: details.trim().length >= 10 ? "" : "کمی بیشتر بنویسید تا پاسخ دقیق‌تری بدهیم؛ دست‌کم چند جمله کوتاه لازم است.",
  };
  const isValid = !errors.name && !errors.mobile && !errors.details;

  const bodyText = useMemo(
    () =>
      [
        `موضوع: ${subject}`,
        `نام: ${name.trim()}`,
        `موبایل: ${normalizedMobile || mobile.trim()}`,
        "",
        details.trim(),
      ].join("\n"),
    [subject, name, normalizedMobile, mobile, details],
  );

  const smsHref = useMemo(() => {
    if (!smsChannel?.href || !isValid) return "";
    const separator = smsChannel.href.includes("?") ? "&" : "?";
    return `${smsChannel.href}${separator}body=${encodeURIComponent(bodyText)}`;
  }, [smsChannel, isValid, bodyText]);

  function handleSubmit(event) {
    event.preventDefault();
    setTouched(true);
  }

  const show = (key) => touched && errors[key];

  return (
    <div className="rounded-surface border border-border bg-card p-6 shadow-sm sm:p-8">
      <h2 className="font-heading text-2xl font-bold">{heading}</h2>
      <p className="pt-2 leading-8 text-muted-foreground">{intro}</p>

      {loading ? (
        <p role="status" aria-busy="true" className="pt-5 text-sm text-muted-foreground">
          در حال آماده‌سازی اطلاعات تماس فروشگاه…
        </p>
      ) : error ? (
        <div className="pt-5">
          <ErrorState
            error={error}
            onRetry={() => window.location.reload()}
          />
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid gap-5 pt-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="inquiry-name" className="text-sm font-bold">نام شما</label>
              <Input
                id="inquiry-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="مثلاً سارا محمدی"
                aria-invalid={show("name") ? true : undefined}
                aria-describedby={show("name") ? "inquiry-name-error" : undefined}
                autoComplete="name"
              />
              {show("name") ? <p id="inquiry-name-error" className="text-sm text-state-error-ink">{errors.name}</p> : null}
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="inquiry-mobile" className="text-sm font-bold">شماره موبایل</label>
              <Input
                id="inquiry-mobile"
                type="tel"
                inputMode="tel"
                dir="ltr"
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                placeholder="شماره موبایل خود را وارد کنید"
                aria-invalid={show("mobile") ? true : undefined}
                aria-describedby={show("mobile") ? "inquiry-mobile-error" : "inquiry-mobile-hint"}
                autoComplete="tel"
              />
              {show("mobile") ? (
                <p id="inquiry-mobile-error" className="text-sm text-state-error-ink">{errors.mobile}</p>
              ) : (
                <p id="inquiry-mobile-hint" className="text-xs leading-6 text-muted-foreground">
                  شماره فقط برای پاسخ‌گویی به همین درخواست استفاده می‌شود.
                </p>
              )}
            </div>
          </div>

          {subjectOptions?.length ? (
            <div className="grid gap-1.5">
              <label htmlFor="inquiry-subject" className="text-sm font-bold">موضوع درخواست</label>
              <select id="inquiry-subject" value={subject} onChange={(event) => setSubject(event.target.value)}>
                {subjectOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          ) : null}

          <div className="grid gap-1.5">
            <label htmlFor="inquiry-details" className="text-sm font-bold">شرح درخواست</label>
            <Textarea
              id="inquiry-details"
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              rows={5}
              placeholder="از نوع گیاه، تعداد، شهر تحویل یا مشکل گیاهتان بنویسید؛ هرچه دقیق‌تر، پاسخ بهتر."
              aria-invalid={show("details") ? true : undefined}
              aria-describedby={show("details") ? "inquiry-details-error" : undefined}
            />
            {show("details") ? <p id="inquiry-details-error" className="text-sm text-state-error-ink">{errors.details}</p> : null}
          </div>

          {touched && !isValid ? (
            <p role="alert" className="text-sm font-medium text-state-error-ink">
              چند مورد بالا کامل نیست؛ اصلاح‌شان کنید تا دکمه ارسال فعال شود.
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            {smsHref ? (
              <a
                href={smsHref}
                className="inline-flex h-control-lg items-center gap-2 rounded-pill bg-primary px-6 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MessageSquare className="size-5" aria-hidden />
                {submitLabel}
              </a>
            ) : (
              <Button type="submit" size="lg" disabled={loading}>
                بررسی و آماده‌سازی ارسال
              </Button>
            )}
            {phoneChannel?.href ? (
              <a
                href={phoneChannel.href}
                className="inline-flex h-control-lg items-center gap-2 rounded-pill border border-input bg-background px-6 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Phone className="size-5" aria-hidden />
                تماس مستقیم
              </a>
            ) : null}
          </div>
          <p className="text-sm leading-8 text-muted-foreground">
            درخواست فقط وقتی به دست فروشگاه می‌رسد که پیامک را از برنامه پیام‌رسان گوشی‌تان بفرستید؛ تا پیش از آن چیزی ثبت نشده است.
            {!smsChannel && !loading
              ? " در حال حاضر در اطلاعات تماس فروشگاه، کانال پیامک ثبت نشده است؛ می‌توانید از تماس مستقیم استفاده کنید یا منتظر ثبت کانال پیامک در پنل فروشگاه بمانید."
              : ""}
          </p>
        </form>
      )}
    </div>
  );
}
