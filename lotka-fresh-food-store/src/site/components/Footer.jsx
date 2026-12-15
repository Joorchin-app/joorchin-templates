import { useState } from "react";
import { ArrowLeft, ArrowUpLeft, MapPin, Mail, Phone, Clock, Instagram, Send, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useContactInfo } from "@/api/plugins/contact-info";
import { subscribe } from "@/api/plugins/newsletter";
import Logo from "@/site/components/Logo";
import { useSiteLanguage } from "@/site/lib/i18n";

const CONTACT_ICON = { address: MapPin, phone: Phone, sms: Phone, email: Mail, hours: Clock, instagram: Instagram, telegram: Send, whatsapp: Send };
const FOOTER_LINKS = [
  ["/products", "footer.shop"],
  ["/services", "nav.services"],
  ["/faq", "nav.faq"],
  ["/contact", "footer.contact"],
  ["/dashboard", "nav.dashboard"],
];

function ContactLinks({ channels, locale }) {
  return channels.map((channel) => {
    const Icon = CONTACT_ICON[channel.kind] || MapPin;
    const label = locale === "en" ? (channel.labelEn || channel.label) : channel.label;
    const body = channel.value || label;
    return (
      <a className="footer-contact-link" href={channel.href || undefined} key={channel.id}>
        <span className="footer-contact-icon"><Icon size={16} /></span>
        <span><small>{label}</small><strong>{body}</strong></span>
      </a>
    );
  });
}

function NewsletterForm() {
  const { t, locale } = useSiteLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  async function onSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      await subscribe({ email: email.trim(), source: "lotka-storefront" });
      setStatus("sent");
      setMessage(t("footer.subscribed"));
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : t("footer.newsletterError"));
    }
  }
  return (
    <form className="newsletter-form" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="footer-newsletter-email">{t("footer.email")}</label>
      <input id="footer-newsletter-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t("footer.email")} dir={locale === "fa" ? "rtl" : "ltr"} />
      <button className="button button-fire" type="submit" disabled={status === "sending"}>{status === "sending" ? t("footer.subscribing") : t("footer.subscribe")} <ArrowLeft size={15} /></button>
      {message ? <p className={status === "error" ? "form-message form-message-error" : "form-message form-message-success"} role={status === "error" ? "alert" : "status"}>{status === "sent" ? <CheckCircle2 size={15} /> : null}{message}</p> : null}
    </form>
  );
}

export default function Footer() {
  const { locale, t } = useSiteLanguage();
  const { byPlacement, loading, error } = useContactInfo();
  const contacts = byPlacement.footer || [];

  return (
    <footer className="site-footer" dir={locale === "fa" ? "rtl" : "ltr"}>
      <div className="footer-top site-shell">
        <div className="footer-brand-column">
          <Link to="/" className="footer-brand"><Logo className="brand-logo brand-logo-footer" /><span><strong>{t("brand.name")}</strong><small>{t("brand.tagline")}</small></span></Link>
          <p>{t("footer.blurb")}</p>
          <Link className="footer-shop-link" to="/products">{t("footer.shop")} <ArrowUpLeft size={17} /></Link>
        </div>
        <div className="footer-nav-column">
          <p className="footer-column-title">{t("footer.help")}</p>
          <nav aria-label={t("footer.help")}>
            {FOOTER_LINKS.map(([path, key]) => <Link to={path} key={path}>{t(key)}</Link>)}
            <a href="/admin/login">{t("setup.ownerLogin")}</a>
          </nav>
        </div>
        <div className="footer-contact-column">
          <p className="footer-column-title">{t("contact.contactChannels")}</p>
          {loading ? <p className="footer-muted">{t("common.loading")}</p> : null}
          {!loading && contacts.length ? <ContactLinks channels={contacts} locale={locale} /> : null}
          {!loading && !contacts.length ? <p className="footer-muted">{error ? t("setup.contactEmpty") : t("setup.contactEmpty")}</p> : null}
        </div>
        <div className="footer-newsletter-column">
          <p className="footer-column-title">{t("footer.newsletterTitle")}</p>
          <p className="footer-muted">{t("footer.newsletterBody")}</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="footer-bottom">
        <div className="site-shell footer-bottom-inner">
          <p>© {new Date().getFullYear()} {t("brand.name")}. {locale === "fa" ? "همهٔ حقوق محفوظ است." : "All rights reserved."}</p>
          <p>{t("setup.manageInJoorchin")}</p>
        </div>
      </div>
    </footer>
  );
}
