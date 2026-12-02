import { useState } from "react";
import SalonLayout from "@/sections/salon/Layout.jsx";
import { useSalonI18n } from "@/sections/salon/i18n.jsx";
import { CtaBand, PageHero, ServiceCard, useServices } from "@/sections/salon/blocks.jsx";

function ServicesContent() {
  const { t } = useSalonI18n();
  const services = useServices();
  const categories = Object.entries(t("services.categories"));
  const [active, setActive] = useState("all");
  const shown = active === "all" ? services : services.filter((s) => s.category === active);

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("services.title")} subtitle={t("services.subtitle")} imageKey="srv-hair" />
      <section className="section-padding">
        <div className="container-max">
          <div className="flex flex-wrap justify-center gap-2" role="tablist">
            {[["all", t("services.all")], ...categories].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active === key}
                onClick={() => setActive(key)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  active === key
                    ? "bg-brand-600 text-on-brand shadow-md"
                    : "border border-brand-200 bg-white text-brand-800 hover:bg-brand-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export default function Services() {
  return (
    <SalonLayout>
      <ServicesContent />
    </SalonLayout>
  );
}
