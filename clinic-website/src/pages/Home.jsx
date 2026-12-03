import { useEffect, useState } from 'react';
import { Apple, ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, FlaskConical, Globe2, HeartPulse, Mail, MapPin, Menu, Microscope, Phone, ShieldCheck, Smile, Sparkles, Stethoscope, Syringe, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { createEntity } from '@/api/joorchin';
import { image } from '@/lib/images';
import '@/styles/clinic.css';

const services = [
  { key: 'general', icon: Stethoscope, image: null },
  { key: 'dental', icon: Smile, image: 'dental' },
  { key: 'lab', icon: FlaskConical, image: 'lab' },
  { key: 'vaccination', icon: Syringe, image: null },
  { key: 'dermatology', icon: Sparkles, image: null },
  { key: 'nutrition', icon: Apple, image: null },
];

const doctors = [
  { initials: 'SM', role: 'general' },
  { initials: 'AR', role: 'dental' },
  { initials: 'NK', role: 'dermatology' },
];

const copy = {
  en: {
    announcement: 'Same-week visits. We call you back within one working day.', discover: 'Request a visit',
    nav: ['Services', 'Doctors', 'Your visit', 'Kind words', 'Visit us'], book: 'Request a visit',
    eyebrow: 'ROOZ CLINIC — FAMILY HEALTH, SIX DAYS A WEEK', hero1: 'Care that', hero2: 'treats you', hero3: 'like a person.',
    intro: 'A small, modern clinic in the neighbourhood: family medicine, dental care, and an on-site laboratory. Book in two minutes, see a doctor the same week.', explore: 'Explore services',
    loved: 'Patients who feel heard.', rating: '4.9 / 5 from our patients', scroll: 'HOW A VISIT WORKS',
    floating: 'We keep time — and keep it human.', since: 'CARING FOR THE NEIGHBOURHOOD SINCE 2016',
    promises: ['Same-week appointments', 'On-site laboratory results', 'Persian & English care', 'One file, whole family'],
    servicesLabel: 'SERVICES', servicesTitle: 'Everything a family needs, under one roof.', servicesIntro: 'From a sore throat to a full check-up — most visits are handled in-house, with results explained in plain language.',
    serviceNames: { general: 'General practice', dental: 'Dental care', lab: 'Laboratory', vaccination: 'Vaccination', dermatology: 'Skin & hair', nutrition: 'Nutrition' },
    serviceDescriptions: { general: 'Check-ups, diagnosis and follow-up for adults and children — the first call for anything that worries you.', dental: 'Cleanings, fillings and gentle cosmetic care, planned calmly and explained before we begin.', lab: 'Blood work and routine panels collected on-site, most results ready the next morning.', vaccination: 'Child and adult vaccination schedules, travel shots, and reminders so nothing is missed.', dermatology: 'Skin, hair and nail concerns — from acne to screening, treated with patience.', nutrition: 'Practical meal plans and follow-ups that fit your table, your budget and your life.' },
    serviceMeta: { general: 'Walk-in & booked', dental: 'By appointment', lab: 'No appointment needed', vaccination: 'Booked & walk-in', dermatology: 'By appointment', nutrition: 'By appointment' },
    doctorsLabel: 'OUR DOCTORS', doctorsTitle: 'Three doctors. One shared file.', doctorsIntro: 'A small team means continuity: your history stays with the people who know it. Initials only — meet the real team at the clinic.',
    doctorNames: ['Dr. Sara Mahdavi', 'Dr. Arman Rostami', 'Dr. Nazanin Kamali'],
    doctorRoles: { general: 'Family medicine', dental: 'Dentist', dermatology: 'Dermatology & nutrition' },
    doctorBios: ['Fifteen years of family medicine. Believes listening is half the diagnosis.', 'Calm hands and honest options — never rushes a treatment plan.', 'Sees skin as a story: patient screening, practical routines, lasting results.'],
    flowLabel: 'YOUR VISIT', flowTitle: 'Request. Confirm. Visit.',
    flowSteps: [['Request online', 'Pick the service, doctor, and a date that suits you. Two minutes, no account.'], ['We call to confirm', 'Within one working day we confirm your slot and answer your questions.'], ['Visit & follow-up', 'See your doctor; results and next steps are explained — and recorded in your file.']],
    bookCta: 'Request your visit now',
    reviewsLabel: 'KIND WORDS FROM PATIENTS', reviewsTitle: 'Care, the way it should feel.', reviews: [['“They called back the same afternoon and the doctor actually listened. My file followed me to the dentist too.”', 'Parisa', 'general practice'], ['“First dentist who explained everything before touching anything. My kids are no longer scared.”', 'Omid', 'dental care'], ['“Lab results the next morning, explained on the phone in plain words. This is how it should work.”', 'Shirin', 'laboratory']],
    faqLabel: 'BEFORE YOUR VISIT', faqTitle: 'A few things patients ask.', faqs: [['How do I request a visit?', 'Choose “Request a visit”, pick the service and a date. We call you back within one working day to confirm. A request is not a confirmed appointment until we speak.'], ['Do you take walk-ins?', 'General practice keeps daily walk-in slots before noon. Dental, skin and nutrition visits are booked in advance.'], ['What about insurance?', 'We work with the major Iranian supplementary insurers. Bring your booklet or card; reception confirms coverage before your visit.'], ['Can I visit in Persian or English?', 'Yes. The whole team welcomes you in both Persian and English — tell us your preference when we call.']],
    visitLabel: 'FIND THE CLINIC', visitTitle: 'On Rooz Street,\nsecond floor.', visitText: 'The entrance is next to the pharmacy. Take the stairs or the lift to the second floor — reception is straight ahead.', address: 'No. 8, Rooz Street, Tehran (demo address)', hours1: 'Saturday–Wednesday 08:00–20:00', hours2: 'Thursday 08:00–14:00 — Friday closed', phone: '+98 21 0000 0000', email: 'visit@rooz-demo.example',
    bookLabel: 'REQUEST A VISIT', bookTitle: 'Ask for your slot.', bookDesc: 'Tell us what you need. We call you back to confirm — nothing is charged online and no diagnosis happens here.',
    service: 'Service', doctor: 'Doctor', anyDoctor: 'No preference', date: 'Preferred date', time: 'Preferred time', name: 'Your name', phone: 'Phone number', note: 'Anything the doctor should know? (optional)', namePlaceholder: 'First and last name', phonePlaceholder: '+98 912 000 0000', notePlaceholder: 'Symptoms, questions, or preferred language…', request: 'Request my visit', sending: 'Sending your request…', unconfigured: 'Visit requests will be available when this clinic is connected to Joorchin. You can still explore services and prepare your questions.', successTitle: 'Your request is on its way.', successText: 'Thank you. Our team will call you within one working day to confirm your slot. Your appointment is not confirmed until then.', done: 'Lovely, thank you', failure: 'We couldn’t send your request. Please try again.', selectDate: 'Please choose today or a future date.', close: 'Close', language: 'Change language', openMenu: 'Open navigation', previous: 'Previous review', next: 'Next review', back: 'Back to top', footerTag: 'Family care, six days a week.', footerNote: 'Rooz is a demonstration brand — replace the address, doctors, hours, and contacts before publishing. Nothing here offers medical advice.', copyright: '© Rooz Clinic (demo template)', madeWith: 'MADE WITH CARE', emergency: 'In an emergency, call 115 — do not use this form.',
  },
  fa: {
    announcement: 'نوبت‌های همین هفته. تا یک روز کاری با شما تماس می‌گیریم.', discover: 'درخواست ویزیت',
    nav: ['خدمات', 'پزشک‌ها', 'روند ویزیت', 'حرف بیمارها', 'راه رسیدن'], book: 'درخواست ویزیت',
    eyebrow: 'کلینیک روز — سلامت خانواده، شش روز در هفته', hero1: 'مراقبتی که', hero2: 'شما را', hero3: 'انسان می‌بیند.',
    intro: 'کلینیک کوچک و مدرن در دل محله: پزشکی خانواده، دندان‌پزشکی و آزمایشگاه در محل. دو دقیقه وقت بگذارید، همان هفته ویزیت شوید.', explore: 'دیدن خدمات',
    loved: 'بیمارهایی که شنیده می‌شوند.', rating: '۴٫۹ از ۵ از نظر بیمارها', scroll: 'ویزیت چطور انجام می‌شود',
    floating: 'ما وقت‌شناسیم — و انسانی می‌مانیم.', since: 'مراقب محله از سال ۱۳۹۵',
    promises: ['نوبت‌های همین هفته', 'جواب آزمایش در محل', 'مراقبت به فارسی و انگلیسی', 'یک پرونده برای کل خانواده'],
    servicesLabel: 'خدمات', servicesTitle: 'هرچه یک خانواده لازم دارد، زیر یک سقف.', servicesIntro: 'از گلودرد تا چکاپ کامل — بیشتر خدمات در همین کلینیک انجام می‌شود و جواب‌ها به زبان ساده توضیح داده می‌شود.',
    serviceNames: { general: 'پزشک عمومی', dental: 'دندان‌پزشکی', lab: 'آزمایشگاه', vaccination: 'واکسیناسیون', dermatology: 'پوست و مو', nutrition: 'تغذیه' },
    serviceDescriptions: { general: 'چکاپ، تشخیص و پیگیری برای بزرگسال و کودک — برای هر نگرانی، اولین تماس اینجاست.', dental: 'جرم‌گیری، ترمیم و مراقبت آرام؛ همه‌چیز قبل از شروع توضیح داده می‌شود.', lab: 'نمونه‌گیری آزمایش خلبانک و روتین در محل؛ بیشتر جواب‌ها فردا صبح آماده است.', vaccination: 'برنامه واکسیناسیون کودک و بزرگسال، واکسن سفر و یادآوری، تا چیزی جا نماند.', dermatology: 'مسائل پوست، مو و ناخن — از آکنه تا غربالگری، با حوصله درمان می‌شود.', nutrition: 'برنامه غذایی عملی و پیگیری، هماهنگ با سفره، بودجه و زندگی شما.' },
    serviceMeta: { general: 'بدون نوبت و با نوبت', dental: 'با نوبت', lab: 'بدون نیاز به نوبت', vaccination: 'با نوبت و بدون نوبت', dermatology: 'با نوبت', nutrition: 'با نوبت' },
    doctorsLabel: 'پزشک‌های ما', doctorsTitle: 'سه پزشک. یک پروندهٔ مشترک.', doctorsIntro: 'تیم کوچک یعنی تداوم: تاریخچهٔ شما پیش همان کسانی می‌ماند که آن را می‌شناسند. اینجا فقط حروف اول نام‌هاست — تیم واقعی را در کلینیک ببینید.',
    doctorNames: ['دکتر سارا مهدوی', 'دکتر آرمان رستمی', 'دکتر نازنین کمالی'],
    doctorRoles: { general: 'پزشکی خانواده', dental: 'دندان‌پزشک', dermatology: 'پوست و تغذیه' },
    doctorBios: ['پانزده سال پزشکی خانواده. باور دارد گوش‌دادن نصفِ تشخیص است.', 'دست‌های آرام و گزینه‌های صادقانه — برنامه درمان را عجولانه نمی‌بندد.', 'پوست را یک روایت می‌بیند: غربالگری صبورانه، روتینِ عملی، نتیجهٔ ماندگار.'],
    flowLabel: 'روند ویزیت', flowTitle: 'درخواست. هماهنگی. ویزیت.',
    flowSteps: [['درخواست آنلاین', 'خدمت، پزشک و تاریخ مناسب را انتخاب کنید. دو دقیقه، بدون ثبت‌نام.'], ['تماس برای هماهنگی', 'تا یک روز کاری نوبت را قطعی می‌کنیم و به سؤال‌ها پاسخ می‌دهیم.'], ['ویزیت و پیگیری', 'نزد پزشک بیایید؛ جواب‌ها و قدم بعدی توضیح داده می‌شود — و در پرونده می‌ماند.']],
    bookCta: 'همین حالا ویزیت را درخواست کنید',
    reviewsLabel: 'حرف‌های بیمارها', reviewsTitle: 'مراقبت، همان‌طور که باید باشد.', reviews: [['«همان عصر تماس گرفتند و پزشک واقعاً گوش داد. پرونده‌ام تا دندان‌پزشکی هم دنبالم آمد.»', 'پریسا', 'پزشک عمومی'], ['«اولین دندان‌پزشکی که قبل از هر کاری همه‌چیز را توضیح داد. بچه‌ها دیگر نمی‌ترسند.»', 'امید', 'دندان‌پزشکی'], ['«جواب آزمایش فردا صبح رسید و تلفنی به زبان ساده توضیحش دادند. کار باید همین‌طور باشد.»', 'شیرین', 'آزمایشگاه']],
    faqLabel: 'قبل از ویزیت', faqTitle: 'چند سؤال پرتکرار.', faqs: [['چطور ویزیت درخواست کنم؟', 'از «درخواست ویزیت» خدمت و تاریخ را انتخاب کنید. تا یک روز کاری برای قطعی‌کردن تماس می‌گیریم. تا شنیدن صدای ما، درخواست نوبت قطعی نیست.'], ['بدون نوبت هم می‌شود آمد؟', 'بخش عمومی هر روز پیش از ظهر ظرفیت بدون نوبت دارد. دندان‌پزشکی، پوست و تغذیه با نوبت قبلی است.'], ['بیمه چه وضعی دارد؟', 'با بیمه‌های تکمیلی اصلی همکاری می‌کنیم. دفترچه یا کارت همراه بیاورید؛ پذیرش قبل از ویزیت پوشش را تأیید می‌کند.'], ['ویزیت به فارسی یا انگلیسی؟', 'بله. تیم ما به فارسی و انگلیسی در خدمت‌تان است؛ هنگام تماس، زبان دلخواه‌تان را بگویید.']],
    visitLabel: 'راه رسیدن', visitTitle: 'خیابان روز،\nطبقهٔ دوم.', visitText: 'ورودی کنار داروخانه است. با پله یا آسانسور به طبقهٔ دوم بیایید — پذیرش همین جلو.', address: 'خیابان روز، پلاک ۸، تهران (نشانی نمونه)', hours1: 'شنبه تا چهارشنبه ۸ تا ۲۰', hours2: 'پنجشنبه ۸ تا ۱۴ — جمعه تعطیل', phone: '+98 21 0000 0000', email: 'visit@rooz-demo.example',
    bookLabel: 'درخواست ویزیت', bookTitle: 'نوبت‌تان را بخواهید.', bookDesc: 'بگویید چه لازم دارید. برای قطعی‌کردن تماس می‌گیریم؛ آنلاین هیچ پرداختی نیست و اینجا تشخیص داده نمی‌شود.',
    service: 'خدمت', doctor: 'پزشک', anyDoctor: 'فرقی ندارد', date: 'تاریخ دلخواه', time: 'ساعت دلخواه', name: 'نام شما', phone: 'شماره تماس', note: 'نکته‌ای برای پزشک؟ (اختیاری)', namePlaceholder: 'نام و نام خانوادگی', phonePlaceholder: '۰۹۱۲ ۰۰۰ ۰۰۰۰', notePlaceholder: 'علائم، سؤال‌ها یا زبان دلخواهتان…', request: 'ارسال درخواست ویزیت', sending: 'در حال ارسال درخواست…', unconfigured: 'ارسال درخواست پس از اتصال کلینیک به جورچین فعال می‌شود. فعلاً می‌توانید خدمات را ببینید و سؤال‌هایتان را آماده کنید.', successTitle: 'درخواست شما راهی شد.', successText: 'ممنون. تا یک روز کاری برای قطعی‌کردن نوبت تماس می‌گیریم. تا آن زمان نوبت قطعی نیست.', done: 'عالیه، ممنون', failure: 'ارسال درخواست ناموفق بود. لطفاً دوباره تلاش کنید.', selectDate: 'لطفاً امروز یا تاریخی در آینده انتخاب کنید.', close: 'بستن', language: 'تغییر زبان', openMenu: 'باز کردن منو', previous: 'نظر قبلی', next: 'نظر بعدی', back: 'بازگشت به بالا', footerTag: 'مراقبت خانواده، شش روز در هفته.', footerNote: 'روز یک برند نمایشی است؛ پیش از انتشار نشانی، پزشک‌ها، ساعات و راه‌های تماس را جایگزین کنید. هیچ بخشی از این سایت توصیهٔ پزشکی نیست.', copyright: '© کلینیک روز (قالب نمونه)', madeWith: 'با عشق ساخته شده', emergency: 'در شرایط اورژانسی با ۱۱۵ تماس بگیرید؛ از این فرم استفاده نکنید.',
  },
};

const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

export default function Home() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('rooz-language') === 'fa' ? 'fa' : 'en'; } catch { return 'en'; } });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [review, setReview] = useState(0);
  const [selectedService, setSelectedService] = useState('General practice');
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');
  const [success, setSuccess] = useState(false);
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  const fa = lang === 'fa';
  const t = copy[lang];
  const num = value => new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US').format(value);
  const today = new Date().toISOString().slice(0, 10);
  const navIds = ['services', 'doctors', 'flow', 'kind-words', 'visit'];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    try { localStorage.setItem('rooz-language', lang); } catch { /* storage is optional */ }
  }, [lang, fa]);

  function openBooking(service) {
    if (service) setSelectedService(copy.en.serviceNames[service]);
    setSuccess(false);
    setStatus('');
    setBookingOpen(true);
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const preferredDate = String(values.get('preferredDate'));
    if (!preferredDate || preferredDate < today) { setStatus(t.selectDate); return; }
    setStatus('');
    setPending(true);
    try {
      await createEntity('visitrequest', { name: String(values.get('name')), phone: String(values.get('phone')), service: String(values.get('service')), doctor: String(values.get('doctor')), preferredDate, preferredTime: String(values.get('preferredTime')), note: String(values.get('note')), language: lang });
      setSuccess(true); form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t.failure);
    } finally { setPending(false); }
  }

  const langToggle = () => <button className="language-toggle" onClick={() => setLang(fa ? 'en' : 'fa')} aria-label={t.language}><Globe2 size={15}/><span className={!fa ? 'active' : ''}>EN</span><span className="lang-divider">/</span><span className={fa ? 'active' : ''}>فا</span></button>;

  const Brand = () => <a className="rooz-brand" href="#top"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="currentColor" opacity=".12"/><path d="M32 16v32M16 32h32" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/><path d="M44 20c-5 2-9 6-9 12" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".55"/></svg><span className="brand-type">{fa ? 'کلینیک روز' : 'ROOZ'}<small>{fa ? 'روزی روزگاری، سلامت' : 'FAMILY CLINIC'}</small></span></a>;

  return <div className={`rooz-site ${fa ? 'is-fa' : ''}`} id="top" dir={fa ? 'rtl' : 'ltr'}>
    <a className="skip-link" href="#services">{t.servicesLabel}</a>
    <div className="announcement">{t.announcement}</div>
    <header className="site-header wrap"><Brand/><nav className="desktop-nav" aria-label={fa ? 'منوی اصلی' : 'Main navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item}>{item}</a>)}</nav><div className="header-actions">{langToggle()}<button className="button button-small header-book" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={15}/></button><button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={t.openMenu} aria-expanded={mobileOpen}>{mobileOpen ? <X/> : <Menu/>}</button></div></header>
    {mobileOpen && <nav className="mobile-nav wrap" aria-label={fa ? 'منوی موبایل' : 'Mobile navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item} onClick={() => setMobileOpen(false)}>{item}</a>)}</nav>}

    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="little-line"/>{t.eyebrow}</p>
        <h1>{t.hero1} <em>{t.hero2}</em> {t.hero3}</h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-buttons"><button className="button" onClick={() => openBooking()}>{t.discover}<ArrowUpRight size={16}/></button><button className="text-link" onClick={() => document.getElementById('flow')?.scrollIntoView({ behavior: 'smooth' })}>{t.explore}<ChevronRight size={15} className={fa ? 'flip-rtl' : ''}/></button></div>
        <div className="hero-social-proof"><div className="tiny-stars">★★★★★<small>{t.rating}</small></div></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo"><img src={image('hero')} alt={fa ? 'فضای انتظار کلینیک روز' : 'Rooz Clinic waiting area'}/><div className="photo-shade"/><p className="photo-caption"><span>{fa ? 'فضای انتظار' : 'THE WAITING ROOM'}</span><span>{fa ? 'همان هفته' : 'SAME-WEEK CARE'}</span></p></div>
        <div className="hero-seal"><HeartPulse aria-hidden="true"/><span>{t.since}</span></div>
        <div className="floating-note"><span className="note-icon"><Phone size={18}/></span><div><small>{t.loved}</small><p>{t.floating}</p></div></div>
        <p className="scroll-cue"><span>↓</span>{t.scroll}</p>
      </div>
    </section>

    <div className="promise-band"><div className="promise-inner wrap">{t.promises.map((promise, i) => <div key={promise}>{promise}<span className="promise-star">✚</span></div>)}</div></div>

    <section className="section wrap" id="services">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.servicesLabel}</p><h2>{t.servicesTitle}</h2></div><p className="section-intro">{t.servicesIntro}</p></div>
      <div className="service-grid">{services.map((service, i) => <article className={`service-card ${service.image ? 'has-photo' : ''}`} key={service.key}>
        {service.image && <div className="service-photo"><img src={image(service.image)} alt={t.serviceNames[service.key]}/></div>}
        <div className="service-body">
          <span className="service-icon"><service.icon size={22}/></span>
          <h3>{t.serviceNames[service.key]}</h3>
          <p>{t.serviceDescriptions[service.key]}</p>
          <div className="service-foot"><span className="service-meta">{t.serviceMeta[service.key]}</span><button className="text-link" onClick={() => openBooking(service.key)}>{t.book}<ArrowUpRight size={14}/></button></div>
        </div>
      </article>)}</div>
    </section>

    <section className="doctors-section" id="doctors"><div className="wrap">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.doctorsLabel}</p><h2>{t.doctorsTitle}</h2></div><p className="section-intro">{t.doctorsIntro}</p></div>
      <div className="doctor-grid">{doctors.map((doctor, i) => <article className="doctor-card" key={doctor.initials}>
        <span className="doctor-avatar" aria-hidden="true">{doctor.initials}</span>
        <h3>{t.doctorNames[i]}</h3>
        <p className="doctor-role">{t.doctorRoles[doctor.role]}</p>
        <p className="doctor-bio">{t.doctorBios[i]}</p>
        <button className="text-link" onClick={() => openBooking(doctor.role === 'dental' ? 'dental' : doctor.role === 'dermatology' ? 'dermatology' : 'general')}>{t.book}<ArrowUpRight size={14}/></button>
      </article>)}</div>
    </div></section>

    <section className="section wrap flow-section" id="flow">
      <div className="flow-copy"><p className="eyebrow"><span className="little-line"/>{t.flowLabel}</p><h2>{t.flowTitle}</h2><button className="button" onClick={() => openBooking()}>{t.bookCta}<ArrowUpRight size={16}/></button></div>
      <div className="flow-steps">{t.flowSteps.map(([title, text], i) => <div className="flow-step" key={title}><span className="step-number">{num(i + 1)}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
    </section>

    <section className="reviews-section" id="kind-words"><div className="wrap review-content"><HeartPulse aria-hidden="true"/><p className="eyebrow">{t.reviewsLabel}</p><h2>{t.reviewsTitle}</h2><div className="review-stars" aria-label="5 stars">★★★★★</div><blockquote key={`${lang}-${review}`}>{t.reviews[review][0]}</blockquote><p className="review-author">{t.reviews[review][1]}<span>—</span><small>{t.reviews[review][2]}</small></p><div className="review-controls"><button onClick={() => setReview((review + 2) % 3)} aria-label={t.previous}><ChevronLeft size={18}/></button><div>{t.reviews.map((_, i) => <button key={i} className={i === review ? 'selected' : ''} onClick={() => setReview(i)} aria-label={`${fa ? 'نظر' : 'Review'} ${i + 1}`} aria-pressed={i === review}/>)}</div><button onClick={() => setReview((review + 1) % 3)} aria-label={t.next}><ChevronRight size={18}/></button></div></div></section>

    <section className="section wrap faq-section">
      <div><p className="eyebrow"><span className="little-line"/>{t.faqLabel}</p><h2>{t.faqTitle}</h2><HeartPulse className="faq-flower" aria-hidden="true"/></div>
      <div>{t.faqs.map(([question, answer], i) => <div className={`faq-item ${faqOpen === i ? 'expanded' : ''}`} key={question}><h3><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}>{question}<ChevronRight size={16} className={fa ? 'flip-rtl' : ''}/></button></h3>{faqOpen === i && <div><p>{answer}</p></div>}</div>)}</div>
    </section>

    <section className="visit-section" id="visit"><div className="visit-inner wrap">
      <div><p className="eyebrow">{t.visitLabel}</p><h2>{t.visitTitle.split('\n').map(line => <span key={line} className="story-line">{line}</span>)}</h2><p>{t.visitText}</p><button className="button button-light" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={16}/></button><p className="emergency-note"><ShieldCheck size={15}/>{t.emergency}</p></div>
      <div className="visit-info">
        <div className="visit-info-row"><MapPin size={19}/><div><h3>{fa ? 'نشانی' : 'ADDRESS'}</h3><p>{t.address}</p></div></div>
        <div className="visit-info-row"><Clock3 size={19}/><div><h3>{fa ? 'ساعات' : 'HOURS'}</h3><p>{t.hours1}<br/>{t.hours2}</p></div></div>
        <div className="visit-info-row"><Phone size={19}/><div><h3>{fa ? 'تماس' : 'CONTACT'}</h3><p dir="ltr">{t.phone}</p><p dir="ltr"><Mail size={13}/> {t.email}</p></div></div>
        <div className="visit-photo"><img src={image('reception')} alt={fa ? 'پذیرش کلینیک' : 'Clinic reception'}/></div>
      </div>
    </div></section>

    <footer className="site-footer wrap"><div className="footer-top"><Brand/><p>{t.footerTag}<small>{t.footerNote}</small></p><a className="text-link" href="#top">{t.back}<span>↑</span></a></div><div className="footer-bottom"><p>{t.copyright}</p><span>{t.madeWith} <Microscope size={11}/></span>{langToggle()}</div></footer>

    <Dialog.Root open={bookingOpen} onOpenChange={setBookingOpen}><Dialog.Portal><Dialog.Overlay className="rooz-overlay"/><Dialog.Content className="rooz-dialog booking-dialog" dir={fa ? 'rtl' : 'ltr'}>
      <Dialog.Close className="dialog-close" aria-label={t.close}><X size={22}/></Dialog.Close>
      {success ? <div className="success-state"><div><Check size={30}/></div><Dialog.Title>{t.successTitle}</Dialog.Title><Dialog.Description>{t.successText}</Dialog.Description><button className="button" onClick={() => setBookingOpen(false)}>{t.done}<HeartPulse size={17}/></button></div> : <>
        <p className="eyebrow">{t.bookLabel}</p>
        <Dialog.Title>{t.bookTitle}</Dialog.Title>
        <Dialog.Description>{t.bookDesc}</Dialog.Description>
        <form onSubmit={submit} className="booking-form">
          <div className="form-row"><label>{t.service}<select name="service" value={selectedService} onChange={e => setSelectedService(e.target.value)}>{services.map(service => <option key={service.key} value={copy.en.serviceNames[service.key]}>{t.serviceNames[service.key]}</option>)}</select></label><label>{t.doctor}<select name="doctor" defaultValue="any"><option value="any">{t.anyDoctor}</option>{doctors.map((doctor, i) => <option key={doctor.initials} value={copy.en.doctorNames[i]}>{t.doctorNames[i]}</option>)}</select></label></div>
          <div className="form-row"><label>{t.date}<input type="date" name="preferredDate" required min={today}/></label><label>{t.time}<select name="preferredTime" defaultValue="10:00">{timeSlots.map(slot => <option key={slot}>{slot}</option>)}</select></label></div>
          <div className="form-row"><label>{t.name}<input name="name" autoComplete="name" required maxLength={120} placeholder={t.namePlaceholder}/></label><label>{t.phone}<input name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" required minLength={7} maxLength={30} placeholder={t.phonePlaceholder}/></label></div>
          <label>{t.note}<textarea name="note" rows={3} maxLength={2000} placeholder={t.notePlaceholder}/></label>
          {!configured && <p className="form-notice"><ShieldCheck size={17}/>{t.unconfigured}</p>}
          <p role="status" className="form-error">{status}</p>
          <button className="button" disabled={!configured || pending} type="submit">{pending ? t.sending : t.request}<CalendarDays size={17}/></button>
          <p className="emergency-note form-emergency"><ShieldCheck size={15}/>{t.emergency}</p>
        </form>
      </>}
    </Dialog.Content></Dialog.Portal></Dialog.Root>
  </div>;
}
