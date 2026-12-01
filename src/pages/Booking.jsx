import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarCheck, CheckCircle2, Clock, Phone } from "lucide-react";
import { createEntity } from "@/api/joorchin";
import { image } from "@/lib/images";
import SalonLayout from "@/sections/salon/Layout.jsx";
import { useSalonI18n } from "@/sections/salon/i18n.jsx";
import { PageHero, useServices } from "@/sections/salon/blocks.jsx";

const TIMES = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-brand-900">{label}</span>
      {children}
    </label>
  );
}

function BookingContent() {
  const { t } = useSalonI18n();
  const services = useServices();
  const [params] = useSearchParams();
  const initial = services.some((s) => s.id === params.get("service")) ? params.get("service") : services[0]?.id;
  const [serviceId, setServiceId] = useState(initial);
  const [time, setTime] = useState("");
  const [state, setState] = useState("idle");
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  const selected = services.find((s) => s.id === serviceId) || services[0];
  const today = new Date().toISOString().slice(0, 10);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const v = new FormData(form);
    setState("pending");
    const payload = {
      service: selected ? `${selected.name} (${serviceId})` : String(serviceId),
      name: String(v.get("name") || ""),
      phone: String(v.get("phone") || ""),
      date: String(v.get("date") || ""),
      time,
      notes: String(v.get("notes") || ""),
    };
    try {
      if (configured) await createEntity("appointment", payload);
      setState("success");
      form.reset();
      setTime("");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <PageHero eyebrow={t("hero.badge")} title={t("booking.title")} subtitle={t("booking.subtitle")} imageKey="srv-massage" />
      <section className="section-padding">
        <div className="container-max grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={submit} className="rounded-[var(--radius-2xl)] border border-brand-100 bg-white p-6 shadow-md sm:p-10">
            {state === "success" ? (
              <div className="py-16 text-center" role="status">
                <CheckCircle2 size={56} className="mx-auto text-brand-600" />
                <p className="mt-6 text-lg font-semibold text-brand-950">{t("booking.success")}</p>
                <button
                  type="button"
                  onClick={() => setState("idle")}
                  className="mt-8 rounded-full border border-brand-300 px-6 py-2.5 font-semibold text-brand-800 hover:bg-brand-50"
                >
                  {t("common.book")}
                </button>
              </div>
            ) : (
              <div className="grid gap-6">
                <div>
                  <span className="mb-3 block text-sm font-medium text-brand-900">{t("booking.service")}</span>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setServiceId(s.id)}
                        aria-pressed={serviceId === s.id}
                        className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-start text-sm transition ${
                          serviceId === s.id
                            ? "border-brand-500 bg-brand-50 ring-2 ring-brand-200"
                            : "border-neutral-200 hover:border-brand-300"
                        }`}
                      >
                        <span className="font-semibold text-brand-950">{s.name}</span>
                        <span className="shrink-0 text-xs text-gold-700">{s.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={t("booking.name")}>
                    <input name="name" required maxLength={120} autoComplete="name" className="salon-input" />
                  </Field>
                  <Field label={t("booking.phone")}>
                    <input name="phone" required minLength={6} maxLength={40} type="tel" dir="ltr" autoComplete="tel" className="salon-input" />
                  </Field>
                  <Field label={t("booking.date")}>
                    <input name="date" type="date" required min={today} className="salon-input" />
                  </Field>
                  <div>
                    <span className="mb-1.5 block text-sm font-medium text-brand-900">{t("booking.time")}</span>
                    <div className="flex flex-wrap gap-2" dir="ltr">
                      {TIMES.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          aria-pressed={time === slot}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                            time === slot ? "bg-brand-600 text-on-brand" : "bg-brand-50 text-brand-800 hover:bg-brand-100"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <Field label={t("booking.notes")}>
                  <textarea name="notes" rows={3} maxLength={2000} className="salon-input" />
                </Field>
                <button
                  type="submit"
                  disabled={state === "pending"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 font-semibold text-on-brand shadow-md transition hover:bg-brand-700 disabled:opacity-60"
                >
                  <CalendarCheck size={18} />
                  {state === "pending" ? t("booking.submitting") : t("booking.submit")}
                </button>
                {state === "error" && <p className="text-sm text-state-error-ink" role="alert">{t("booking.error")}</p>}
                {!configured && <p className="text-center text-xs text-muted">{t("booking.demoNote")}</p>}
              </div>
            )}
          </form>

          <aside className="space-y-6">
            {selected && (
              <div className="overflow-hidden rounded-[var(--radius-2xl)] bg-white shadow-md">
                <img src={image(selected.image)} alt={selected.name} className="aspect-[16/10] w-full object-cover" />
                <div className="p-6">
                  <p className="salon-eyebrow">{t(`services.categories.${selected.category}`)}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-brand-950">{selected.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{selected.desc}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-brand-100 pt-4 text-sm">
                    <span className="flex items-center gap-1.5 text-neutral-600"><Clock size={15} /> {selected.duration}</span>
                    <span className="font-semibold text-gold-700">{selected.price}</span>
                  </div>
                </div>
              </div>
            )}
            <div className="rounded-[var(--radius-2xl)] bg-brand-950 p-6 text-white/85">
              <h3 className="font-heading text-lg text-white">{t("contact.hoursTitle")}</h3>
              <p className="mt-3 text-sm">{t("contact.hours.mon")}</p>
              <p className="text-sm">{t("contact.hours.sun")}</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-gold-300">
                <Phone size={16} /> <span dir="ltr">{t("contact.phone")}</span>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function Booking() {
  return (
    <SalonLayout>
      <BookingContent />
    </SalonLayout>
  );
}
