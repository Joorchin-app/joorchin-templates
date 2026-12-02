import { useState } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { createEntity } from "@/api/joorchin";
import SalonLayout from "@/sections/salon/Layout.jsx";
import { useSalonI18n } from "@/sections/salon/i18n.jsx";
import { PageHero } from "@/sections/salon/blocks.jsx";

function ContactContent() {
  const { t } = useSalonI18n();
  const [state, setState] = useState("idle");
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const v = new FormData(form);
    setState("pending");
    const name = String(v.get("name") || "");
    const email = String(v.get("email") || "");
    try {
      if (configured) {
        await createEntity("inquiry", {
          name: email ? `${name} <${email}>`.slice(0, 120) : name,
          message: String(v.get("message") || ""),
        });
      }
      setState("success");
      form.reset();
    } catch {
      setState("error");
    }
  }

  const cards = [
    { Icon: MapPin, title: t("contact.address") },
    { Icon: Phone, title: t("contact.phone"), ltr: true },
    { Icon: Mail, title: t("contact.email"), ltr: true },
    { Icon: Clock, title: `${t("contact.hours.mon")} · ${t("contact.hours.sun")}` },
  ];

  return (
    <>
      <PageHero eyebrow={t("nav.contact")} title={t("contact.title")} subtitle={t("contact.subtitle")} imageKey="gallery-2" />
      <section className="section-padding">
        <div className="container-max grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            {cards.map(({ Icon, title, ltr }) => (
              <div key={title} className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-gold-100 text-brand-700">
                  <Icon size={20} />
                </span>
                <span className="font-medium text-brand-950" dir={ltr ? "ltr" : undefined}>{title}</span>
              </div>
            ))}
            <div className="relative h-64 overflow-hidden rounded-[var(--radius-xl)] border border-brand-100 bg-brand-50">
              <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <rect width="400" height="200" fill="#fdf4f5" />
                <path d="M0 140 C 80 120, 160 160, 240 130 S 360 110, 400 120" stroke="#f4ccd3" strokeWidth="14" fill="none" />
                <path d="M120 0 L 150 200" stroke="#fae6e9" strokeWidth="10" />
                <path d="M290 0 L 260 200" stroke="#fae6e9" strokeWidth="10" />
                <path d="M0 60 L 400 80" stroke="#fae6e9" strokeWidth="8" />
                <circle cx="205" cy="92" r="26" fill="#c65e74" opacity=".18" />
                <path d="M205 70c-9 0-16 7-16 16 0 12 16 28 16 28s16-16 16-28c0-9-7-16-16-16Zm0 22a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z" fill="#a8475d" />
              </svg>
              <span className="absolute bottom-4 start-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm">
                {t("contact.address")}
              </span>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-[var(--radius-2xl)] border border-brand-100 bg-white p-6 shadow-md sm:p-10">
            <h2 className="text-2xl font-semibold text-brand-950">{t("contact.title")}</h2>
            <div className="salon-divider mt-4" />
            <div className="mt-8 grid gap-5">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-brand-900">{t("contact.formName")}</span>
                <input name="name" required maxLength={80} className="salon-input" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-brand-900">{t("contact.formEmail")}</span>
                <input name="email" type="email" dir="ltr" maxLength={80} className="salon-input" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-brand-900">{t("contact.formMessage")}</span>
                <textarea name="message" required rows={5} maxLength={2000} className="salon-input" />
              </label>
              <button
                type="submit"
                disabled={state === "pending"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 font-semibold text-on-brand shadow-md transition hover:bg-brand-700 disabled:opacity-60"
              >
                <Send size={17} />
                {state === "pending" ? t("contact.sending") : t("contact.send")}
              </button>
              {state === "success" && <p className="text-sm font-medium text-state-success-ink" role="status">{t("contact.success")}</p>}
              {state === "error" && <p className="text-sm text-state-error-ink" role="alert">{t("contact.error")}</p>}
              {!configured && <p className="text-center text-xs text-muted">{t("booking.demoNote")}</p>}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export default function Contact() {
  return (
    <SalonLayout>
      <ContactContent />
    </SalonLayout>
  );
}
