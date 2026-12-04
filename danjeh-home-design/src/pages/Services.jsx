/**
 * Danjeh Home — architecture services page.
 * The full service catalog with per-service consultation requests.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { text, img } from "@/site/shared";
import { SERVICES } from "@/site/data";
import ConsultModal from "@/components/danjeh/ConsultModal";

const ICONS = {
  "drafting-compass": ArrowRight,
  "armchair": MessageCircle,
  "hammer": ArrowRight,
  "layers": ArrowRight,
  "palette": MessageCircle,
  "message-circle": MessageCircle,
  "clipboard-check": ArrowRight,
};

export default function Services() {
  const { locale, t } = useLang();
  const [consultOpen, setConsultOpen] = useState(false);
  const [kind, setKind] = useState("");

  return (
    <>
      <section className="danjeh-section">
        <div className="container">
          <span className="danjeh-eyebrow-ink">{t("servicesPage.eyebrow")}</span>
          <h1>{t("servicesPage.title")}</h1>
          <p className="danjeh-muted mt-3 max-w-2xl leading-relaxed">{t("servicesPage.desc")}</p>
        </div>
      </section>

      <section className="danjeh-section pt-0">
        <div className="container">
          <div className="danjeh-grid danjeh-grid-2">
            {SERVICES.map((service) => {
              const Icon = ICONS[service.icon] || ArrowRight;
              return (
                <div className="danjeh-card" key={service.id}>
                  <div className="danjeh-card-media">
                    <img src={img(service.image)} alt={text(service.title, locale)} loading="lazy" />
                  </div>
                  <div className="danjeh-card-body">
                    <div className="flex items-center gap-2">
                      <span className="danjeh-tag flex items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5" />
                        {text(service.title, locale)}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {text(service.summary, locale)}
                    </p>
                    <button
                      type="button"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--stone)] hover:text-[var(--stone-deep)]"
                      onClick={() => {
                        setKind(text(service.title, locale));
                        setConsultOpen(true);
                      }}
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t("servicesPage.request", { title: text(service.title, locale) })}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="danjeh-cta mt-16">
            <h2>{t("servicesPage.noStartTitle")}</h2>
            <p>{t("servicesPage.noStartLead")}</p>
            <div className="danjeh-hero-actions">
              <button type="button" className="btn btn-primary" onClick={() => setConsultOpen(true)}>
                <MessageCircle className="h-4 w-4" />
                {t("servicesPage.book")}
              </button>
              <Link to="/contact" className="btn btn-ghost">
                {t("nav.contact")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConsultModal open={consultOpen} onClose={() => setConsultOpen(false)} defaultKind={kind} />
    </>
  );
}
