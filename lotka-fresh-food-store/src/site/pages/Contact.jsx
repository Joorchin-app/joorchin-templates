import { MapPin, Phone, Mail, Clock, Instagram, Send, Globe2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useContactInfo } from "@/api/plugins/contact-info";
import { SeoHead } from "@/seo/SeoHead";
import ContactForm from "@/site/components/ContactForm";
import PageHeader from "@/site/components/PageHeader";
import { useSiteLanguage } from "@/site/lib/i18n";

const ICONS = { address: MapPin, phone: Phone, sms: Phone, email: Mail, hours: Clock, instagram: Instagram, telegram: Send, whatsapp: Send, website: Globe2, map: MapPin };

export default function ContactPage() {
  const { locale, t, dir } = useSiteLanguage();
  const { byPlacement, loading, error } = useContactInfo();
  const channels = byPlacement.contact || [];

  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "تماس با لوتکا" : "Contact Lotka"} description={locale === "fa" ? "راه‌های تماس پیکربندی‌شدهٔ فروشگاه لوتکا و فرم ارسال پیام به صندوق رسمی جورچین." : "Contact Lotka using the store’s configured channels, or send a message to its Joorchin Forms inbox."} />
      <PageHeader eyebrow={t("contact.eyebrow")} title={t("contact.title")} body={t("contact.lead")} />
      <section className="site-shell page-content contact-page-content">
        <div className="contact-layout">
          <div className="contact-form-panel"><div className="contact-panel-heading"><p className="section-kicker">{locale === "fa" ? "پیام شما" : "YOUR MESSAGE"}</p><h2>{locale === "fa" ? "در چه زمینه‌ای کمک کنیم؟" : "How can we help?"}</h2></div><ContactForm /></div>
          <aside className="contact-info-panel">
            <p className="section-kicker">{t("contact.contactChannels")}</p>
            <h2>{locale === "fa" ? "اطلاعات فروشگاه" : "Store details"}</h2>
            {loading ? <p className="muted-note">{t("common.loading")}</p> : null}
            {error ? <p className="muted-note">{t("setup.contactEmpty")}</p> : null}
            {!loading && !error && !channels.length ? <p className="muted-note">{t("contact.noChannels")}</p> : null}
            <div className="contact-channel-list">{channels.map((channel) => {
              const Icon = ICONS[channel.kind] || ExternalLink;
              const label = locale === "en" ? channel.labelEn || channel.label : channel.label;
              return <a className="contact-channel" href={channel.href || undefined} key={channel.id}>
                <span className="contact-channel-icon"><Icon size={17} /></span>
                <span><small>{label}</small><strong>{channel.value}</strong></span>
                {channel.href ? <ExternalLink size={14} className="contact-channel-open" /> : null}
              </a>;
            })}</div>
            <div className="contact-aside-note"><span className="contact-note-mark">LTK</span><p>{locale === "fa" ? "اطلاعات تماس، نشانی و ساعت کار فقط پس از ثبت توسط مالک فروشگاه نمایش داده می‌شود." : "Contact details, address and opening hours appear here only after the store owner configures them."}</p></div>
            <Link to="/faq" className="text-link">{t("nav.faq")}<ExternalLink size={14} /></Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
