import { useEffect, useState } from 'react';
import { ArrowUpRight, Briefcase, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, FileText, Globe2, HeartHandshake, Landmark, Mail, MapPin, Menu, Phone, ScrollText, Shield, ShieldCheck, UserCheck, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { createEntity } from '@/api/joorchin';
import { image } from '@/lib/images';
import '@/styles/legal.css';

const areas = [
  { key: 'family', icon: HeartHandshake },
  { key: 'business', icon: Briefcase },
  { key: 'property', icon: Landmark },
  { key: 'labor', icon: UserCheck },
  { key: 'defense', icon: Shield },
  { key: 'inheritance', icon: ScrollText },
];

const lawyers = [
  { initials: 'MT', area: 'family' },
  { initials: 'BH', area: 'business' },
  { initials: 'SR', area: 'inheritance' },
];

const copy = {
  en: {
    announcement: 'Consultations in person or by phone — in Persian and English.', discover: 'Book a consultation',
    nav: ['Practice', 'The firm', 'Counsel', 'Client words', 'Contact'], book: 'Book a consultation',
    eyebrow: 'ANDISHEH & PARTNERS — A BOUTIQUE LAW PRACTICE', hero1: 'Counsel that', hero2: 'says things', hero3: 'plainly.',
    intro: 'A small firm that takes fewer cases so each one gets a name, a lawyer, and a plan. Clear fees in writing, honest odds, and advice you can act on.', explore: 'Our practice areas',
    loved: 'Clients who feel represented.', rating: '4.8 / 5 from our clients', scroll: 'HOW WE WORK',
    floating: 'The first meeting is fixed-fee. No surprises after.', since: 'PRACTISING LAW SINCE 2008',
    promises: ['Fees agreed in writing, first', 'Plain language, no fog', 'One accountable lawyer per file', 'Persian & English counsel'],
    areasLabel: 'PRACTICE AREAS', areasTitle: 'Six areas. One standard.', areasIntro: 'We only take work we can genuinely move forward. If another practice suits you better, we say so in the first meeting — and point you well.',
    areaNames: { family: 'Family & divorce', business: 'Business & contracts', property: 'Property & construction', labor: 'Labor & employment', defense: 'Criminal defense', inheritance: 'Inheritance & wills' },
    areaDescriptions: { family: 'Divorce, custody, and maintenance — negotiated where possible, litigated where necessary.', business: 'Formation, shareholder agreements, commercial contracts, and disputes that should never have reached court.', property: 'Transactions, construction contracts, title problems, and the disputes neighbours swear they will never have.', labor: 'Employment contracts, terminations, severance, and workplace claims for both sides of the desk.', defense: 'Focused defense with honest case assessment from the first meeting onward.', inheritance: 'Wills, estates, and the family agreements that keep inheritances from becoming lawsuits.' },
    firmLabel: 'THE FIRM', firmTitle: 'Fewer files.\nFiner work.', firmText: 'Andisheh means “thought”. The firm was founded on a plain idea: a lawyer who has thought through your matter tells you exactly where you stand — even when the answer is “don’t sue”.', firmText2: 'We cap the number of files each lawyer carries. That is why clients get calls returned, drafts on time, and no letter leaves this office without the lawyer’s own eyes on it.', stat1: 'YEARS OF PRACTICE', stat2: 'FILES RESOLVED', stat3: 'LANGUAGES OF COUNSEL',
    counselLabel: 'COUNSEL', counselTitle: 'The lawyers you will actually meet.', counselIntro: 'Initials only here — no stock-photo portraits pretending to be staff. Meet the full team at the first consultation.',
    lawyerNames: ['Mahlagha Tavakoli', 'Behrouz Haddadi', 'Shirin Rahmani'],
    lawyerRoles: { family: 'Founding partner — family law', business: 'Partner — business & contracts', inheritance: 'Senior associate — property & inheritance' },
    lawyerBios: ['Eighteen years in family chambers. Negotiates first, litigates precisely, never inflames.', 'Contracts drafted for the day things go wrong. Believes the cheapest dispute is the one prevented.', 'The calm hand on estates and titles — explains the law the way families actually talk.'],
    meetLabel: 'Discuss with', processLabel: 'HOW WE WORK', processTitle: 'Consult. Plan. Act.',
    processSteps: [['Consultation', 'A fixed-fee meeting, in person or by phone. You leave knowing where you stand — even if the answer is “do nothing”.'], ['Written plan', 'A short written strategy: the realistic options, the honest odds, and the exact fees for each path.'], ['Representation', 'One accountable lawyer carries the file from start to finish and reports in plain language.']],
    bookCta: 'Book the first consultation',
    reviewsLabel: 'KIND WORDS FROM CLIENTS', reviewsTitle: 'Quiet results. Loud gratitude.', reviews: [['“They told me not to sue — then negotiated me a better outcome than the lawsuit could have. Honest, rare.”', 'A former client', 'business dispute'], ['“Everything was in writing from day one: the fee, the plan, the odds. Exactly what a frightened family needs.”', 'A former client', 'family matter'], ['“Our estate papers had been a mess for years. Two meetings, one clear plan, and it was done.”', 'A former client', 'inheritance']],
    faqLabel: 'BEFORE THE FIRST MEETING', faqTitle: 'A few things clients ask.', faqs: [['What does the first consultation cost?', 'A fixed fee, agreed when you book — no hourly surprises in the first meeting. If we cannot help you, we say so and point you to someone who can.'], ['How are fees structured after that?', 'In writing before any work begins: fixed fees where the work is predictable, clear hourly terms where it is not. You always know what the next step costs.'], ['Can I consult in English?', 'Yes. Consultations, drafts, and filings are handled in Persian and English; counsel in both languages is one of the firm’s founding promises.'], ['Is this website legal advice?', 'No. The site describes the practice. A lawyer-client relationship begins with a signed agreement after the first consultation — nothing here changes that.']],
    contactLabel: 'THE OFFICE', contactTitle: 'North of the city,\nfourth floor.', contactText: 'The building is across from the park entrance. Ring at “Andisheh” — reception expects you before every first meeting.', address: 'Tower 4, Valiasr Avenue, Tehran (demo address)', hours1: 'Saturday–Wednesday 09:00–18:00', hours2: 'Thursday 09:00–13:00 — Friday closed', phone: '+98 21 0000 0000', email: 'consult@andisheh-demo.example',
    bookLabel: 'BOOK A CONSULTATION', bookTitle: 'Ask for the first meeting.', bookDesc: 'Tell us the area and your preferred time. The office confirms the fixed fee and the slot by phone — nothing is charged online.',
    area: 'Practice area', lawyer: 'Counsel', anyLawyer: 'No preference', date: 'Preferred date', time: 'Preferred time', name: 'Your name', phone: 'Phone number', note: 'A few words about your matter (optional)', namePlaceholder: 'First and last name', phonePlaceholder: '+98 912 000 0000', notePlaceholder: 'A short summary — details stay for the consultation…', request: 'Request my consultation', sending: 'Sending your request…', unconfigured: 'Consultation requests will be available when this firm is connected to Joorchin. You can still explore the practice and prepare your questions.', successTitle: 'Your request has reached the office.', successText: 'Thank you. The office will call you to confirm the fixed fee and your slot. Your consultation is not confirmed until then.', done: 'Very well, thank you', failure: 'We couldn’t send your request. Please try again.', selectDate: 'Please choose today or a future date.', close: 'Close', language: 'Change language', openMenu: 'Open navigation', previous: 'Previous review', next: 'Next review', back: 'Back to top', footerTag: 'Plain counsel, written fees.', footerNote: 'Andisheh & Partners is a demonstration brand — replace the lawyers, areas, fees, address, and contacts before publishing. This site is information, not legal advice.', copyright: '© Andisheh & Partners (demo template)', madeWith: 'MADE WITH CARE',
  },
  fa: {
    announcement: 'مشاوره حضوری یا تلفنی — به فارسی و انگلیسی.', discover: 'رزرو مشاوره',
    nav: ['حوزه‌ها', 'مؤسسه', 'وکیل‌ها', 'حرف موکل‌ها', 'تماس'], book: 'رزرو مشاوره',
    eyebrow: 'مؤسسه حقوقی اندیشه — دفتر حقوقی کوچک و متمرکز', hero1: 'مشاوره‌ای که', hero2: 'روان', hero3: 'می‌گوید.',
    intro: 'دفتری کوچک که پرونده‌های کمتر می‌گیرد تا هر پرونده یک وکیل، یک برنامه و یک اسم داشته باشد. حق‌الوکالت مکتوب، شانس صادقانه و مشاوره‌ای که قابل اجراست.', explore: 'حوزه‌های فعالیت',
    loved: 'موکل‌هایی که واقعاً نماینده دارند.', rating: '۴٫۸ از ۵ از نظر موکل‌ها', scroll: 'روش کار ما',
    floating: 'جلسه اول با حق‌الزحمه ثابت است. بعدش هم غافلگیری نیست.', since: 'وکالت از سال ۱۳۸۷',
    promises: ['حق‌الوکالت اول مکتوب، بعد کار', 'زبان ساده، بدون مه‌آلودگی', 'برای هر پرونده یک وکیل مسئول', 'مشاوره به فارسی و انگلیسی'],
    areasLabel: 'حوزه‌های فعالیت', areasTitle: 'شش حوزه. یک استاندارد.', areasIntro: 'فقط کارهایی را می‌پذیریم که واقعاً می‌توانیم پیش ببریم. اگر پرونده‌تان جای دیگری بهتر بررسی می‌شود، در جلسه اول همین را می‌گوییم و معرفی می‌کنیم.',
    areaNames: { family: 'خانواده و طلاق', business: 'کسب‌وکار و قراردادها', property: 'ملکی و ساخت‌وساز', labor: 'کار و بیمه تأمین', defense: 'کیفری', inheritance: 'ارث و وصیت' },
    areaDescriptions: { family: 'طلاق، حضانت و نفقه — هر جا شد با توافق، هر جا لازم شد با دادرسی دقیق.', business: 'ثبت شرکت، قراردادهای سهام‌داران، قراردادهای تجاری و دعاوی‌ای که بهتر بود اصلاً به دادگاه نرسند.', property: 'معاملات، قراردادهای ساخت، مشکلات سند و دعاوی همسایگی که همه قسم می‌خورند سراغشان نمی‌روند.', labor: 'قرارداد کار، خاتمه خدمت، تسویه‌حساب و دعاوی محیط کار، از هر دو طرف میز.', defense: 'دفاع متمرکز با ارزیابی صادقانه پرونده از همان جلسه اول.', inheritance: 'وصیت، تصفیه ارث و توافق‌های خانوادگی‌ای که ارث را از دعوا نجات می‌دهد.' },
    firmLabel: 'مؤسسه', firmTitle: 'پروندهٔ کمتر.\nکارِ ظریف‌تر.', firmText: 'اندیشه یعنی فکر. این مؤسسه روی یک ایدهٔ ساده بنا شد: وکیلی که پرونده شما را فکر کرده، دقیقاً می‌گوید کجا ایستاده‌اید — حتی وقتی جواب «اقدام نکن» است.', firmText2: 'تعداد پرونده هر وکیل را سقف‌دار می‌کنیم. برای همین است که موکل‌ها جواب تلفن می‌گیرند، پیش‌نویس‌ها سر وقت می‌رسد و هیچ نامه‌ای بدون چشم وکیل از این دفتر بیرون نمی‌رود.', stat1: 'سال وکالت', stat2: 'پرونده مختومه', stat3: 'زبانِ مشاوره',
    counselLabel: 'وکیل‌ها', counselTitle: 'وکیل‌هایی که واقعاً ملاقات می‌کنید.', counselIntro: 'اینجا فقط حروف اول نام‌هاست — بدون عکس‌های استوک که خودی را جای وکیل نشان دهند. تیم کامل را در جلسه اول ببینید.',
    lawyerNames: ['مهلقا توکلی', 'بهروز حدادی', 'شیرین رحمانی'],
    lawyerRoles: { family: 'شریک مؤسس — حقوق خانواده', business: 'شریک — کسب‌وکار و قراردادها', inheritance: 'مدیر ارشد — ملکی و ارث' },
    lawyerBios: ['هجده سال در پرونده‌های خانواده. اول مذاکره، بعد دادرسی دقیق؛ هرگز آتش را تند نمی‌کند.', 'قراردادها را برای روزی می‌نویسد که اتفاق بیفتد. باور دارد ارزان‌ترین دعوا، همان است که رخ نمی‌دهد.', 'دست آرام پرونده‌های ارث و سند — قانون را همان‌طور توضیح می‌دهد که خانواده‌ها حرف می‌زنند.'],
    meetLabel: 'گفت‌وگو با', processLabel: 'روش کار ما', processTitle: 'مشاوره. برنامه. اقدام.',
    processSteps: [['مشاوره', 'جلسه‌ای با حق‌الزحمه ثابت، حضوری یا تلفنی. دفتر را با دانستن جای دقیق خود بیرون می‌روید — حتی اگر جواب «اقدام نکن» باشد.'], ['برنامه مکتوب', 'برنامه‌ای کوتاه و مکتوب: گزینه‌های واقع‌بینانه، شانس صادقانه و حق‌الزحمه دقیقِ هر مسیر.'], ['وکالت', 'یک وکیلِ مسئول پرونده را از اول تا آخر می‌برد و به زبان ساده گزارش می‌دهد.']],
    bookCta: 'جلسه اول را رزرو کنید',
    reviewsLabel: 'حرف موکل‌ها', reviewsTitle: 'نتیجه‌های آرام. قدردانی‌های بلند.', reviews: [['«گفتند شکایت نکن، بعد با مذاکره نتیجه‌ای گرفتند که از خودِ دادگاه بهتر بود. صادقانه و کمیاب.»', 'موکل سابق', 'اختلاف تجاری'], ['«از روز اول همه‌چیز مکتوب بود: حق‌الوکالت، برنامه، شانس. دقیقاً همان چیزی که یک خانوادهٔ مضطرب لازم دارد.»', 'موکل سابق', 'پرونده خانواده'], ['«اسناد ارث سال‌ها به‌هم‌ریخته بود. دو جلسه، یک برنامه شفاف و تمام شد.»', 'موکل سابق', 'ارث و وصیت']],
    faqLabel: 'قبل از جلسه اول', faqTitle: 'چند سؤال پرتکرار.', faqs: [['جلسه اول چقدر است؟', 'حق‌الزحمه ثابتی که هنگام رزرو اعلام می‌شود — در جلسه اول هیچ ساعتی و غافلگیری‌ای نیست. اگر نتوانیم کمکتان کنیم، همین را می‌گوییم و به جای درستی معرفی می‌کنیم.'], ['حق‌الوکالت بعدی چطور محاسبه می‌شود؟', 'قبل از شروع هر کار، مکتوب: جایی که کار قابل پیش‌بینی است حق‌الزحمه ثابت، جایی که نیست شرایط ساعتیِ شفاف. همیشه می‌دانید قدم بعدی چقدر هزینه دارد.'], ['می‌توانم به انگلیسی مشاوره بگیرم؟', 'بله. جلسه‌ها، پیش‌نویس‌ها و لوایح به فارسی و انگلیسی انجام می‌شود؛ مشاوره به هر دو زبان از قول‌های اولیه این مؤسسه است.'], ['این سایت مشاوره حقوقی است؟', 'نه. سایت فقط معرفی دفتر است. رابطه وکیل-موکل با قرارداد مکتوب پس از جلسه اول آغاز می‌شود؛ هیچ محتوایی در اینجا آن را تغییر نمی‌دهد.']],
    contactLabel: 'دفتر', contactTitle: 'شمال شهر،\nطبقهٔ چهارم.', contactText: 'ساختمان روبه‌روی ورودی پارک است. پلاک «اندیشه» را بزنید؛ پذیرش پیش از هر جلسه اول منتظر شماست.', address: 'برج ۴، خیابان ولیعصر، تهران (نشانی نمونه)', hours1: 'شنبه تا چهارشنبه ۹ تا ۱۸', hours2: 'پنجشنبه ۹ تا ۱۳ — جمعه تعطیل', phone: '+98 21 0000 0000', email: 'consult@andisheh-demo.example',
    bookLabel: 'رزرو مشاوره', bookTitle: 'جلسه اول را بخواهید.', bookDesc: 'حوزه و زمان دلخواه را بگویید. دفتر حق‌الزحمه ثابت و وقت را تلفنی تأیید می‌کند؛ آنلاین هیچ پرداختی انجام نمی‌شود.',
    area: 'حوزه حقوقی', lawyer: 'وکیل', anyLawyer: 'فرقی ندارد', date: 'تاریخ دلخواه', time: 'ساعت دلخواه', name: 'نام شما', phone: 'شماره تماس', note: 'چند کلمه درباره موضوع (اختیاری)', namePlaceholder: 'نام و نام خانوادگی', phonePlaceholder: '۰۹۱۲ ۰۰۰ ۰۰۰۰', notePlaceholder: 'خلاصه‌ای کوتاه — جزئیات برای جلسه مشاوره می‌ماند…', request: 'ارسال درخواست مشاوره', sending: 'در حال ارسال درخواست…', unconfigured: 'ارسال درخواست پس از اتصال این دفتر به جورچین فعال می‌شود. فعلاً می‌توانید حوزه‌ها را ببینید و سؤال‌هایتان را آماده کنید.', successTitle: 'درخواست شما به دفتر رسید.', successText: 'ممنون. دفتر برای اعلام حق‌الزحمه ثابت و هماهنگی وقت تماس می‌گیرد. تا آن زمان جلسه قطعی نیست.', done: 'خیلی خوب، ممنون', failure: 'ارسال درخواست ناموفق بود. لطفاً دوباره تلاش کنید.', selectDate: 'لطفاً امروز یا تاریخی در آینده انتخاب کنید.', close: 'بستن', language: 'تغییر زبان', openMenu: 'باز کردن منو', previous: 'نظر قبلی', next: 'نظر بعدی', back: 'بازگشت به بالا', footerTag: 'مشاورهٔ روان، حق‌الوکالت مکتوب.', footerNote: 'مؤسسه حقوقی اندیشه یک برند نمایشی است؛ پیش از انتشار وکیل‌ها، حوزه‌ها، حق‌الزحمه‌ها، نشانی و راه‌های تماس را جایگزین کنید. این سایت اطلاعات است، نه مشاوره حقوقی.', copyright: '© مؤسسه حقوقی اندیشه (قالب نمونه)', madeWith: 'با عشق ساخته شده',
  },
};

const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

export default function Home() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('andisheh-language') === 'fa' ? 'fa' : 'en'; } catch { return 'en'; } });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [review, setReview] = useState(0);
  const [selectedArea, setSelectedArea] = useState('Family & divorce');
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');
  const [success, setSuccess] = useState(false);
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  const fa = lang === 'fa';
  const t = copy[lang];
  const num = value => new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US').format(value);
  const today = new Date().toISOString().slice(0, 10);
  const navIds = ['practice', 'firm', 'counsel', 'kind-words', 'contact'];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    try { localStorage.setItem('andisheh-language', lang); } catch { /* storage is optional */ }
  }, [lang, fa]);

  function openBooking(area) {
    if (area) setSelectedArea(copy.en.areaNames[area]);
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
      await createEntity('consultationrequest', { name: String(values.get('name')), phone: String(values.get('phone')), practiceArea: String(values.get('practiceArea')), preferredDate, preferredTime: String(values.get('preferredTime')), note: String(values.get('note')), language: lang });
      setSuccess(true); form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t.failure);
    } finally { setPending(false); }
  }

  const langToggle = () => <button className="language-toggle" onClick={() => setLang(fa ? 'en' : 'fa')} aria-label={t.language}><Globe2 size={15}/><span className={!fa ? 'active' : ''}>EN</span><span className="lang-divider">/</span><span className={fa ? 'active' : ''}>فا</span></button>;

  const Brand = () => <a className="adp-brand" href="#top"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="currentColor" opacity=".12"/><path d="M32 14l16 8v10c0 9-6.5 16-16 18-9.5-2-16-9-16-18V22l16-8z" fill="none" stroke="currentColor" strokeWidth="2.6"/><circle cx="32" cy="30" r="3.4" fill="currentColor"/></svg><span className="brand-type">{fa ? 'اندیشه' : 'ANDISHEH'}<small>{fa ? 'مؤسسه حقوقی' : '& PARTNERS'}</small></span></a>;

  return <div className={`adp-site ${fa ? 'is-fa' : ''}`} id="top" dir={fa ? 'rtl' : 'ltr'}>
    <a className="skip-link" href="#practice">{t.areasLabel}</a>
    <div className="announcement">{t.announcement}</div>
    <header className="site-header wrap"><Brand/><nav className="desktop-nav" aria-label={fa ? 'منوی اصلی' : 'Main navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item}>{item}</a>)}</nav><div className="header-actions">{langToggle()}<button className="button button-small header-book" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={15}/></button><button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={t.openMenu} aria-expanded={mobileOpen}>{mobileOpen ? <X/> : <Menu/>}</button></div></header>
    {mobileOpen && <nav className="mobile-nav wrap" aria-label={fa ? 'منوی موبایل' : 'Mobile navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item} onClick={() => setMobileOpen(false)}>{item}</a>)}</nav>}

    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="little-line"/>{t.eyebrow}</p>
        <h1>{t.hero1} <em>{t.hero2}</em> {t.hero3}</h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-buttons"><button className="button" onClick={() => openBooking()}>{t.discover}<ArrowUpRight size={16}/></button><button className="text-link" onClick={() => document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth' })}>{t.explore}<ChevronRight size={15} className={fa ? 'flip-rtl' : ''}/></button></div>
        <div className="hero-social-proof"><div className="tiny-stars">★★★★★<small>{t.rating}</small></div></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo"><img src={image('hero')} alt={fa ? 'کتابخانه دفتر وکالت اندیشه' : 'The Andisheh office library'}/><div className="photo-shade"/><p className="photo-caption"><span>{fa ? 'کتابخانه دفتر' : 'THE OFFICE'}</span><span>{fa ? 'تهران' : 'TEHRAN'}</span></p></div>
        <div className="hero-seal"><ShieldCheck aria-hidden="true"/><span>{t.since}</span></div>
        <div className="floating-note"><span className="note-icon"><FileText size={18}/></span><div><small>{t.loved}</small><p>{t.floating}</p></div></div>
        <p className="scroll-cue"><span>↓</span>{t.scroll}</p>
      </div>
    </section>

    <div className="promise-band"><div className="promise-inner wrap">{t.promises.map((promise, i) => <div key={promise}>{promise}<span className="promise-star">§</span></div>)}</div></div>

    <section className="section wrap" id="practice">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.areasLabel}</p><h2>{t.areasTitle}</h2></div><p className="section-intro">{t.areasIntro}</p></div>
      <div className="area-grid">{areas.map(area => <article className="area-card" key={area.key}>
        <span className="area-icon"><area.icon size={22}/></span>
        <h3>{t.areaNames[area.key]}</h3>
        <p>{t.areaDescriptions[area.key]}</p>
        <button className="text-link" onClick={() => openBooking(area.key)}>{t.book}<ArrowUpRight size={14}/></button>
      </article>)}</div>
    </section>

    <section className="firm-section" id="firm"><div className="firm-inner wrap">
      <div className="firm-photos"><figure><img src={image('meeting')} alt={fa ? 'اتاق جلسات دفتر' : 'The firm meeting room'}/></figure><figure><img src={image('desk')} alt={fa ? 'میز کار وکیل' : 'A lawyer’s desk'}/></figure></div>
      <div className="firm-copy"><p className="eyebrow"><span className="little-line"/>{t.firmLabel}</p><h2>{t.firmTitle.split('\n').map(line => <span key={line} className="story-line">{line}</span>)}</h2><p>{t.firmText}</p><p>{t.firmText2}</p><div className="firm-stats"><div className="stat"><strong>{num(18)}</strong><span>{t.stat1}</span></div><div className="stat"><strong>{num(900)}</strong><span>{t.stat2}</span></div><div className="stat"><strong>{num(2)}</strong><span>{t.stat3}</span></div></div></div>
    </div></section>

    <section className="section wrap" id="counsel">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.counselLabel}</p><h2>{t.counselTitle}</h2></div><p className="section-intro">{t.counselIntro}</p></div>
      <div className="lawyer-grid">{lawyers.map((lawyer, i) => <article className="lawyer-card" key={lawyer.initials}>
        <span className="lawyer-avatar" aria-hidden="true">{lawyer.initials}</span>
        <h3>{t.lawyerNames[i]}</h3>
        <p className="lawyer-role">{t.lawyerRoles[lawyer.area]}</p>
        <p className="lawyer-bio">{t.lawyerBios[i]}</p>
        <button className="text-link" onClick={() => openBooking(lawyer.area)}>{t.meetLabel} {t.lawyerNames[i]}<ArrowUpRight size={14}/></button>
      </article>)}</div>
    </section>

    <section className="process-section"><div className="process-inner wrap">
      <div className="process-copy"><p className="eyebrow"><span className="little-line"/>{t.processLabel}</p><h2>{t.processTitle}</h2><button className="button" onClick={() => openBooking()}>{t.bookCta}<ArrowUpRight size={16}/></button></div>
      <div className="process-steps">{t.processSteps.map(([title, text], i) => <div className="process-step" key={title}><span className="step-number">{num(i + 1)}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
    </div></section>

    <section className="reviews-section" id="kind-words"><div className="wrap review-content"><ScrollText aria-hidden="true"/><p className="eyebrow">{t.reviewsLabel}</p><h2>{t.reviewsTitle}</h2><div className="review-stars" aria-label="5 stars">★★★★★</div><blockquote key={`${lang}-${review}`}>{t.reviews[review][0]}</blockquote><p className="review-author">{t.reviews[review][1]}<span>—</span><small>{t.reviews[review][2]}</small></p><div className="review-controls"><button onClick={() => setReview((review + 2) % 3)} aria-label={t.previous}><ChevronLeft size={18}/></button><div>{t.reviews.map((_, i) => <button key={i} className={i === review ? 'selected' : ''} onClick={() => setReview(i)} aria-label={`${fa ? 'نظر' : 'Review'} ${i + 1}`} aria-pressed={i === review}/>)}</div><button onClick={() => setReview((review + 1) % 3)} aria-label={t.next}><ChevronRight size={18}/></button></div></div></section>

    <section className="section wrap faq-section">
      <div><p className="eyebrow"><span className="little-line"/>{t.faqLabel}</p><h2>{t.faqTitle}</h2><img className="faq-photo" src={image('library')} alt="" aria-hidden="true"/></div>
      <div>{t.faqs.map(([question, answer], i) => <div className={`faq-item ${faqOpen === i ? 'expanded' : ''}`} key={question}><h3><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}>{question}<ChevronRight size={16} className={fa ? 'flip-rtl' : ''}/></button></h3>{faqOpen === i && <div><p>{answer}</p></div>}</div>)}</div>
    </section>

    <section className="contact-section" id="contact"><div className="contact-inner wrap">
      <div><p className="eyebrow">{t.contactLabel}</p><h2>{t.contactTitle.split('\n').map(line => <span key={line} className="story-line">{line}</span>)}</h2><p>{t.contactText}</p><button className="button button-light" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={16}/></button></div>
      <div className="contact-info">
        <div className="contact-info-row"><MapPin size={19}/><div><h3>{fa ? 'نشانی' : 'ADDRESS'}</h3><p>{t.address}</p></div></div>
        <div className="contact-info-row"><Clock3 size={19}/><div><h3>{fa ? 'ساعات' : 'HOURS'}</h3><p>{t.hours1}<br/>{t.hours2}</p></div></div>
        <div className="contact-info-row"><Phone size={19}/><div><h3>{fa ? 'تماس' : 'CONTACT'}</h3><p dir="ltr">{t.phone}</p><p dir="ltr"><Mail size={13}/> {t.email}</p></div></div>
      </div>
    </div></section>

    <footer className="site-footer wrap"><div className="footer-top"><Brand/><p>{t.footerTag}<small>{t.footerNote}</small></p><a className="text-link" href="#top">{t.back}<span>↑</span></a></div><div className="footer-bottom"><p>{t.copyright}</p><span>{t.madeWith} <Landmark size={11}/></span>{langToggle()}</div></footer>

    <Dialog.Root open={bookingOpen} onOpenChange={setBookingOpen}><Dialog.Portal><Dialog.Overlay className="adp-overlay"/><Dialog.Content className="adp-dialog booking-dialog" dir={fa ? 'rtl' : 'ltr'}>
      <Dialog.Close className="dialog-close" aria-label={t.close}><X size={22}/></Dialog.Close>
      {success ? <div className="success-state"><div><Check size={30}/></div><Dialog.Title>{t.successTitle}</Dialog.Title><Dialog.Description>{t.successText}</Dialog.Description><button className="button" onClick={() => setBookingOpen(false)}>{t.done}<ShieldCheck size={17}/></button></div> : <>
        <p className="eyebrow">{t.bookLabel}</p>
        <Dialog.Title>{t.bookTitle}</Dialog.Title>
        <Dialog.Description>{t.bookDesc}</Dialog.Description>
        <form onSubmit={submit} className="booking-form">
          <div className="form-row"><label>{t.area}<select name="practiceArea" value={selectedArea} onChange={e => setSelectedArea(e.target.value)}>{areas.map(area => <option key={area.key} value={copy.en.areaNames[area.key]}>{t.areaNames[area.key]}</option>)}</select></label><label>{t.lawyer}<select name="lawyer" defaultValue="any"><option value="any">{t.anyLawyer}</option>{lawyers.map((lawyer, i) => <option key={lawyer.initials} value={copy.en.lawyerNames[i]}>{t.lawyerNames[i]}</option>)}</select></label></div>
          <div className="form-row"><label>{t.date}<input type="date" name="preferredDate" required min={today}/></label><label>{t.time}<select name="preferredTime" defaultValue="10:00">{timeSlots.map(slot => <option key={slot}>{slot}</option>)}</select></label></div>
          <div className="form-row"><label>{t.name}<input name="name" autoComplete="name" required maxLength={120} placeholder={t.namePlaceholder}/></label><label>{t.phone}<input name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" required minLength={7} maxLength={30} placeholder={t.phonePlaceholder}/></label></div>
          <label>{t.note}<textarea name="note" rows={3} maxLength={2000} placeholder={t.notePlaceholder}/></label>
          {!configured && <p className="form-notice"><ShieldCheck size={17}/>{t.unconfigured}</p>}
          <p role="status" className="form-error">{status}</p>
          <button className="button" disabled={!configured || pending} type="submit">{pending ? t.sending : t.request}<CalendarDays size={17}/></button>
        </form>
      </>}
    </Dialog.Content></Dialog.Portal></Dialog.Root>
  </div>;
}
