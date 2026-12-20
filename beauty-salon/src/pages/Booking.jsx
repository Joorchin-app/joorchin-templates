import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Clock3, Heart, MapPin, ShieldCheck } from 'lucide-react';
import { SeoHead } from '@/seo/SeoHead';
import { BreadcrumbSeo } from '@/seo/EntitySeo';
import { useContactInfo } from '@/api/plugins/contact-info';
import { image } from '@/lib/images';
import Reveal from '@/components/Reveal';
import BookingForm from '@/components/BookingForm';
import ContactChannels from '@/components/ContactChannels';
import { Emblem } from '@/components/Emblem';
import { bookingCopy as t, seo, visit } from '@/content/salon';

/**
 * صفحه رزرو: فرم درخواست وقت (مدل appointmentrequest) در کنار اطلاعات
 * بازدید. پارامترهای treatment/artist از لینک‌های سایت پیش‌انتخاب می‌شوند.
 */
export default function Booking() {
  const [searchParams] = useSearchParams();
  const initialTreatment = searchParams.get('treatment') || t.consultation;
  const initialArtist = searchParams.get('artist') || 'any';
  const { channels, loading, error } = useContactInfo();
  const ready = !loading && !error && channels?.length;

  return (
    <>
      <SeoHead title={seo.booking.title} description={seo.booking.description} />
      <BreadcrumbSeo trail={[{ name: 'خانه', url: '/' }, { name: 'رزرو وقت' }]} />

      <section className="page-hero wrap booking-hero">
        <p className="eyebrow">
          <span className="little-line" aria-hidden="true" />
          {t.label}
        </p>
        <h1>{t.title}</h1>
        <p className="page-hero-intro">{t.desc}</p>
      </section>

      <section className="section wrap booking-layout">
        <Reveal className="booking-card">
          <BookingForm
            key={`${initialTreatment}|${initialArtist}`}
            initialTreatment={initialTreatment}
            initialArtist={initialArtist}
          />
        </Reveal>

        <Reveal as="aside" className="booking-aside" delay={120}>
          <div className="aside-visual">
            <img src={image('tea')} alt={t.asideAlt} loading="lazy" width="800" height="600" />
          </div>
          <div className="aside-block">
            <h2>{t.asideTitle}</h2>
            <ul className="aside-notes">
              {t.notes.map((note) => (
                <li key={note}>
                  <Heart size={14} aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="aside-block">
            <h2>راه‌های ارتباطی</h2>
            {loading ? (
              <div className="contact-skeleton" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            ) : (
              ready && <ContactChannels placement="contact" />
            )}
            <ul className="contact-list">
              <li>
                <MapPin size={14} aria-hidden="true" />
                <span className="preserve-lines">{visit.address}</span>
              </li>
              <li>
                <Clock3 size={14} aria-hidden="true" />
                <span className="preserve-lines">{visit.hours}</span>
              </li>
            </ul>
          </div>
          <div className="aside-trust">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>درخواست شما خصوصی می‌ماند و تنها برای هماهنگی وقت استفاده می‌شود.</span>
            <Link className="text-link" to="/services">
              مرور خدمات
              <ArrowLeft size={15} aria-hidden="true" />
            </Link>
          </div>
          <Emblem className="aside-emblem" />
        </Reveal>
      </section>
    </>
  );
}
