import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Clock3, Compass, Globe2, Mail, Map, MapPin, Menu, Moon, Mountain, Phone, ShieldCheck, Sparkles, TreePine, Users, Waves, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { createEntity } from '@/api/joorchin';
import { image } from '@/lib/images';
import '@/styles/travel.css';

const tours = [
  { key: 'desert', price: 12000000, days: 4, group: 12, icon: Moon },
  { key: 'forest', price: 8500000, days: 3, group: 10, icon: TreePine },
  { key: 'island', price: 15000000, days: 5, group: 14, icon: Waves },
];

const gallery = [
  { key: 'teahouse', en: 'A teahouse evening', fa: 'شبِ چای‌خانه' },
  { key: 'desert', en: 'Camp under the stars', fa: 'کمپ زیر ستاره‌ها' },
  { key: 'island', en: 'Hormuz coastline', fa: 'ساحل هرمز' },
  { key: 'forest', en: 'The fog walk', fa: 'پیاده‌روی در مه' },
];

const copy = {
  en: {
    announcement: 'Small groups, licensed guides, transparent prices.', discover: 'Plan my trip',
    nav: ['Tours', 'How it works', 'Gallery', 'About us', 'Contact'], book: 'Plan my trip',
    eyebrow: 'SAFARNAMEH JOURNEYS — SLOW TRAVELS ACROSS IRAN', hero1: 'Journeys that', hero2: 'become', hero3: 'stories.',
    intro: 'A small travel house for unhurried journeys: deserts, forests, and coasts, in groups small enough to learn everyone’s name before the first tea stop.', explore: 'See the tours',
    loved: 'Travellers who come back.', rating: '4.9 / 5 from our travellers', scroll: 'HOW A TRIP WORKS',
    floating: 'Next departures fill slowly, then all at once.', since: 'GUIDING SINCE 2017',
    promises: ['Groups of 8 to 14, never more', 'Licensed local guides', 'Transparent, all-in pricing', 'Persian & English on every trip'],
    toursLabel: 'UPCOMING TOURS', toursTitle: 'Three journeys, told slowly.', toursIntro: 'Fixed departures for small groups. Every itinerary is walked and slept in by us first — the hotels, the food, the roads.', day: 'days', from: 'From', group: 'group of', viewTour: 'View tour',
    tourNames: { desert: 'Lut Desert Crossing', forest: 'Hyrcanian Forest Trail', island: 'Hormuz Colour Ride' },
    tourDescriptions: { desert: 'Four days across the hottest place on earth — sunset dunes, a night at a desert camp, and stars you have never seen.', forest: 'Three slow days under the last rainforests of the world — fog walks, village breakfasts, and tea by waterfalls.', island: 'Five days of colour on Hormuz — rainbow valleys, wooden boats, and the quiet of the Persian Gulf.' },
    tourIncludes: { desert: '4×4 convoy, camp night, all breakfasts & dinners', forest: 'Forest lodges, guided walks, breakfasts & village dinners', island: 'Coastal stays, boat day, breakfasts & seafood dinners' },
    detailDays: 'Days', detailGroup: 'Group size', requestTour: 'Request this tour', close: 'Close',
    howLabel: 'HOW IT WORKS', howTitle: 'Request. Plan. Travel.',
    howSteps: [['Pick a tour', 'Choose the journey and a departure date that suits you — two minutes, no account.'], ['We call and plan', 'Within one working day we confirm the group, answer questions, and agree the details.'], ['Travel, then retell', 'Small group, licensed guide, everything organised. You come home with a story worth retelling.']],
    cta: 'Request your place now',
    storyLabel: 'ABOUT SAFARNAMEH', storyTitle: 'We kept the “small”\non purpose.', storyText: 'Safarnameh means travelogue — a book of journeys. We started in 2017 with one van, six friends, and the desert. The friends still travel with us, and so do their friends.', storyText2: 'We keep groups small so a journey stays personal: one licensed guide, one driver you know by name, and time to actually be somewhere before moving on.', stat1: 'TOURS RUN', stat2: 'YEARS GUIDING', stat3: 'TRAVELLERS HOSTED',
    galleryLabel: 'THE GALLERY', galleryTitle: 'Moments from the road.', viewPhoto: 'View photo',
    reviewsLabel: 'KIND WORDS FROM TRAVELLERS', reviewsTitle: 'Stories we helped start.', reviews: [['“Four days in the desert and nobody looked at a screen. The camp night alone was worth the whole trip.”', 'Arash', 'Lut Desert Crossing'], ['“Our guide knew every plant by name and every grandmother by first name. The forest felt like home.”', 'Maryam', 'Hyrcanian Forest Trail'], ['“Hormuz with this team was pure colour. Small group, no rush, and the best fish of my life.”', 'Karim', 'Hormuz Colour Ride']],
    faqLabel: 'BEFORE YOU BOOK', faqTitle: 'A few things travellers ask.', faqs: [['How big are the groups?', 'Eight to fourteen travellers, never more. Small groups move easier, eat better, and actually meet the places they pass through.'], ['What is included?', 'Transport from the meeting point, stays, breakfasts and the meals listed per tour, permits, and your licensed guide. Flights to the meeting point and personal spending are yours.'], ['How does booking work?', 'Send a request with your date and group size. We call within one working day, confirm places, and a deposit secures them. A request is not a confirmed booking.'], ['Do guides speak English?', 'Yes. Every departure runs with a licensed guide who guides in Persian and English, and our office answers in both.']],
    contactLabel: 'TALK TO A HUMAN', contactTitle: 'A small office,\na kettle on.', contactText: 'Call, write, or drop by for tea. We would rather answer one honest question than send you ten brochures.', address: 'Unit 3, No. 21, Navvab Street, Tehran (demo address)', hours1: 'Saturday–Wednesday 09:00–18:00', hours2: 'Thursday 09:00–13:00 — Friday on the road', phone: '+98 21 0000 0000', email: 'hello@safarnameh-demo.example',
    bookLabel: 'REQUEST YOUR PLACE', bookTitle: 'Ask for your journey.', bookDesc: 'Tell us which tour and when. We call you back to confirm places and details — nothing is charged online.',
    tour: 'Tour', anyTour: 'No preference', depart: 'Preferred departure', travellers: 'Travellers', name: 'Your name', phone: 'Phone number', note: 'Anything we should know? (optional)', namePlaceholder: 'First and last name', phonePlaceholder: '+98 912 000 0000', notePlaceholder: 'Group members, diet, or what you want from the trip…', request: 'Request my place', sending: 'Sending your request…', unconfigured: 'Tour requests will be available when this travel house is connected to Joorchin. You can still explore the tours and dream a little.', successTitle: 'Your request is on the road.', successText: 'Thank you. Our team will contact you within one working day to confirm places and details. Your booking is not confirmed until then.', done: 'Lovely, thank you', failure: 'We couldn’t send your request. Please try again.', selectDate: 'Please choose today or a future date.', language: 'Change language', openMenu: 'Open navigation', previous: 'Previous review', next: 'Next review', back: 'Back to top', footerTag: 'Slow journeys, honest prices.', footerNote: 'Safarnameh is a demonstration brand — replace the itineraries, prices, address, and contacts before publishing.', copyright: '© Safarnameh Journeys (demo template)', madeWith: 'MADE WITH CARE',
  },
  fa: {
    announcement: 'گروه‌های کوچک، راهنمای مجاز، قیمت شفاف.', discover: 'برنامه سفرم',
    nav: ['تورها', 'چطور کار می‌کند', 'گالری', 'دربارهٔ ما', 'تماس'], book: 'برنامه سفرم',
    eyebrow: 'سفرنامه — سفرهای آرام در ایران', hero1: 'سفرهایی که', hero2: 'قصه', hero3: 'می‌شوند.',
    intro: 'خانه‌ای کوچک برای سفرهای بی‌عجله: کویر، جنگل و ساحل؛ در گروه‌هایی که قبل از اولین چای، اسم همه را بلدید.', explore: 'دیدن تورها',
    loved: 'مسافرهایی که برمی‌گردند.', rating: '۴٫۹ از ۵ از نظر مسافرها', scroll: 'سفر چطور انجام می‌شود',
    floating: 'ظرفیت‌ها آرام پر می‌شوند، بعد یک‌شبه تمام.', since: 'راهنما از سال ۱۳۹۶',
    promises: ['گروه‌های ۸ تا ۱۴ نفره، نه بیشتر', 'راهنمای محلیِ مجاز', 'قیمت شفاف و کامل', 'فارسی و انگلیسی در همهٔ سفرها'],
    toursLabel: 'تورهای پیشِ‌رو', toursTitle: 'سه سفر، با حوصله.', toursIntro: 'حرکت‌های ثابت برای گروه‌های کوچک. هر برنامه را اول خودمان رفته‌ایم و خوابیده‌ایم؛ هتل‌ها، غذاها و جاده‌ها را.', day: 'روز', from: 'از', group: 'گروه', viewTour: 'جزئیات تور',
    tourNames: { desert: 'گذر از کویر لوت', forest: 'مسیر جنگل‌های هیرکانی', island: 'رنگ‌بازی هرمز' },
    tourDescriptions: { desert: 'چهار روز گذر از گرم‌ترین نقطهٔ زمین — غروب میان تپه‌ها، شبی در کمپ کویر و ستاره‌هایی که هرگز ندیده‌اید.', forest: 'سه روز آرام زیر آخرین جنگل‌های بارانی جهان — پیاده‌روی در مه، صبحانهٔ روستایی و چای کنار آبشار.', island: 'پنج روز رنگ در هرمز — دره‌های رنگین‌کمانی، لنج‌های چوبی و آرامش خلیج فارس.' },
    tourIncludes: { desert: 'کاروان خودروهای چهارچرخ، شب کمپ، همهٔ صبحانه‌ها و شام‌ها', forest: 'اقامتگاه‌های جنگلی، پیاده‌روی با راهنما، صبحانه‌ها و شام‌های روستایی', island: 'اقامت ساحلی، روز قایق، صبحانه‌ها و شام‌های دریایی' },
    detailDays: 'روز', detailGroup: 'ظرفیت گروه', requestTour: 'درخواست همین تور', close: 'بستن',
    howLabel: 'چطور کار می‌کند', howTitle: 'درخواست. برنامه. سفر.',
    howSteps: [['تور را انتخاب کنید', 'سفر و تاریخ حرکت مناسب را انتخاب کنید — دو دقیقه، بدون ثبت‌نام.'], ['تماس و برنامه‌ریزی', 'تا یک روز کاری ظرفیت را قطعی می‌کنیم، سؤال‌ها را پاسخ می‌دهیم و جزئیات را هماهنگ می‌کنیم.'], ['سفر، بعد روایت', 'گروه کوچک، راهنمای مجاز، همه‌چیز سازمان‌یافته. با قصه‌ای به خانه برمی‌گردید که قابل تعریف است.']],
    cta: 'همین حالا جا رزرو کنید',
    storyLabel: 'دربارهٔ سفرنامه', storyTitle: '«کوچک بودن» را\nعمداً نگه داشتیم.', storyText: 'سفرنامه یعنی کتابِ سفرها. سال ۱۳۹۶ با یک ون، شش دوست و یک کویر شروع شد. دوست‌ها هنوز با ما سفر می‌کنند — و دوستانشان هم.', storyText2: 'گروه‌ها را کوچک نگه می‌داریم تا سفر شخصی بماند: یک راهنمای مجاز، یک راننده که اسمش را بلدید، و وقتی کافی تا واقعاً جایی باشید قبل از رفتن.', stat1: 'تور انجام‌شده', stat2: 'سال راهنمایی', stat3: 'مسافر میزبان',
    galleryLabel: 'گالری', galleryTitle: 'لحظه‌های جاده.', viewPhoto: 'نمایش عکس',
    reviewsLabel: 'حرف‌های مسافرها', reviewsTitle: 'قصه‌هایی که شروعشان کردیم.', reviews: [['«چهار روز در کویر و هیچ‌کس سراغ گوشی نرفت. فقط شب کمپ، برای کل سفر کافی بود.»', 'آرش', 'گذر از کویر لوت'], ['«راهنمایمان اسم هر گیاه و اسم هر مادربزرگ را بلد بود. جنگل شبیه خانه بود.»', 'مریم', 'مسیر جنگل‌های هیرکانی'], ['«هرمز با این تیم فقط رنگ بود. گروه کوچک، بدون عجله و بهترین ماهی عمرم.»', 'کریم', 'رنگ‌بازی هرمز']],
    faqLabel: 'قبل از رزرو', faqTitle: 'چند سؤال پرتکرار.', faqs: [['گروه‌ها چند نفرند؟', 'هشت تا چهارده نفر، نه بیشتر. گروه کوچک راحت‌تر حرکت می‌کند، بهتر غذا می‌خورد و واقعاً با جاهایی که از آن‌ها می‌گذرد رابطه برقرار می‌کند.'], ['چه چیزهایی داخل نرخ است؟', 'حمل از محل قرار، اقامت، صبحانه‌ها و وعده‌های اعلام‌شدهٔ هر تور، مجوزها و راهنمای مجاز. بلیت تا محل قرار و خرج شخصی با خودتان است.'], ['رزرو چطور انجام می‌شود؟', 'با تاریخ و تعداد نفرات درخواست بدهید. تا یک روز کاری تماس می‌گیریم، ظرفیت را قطعی می‌کنیم و با بیعانه جاها ذخیره می‌شود. تا آن زمان درخواست رزرو قطعی نیست.'], ['راهنماها انگلیسی بلدند؟', 'بله. هر حرکت با راهنمای مجازی همراه است که به فارسی و انگلیسی راهنمایی می‌کند و دفتر ما هم به هر دو زبان پاسخ می‌دهد.']],
    contactLabel: 'با یک انسان حرف بزنید', contactTitle: 'دفتری کوچک،\nکتری روی اجاق.', contactText: 'تماس بگیرید، بنویسید یا برای چای بیایید. یک پاسخ صادقانه را ترجیح می‌دهیم به ده کاتالوگ.', address: 'خیابان نواب، پلاک ۲۱، واحد ۳، تهران (نشانی نمونه)', hours1: 'شنبه تا چهارشنبه ۹ تا ۱۸', hours2: 'پنجشنبه ۹ تا ۱۳ — جمعه در جاده', phone: '+98 21 0000 0000', email: 'hello@safarnameh-demo.example',
    bookLabel: 'درخواست جای شما', bookTitle: 'سفرتان را بخواهید.', bookDesc: 'بگویید کدام تور و چه زمانی. برای قطعی‌کردن ظرفیت و جزئیات تماس می‌گیریم؛ آنلاین هیچ پرداختی انجام نمی‌شود.',
    tour: 'تور', anyTour: 'فرقی ندارد', depart: 'تاریخ حرکت دلخواه', travellers: 'تعداد مسافر', name: 'نام شما', phone: 'شماره تماس', note: 'نکته‌ای هست که بدانیم؟ (اختیاری)', namePlaceholder: 'نام و نام خانوادگی', phonePlaceholder: '۰۹۱۲ ۰۰۰ ۰۰۰۰', notePlaceholder: 'همسفران، رژیم غذایی یا انتظار شما از سفر…', request: 'ارسال درخواست', sending: 'در حال ارسال درخواست…', unconfigured: 'ارسال درخواست پس از اتصال این خانهٔ سفر به جورچین فعال می‌شود. فعلاً می‌توانید تورها را ببینید و کمی رؤیا کنید.', successTitle: 'درخواست شما راهی جاده شد.', successText: 'ممنون. تا یک روز کاری برای قطعی‌کردن ظرفیت و جزئیات با شما تماس می‌گیریم. تا آن زمان رزرو قطعی نیست.', done: 'عالیه، ممنون', failure: 'ارسال درخواست ناموفق بود. لطفاً دوباره تلاش کنید.', selectDate: 'لطفاً امروز یا تاریخی در آینده انتخاب کنید.', language: 'تغییر زبان', openMenu: 'باز کردن منو', previous: 'نظر قبلی', next: 'نظر بعدی', back: 'بازگشت به بالا', footerTag: 'سفرهای آرام، قیمت‌های صادقانه.', footerNote: 'سفرنامه یک برند نمایشی است؛ پیش از انتشار برنامه‌ها، نرخ‌ها، نشانی و راه‌های تماس را جایگزین کنید.', copyright: '© سفرنامه (قالب نمونه)', madeWith: 'با عشق ساخته شده',
  },
};

const tourKeys = ['desert', 'forest', 'island'];

export default function Home() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('safarnameh-language') === 'fa' ? 'fa' : 'en'; } catch { return 'en'; } });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [detailTour, setDetailTour] = useState(null);
  const [lightbox, setLightbox] = useState(-1);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [review, setReview] = useState(0);
  const [selectedTour, setSelectedTour] = useState('desert');
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');
  const [success, setSuccess] = useState(false);
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  const fa = lang === 'fa';
  const t = copy[lang];
  const num = value => new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US').format(value);
  const today = new Date().toISOString().slice(0, 10);
  const navIds = ['tours', 'how', 'gallery', 'about', 'contact'];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    try { localStorage.setItem('safarnameh-language', lang); } catch { /* storage is optional */ }
  }, [lang, fa]);

  function openBooking(tourKey) {
    if (tourKey) setSelectedTour(tourKey);
    setDetailTour(null);
    setSuccess(false);
    setStatus('');
    setBookingOpen(true);
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const departDate = String(values.get('departDate'));
    if (!departDate || departDate < today) { setStatus(t.selectDate); return; }
    setStatus('');
    setPending(true);
    try {
      await createEntity('bookingrequest', { name: String(values.get('name')), phone: String(values.get('phone')), tour: String(values.get('tour')), departDate, travellers: String(values.get('travellers')), note: String(values.get('note')), language: lang });
      setSuccess(true); form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t.failure);
    } finally { setPending(false); }
  }

  const langToggle = () => <button className="language-toggle" onClick={() => setLang(fa ? 'en' : 'fa')} aria-label={t.language}><Globe2 size={15}/><span className={!fa ? 'active' : ''}>EN</span><span className="lang-divider">/</span><span className={fa ? 'active' : ''}>فا</span></button>;

  const Brand = () => <a className="sfn-brand" href="#top"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="currentColor" opacity=".12"/><path d="M10 44c6-10 14-16 22-16s16 6 22 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/><circle cx="32" cy="18" r="6" fill="currentColor"/><path d="M20 50h24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity=".6"/></svg><span className="brand-type">{fa ? 'سفرنامه' : 'SAFARNAMEH'}<small>{fa ? 'خانهٔ سفرهای آرام' : 'SLOW JOURNEYS'}</small></span></a>;

  return <div className={`sfn-site ${fa ? 'is-fa' : ''}`} id="top" dir={fa ? 'rtl' : 'ltr'}>
    <a className="skip-link" href="#tours">{t.toursLabel}</a>
    <div className="announcement">{t.announcement}</div>
    <header className="site-header wrap"><Brand/><nav className="desktop-nav" aria-label={fa ? 'منوی اصلی' : 'Main navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item}>{item}</a>)}</nav><div className="header-actions">{langToggle()}<button className="button button-small header-book" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={15}/></button><button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={t.openMenu} aria-expanded={mobileOpen}>{mobileOpen ? <X/> : <Menu/>}</button></div></header>
    {mobileOpen && <nav className="mobile-nav wrap" aria-label={fa ? 'منوی موبایل' : 'Mobile navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item} onClick={() => setMobileOpen(false)}>{item}</a>)}</nav>}

    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="little-line"/><Compass size={13}/>{t.eyebrow}</p>
        <h1>{t.hero1} <em>{t.hero2}</em> {t.hero3}</h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-buttons"><button className="button" onClick={() => openBooking()}>{t.discover}<ArrowUpRight size={16}/></button><button className="text-link" onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}>{t.explore}<ChevronRight size={15} className={fa ? 'flip-rtl' : ''}/></button></div>
        <div className="hero-social-proof"><div className="tiny-stars">★★★★★<small>{t.rating}</small></div></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo"><img src={image('hero')} alt={fa ? 'کاروان در کویر هنگام غروب' : 'Caravan crossing the desert at dusk'}/><div className="photo-shade"/><p className="photo-caption"><span>{fa ? 'کویر لوت' : 'LUT DESERT'}</span><span>{fa ? 'غروب' : 'DUSK'}</span></p></div>
        <div className="hero-seal"><Sparkles aria-hidden="true"/><span>{t.since}</span></div>
        <div className="floating-note"><span className="note-icon"><Map size={18}/></span><div><small>{t.loved}</small><p>{t.floating}</p></div></div>
        <p className="scroll-cue"><span>↓</span>{t.scroll}</p>
      </div>
    </section>

    <div className="promise-band"><div className="promise-inner wrap">{t.promises.map((promise, i) => <div key={promise}>{promise}<span className="promise-star">✦</span></div>)}</div></div>

    <section className="section wrap" id="tours">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.toursLabel}</p><h2>{t.toursTitle}</h2></div><p className="section-intro">{t.toursIntro}</p></div>
      <div className="tour-grid">{tourKeys.map((key, i) => <article className="tour-card" key={key}>
        <button className="tour-image" onClick={() => setDetailTour(i)} aria-label={`${t.viewTour} — ${t.tourNames[key]}`}><img src={image(key)} alt={t.tourNames[key]}/><span className="tour-days"><Clock3 size={13}/>{num(tours[i].days)} {t.day}</span><span className="image-arrow"><ArrowUpRight size={15}/></span></button>
        <div className="tour-body"><h3>{t.tourNames[key]}</h3><p>{t.tourDescriptions[key]}</p><div className="tour-foot"><p>{t.from} <strong>{num(tours[i].price)}</strong> <small>{fa ? 'تومان' : 'toman'}</small></p><button className="text-link" onClick={() => setDetailTour(i)}>{t.viewTour}<ArrowUpRight size={14}/></button></div></div>
      </article>)}</div>
    </section>

    <section className="how-section" id="how"><div className="how-inner wrap">
      <div className="how-copy"><p className="eyebrow"><span className="little-line"/>{t.howLabel}</p><h2>{t.howTitle}</h2><button className="button" onClick={() => openBooking()}>{t.cta}<ArrowUpRight size={16}/></button></div>
      <div className="how-steps">{t.howSteps.map(([title, text], i) => <div className="how-step" key={title}><span className="step-number">{num(i + 1)}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
    </div></section>

    <section className="section wrap story-section" id="about">
      <div className="story-copy"><p className="eyebrow"><span className="little-line"/>{t.storyLabel}</p><h2>{t.storyTitle.split('\n').map(line => <span key={line} className="story-line">{line}</span>)}</h2><p>{t.storyText}</p><p>{t.storyText2}</p><button className="text-link" onClick={() => openBooking()}>{t.discover}<ArrowUpRight size={14}/></button></div>
      <div className="story-stats"><div className="stat"><strong>{num(180)}</strong><span>{t.stat1}</span></div><div className="stat"><strong>{num(9)}</strong><span>{t.stat2}</span></div><div className="stat"><strong>{num(2400)}</strong><span>{t.stat3}</span></div></div>
    </section>

    <section className="section wrap" id="gallery">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.galleryLabel}</p><h2>{t.galleryTitle}</h2></div></div>
      <div className="gallery-grid">{gallery.map((photo, i) => <button className={`gallery-item gallery-${i}`} key={photo.key} onClick={() => setLightbox(i)} aria-label={t.viewPhoto}><img src={image(photo.key)} alt={fa ? photo.fa : photo.en}/><span><ArrowUpRight size={16}/></span></button>)}</div>
    </section>

    <section className="reviews-section" id="kind-words"><div className="wrap review-content"><Compass aria-hidden="true"/><p className="eyebrow">{t.reviewsLabel}</p><h2>{t.reviewsTitle}</h2><div className="review-stars" aria-label="5 stars">★★★★★</div><blockquote key={`${lang}-${review}`}>{t.reviews[review][0]}</blockquote><p className="review-author">{t.reviews[review][1]}<span>—</span><small>{t.reviews[review][2]}</small></p><div className="review-controls"><button onClick={() => setReview((review + 2) % 3)} aria-label={t.previous}><ChevronLeft size={18}/></button><div>{t.reviews.map((_, i) => <button key={i} className={i === review ? 'selected' : ''} onClick={() => setReview(i)} aria-label={`${fa ? 'نظر' : 'Review'} ${i + 1}`} aria-pressed={i === review}/>)}</div><button onClick={() => setReview((review + 1) % 3)} aria-label={t.next}><ChevronRight size={18}/></button></div></div></section>

    <section className="section wrap faq-section">
      <div><p className="eyebrow"><span className="little-line"/>{t.faqLabel}</p><h2>{t.faqTitle}</h2><MapPin className="faq-flower" aria-hidden="true"/></div>
      <div>{t.faqs.map(([question, answer], i) => <div className={`faq-item ${faqOpen === i ? 'expanded' : ''}`} key={question}><h3><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}>{question}<ChevronRight size={16} className={fa ? 'flip-rtl' : ''}/></button></h3>{faqOpen === i && <div><p>{answer}</p></div>}</div>)}</div>
    </section>

    <section className="contact-section" id="contact"><div className="contact-inner wrap">
      <div><p className="eyebrow">{t.contactLabel}</p><h2>{t.contactTitle.split('\n').map(line => <span key={line} className="story-line">{line}</span>)}</h2><p>{t.contactText}</p><button className="button button-light" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={16}/></button></div>
      <div className="contact-info">
        <div className="contact-info-row"><MapPin size={19}/><div><h3>{fa ? 'دفتر' : 'OFFICE'}</h3><p>{t.address}</p></div></div>
        <div className="contact-info-row"><Clock3 size={19}/><div><h3>{fa ? 'ساعات' : 'HOURS'}</h3><p>{t.hours1}<br/>{t.hours2}</p></div></div>
        <div className="contact-info-row"><Phone size={19}/><div><h3>{fa ? 'تماس' : 'CONTACT'}</h3><p dir="ltr">{t.phone}</p><p dir="ltr"><Mail size={13}/> {t.email}</p></div></div>
      </div>
    </div></section>

    <footer className="site-footer wrap"><div className="footer-top"><Brand/><p>{t.footerTag}<small>{t.footerNote}</small></p><a className="text-link" href="#top">{t.back}<span>↑</span></a></div><div className="footer-bottom"><p>{t.copyright}</p><span>{t.madeWith} <Mountain size={11}/></span>{langToggle()}</div></footer>

    <Dialog.Root open={detailTour !== null} onOpenChange={open => { if (!open) setDetailTour(null); }}>
      {detailTour !== null && (() => { const tour = tours[detailTour]; const key = tourKeys[detailTour]; const TourIcon = tour.icon; return <Dialog.Portal><Dialog.Overlay className="sfn-overlay"/><Dialog.Content className="sfn-dialog tour-dialog" dir={fa ? 'rtl' : 'ltr'}>
        <Dialog.Close className="dialog-close" aria-label={t.close}><X size={22}/></Dialog.Close>
        <div className="tour-dialog-photo"><img src={image(key)} alt={t.tourNames[key]}/></div>
        <p className="eyebrow"><TourIcon size={13}/>{t.tourNames[key]}</p>
        <Dialog.Title>{t.tourNames[key]}</Dialog.Title>
        <Dialog.Description>{t.tourDescriptions[key]}</Dialog.Description>
        <p className="tour-include-note"><ShieldCheck size={15}/>{t.tourIncludes[key]}</p>
        <div className="tour-dialog-meta"><span><Clock3 size={15}/>{t.detailDays}: {num(tour.days)}</span><span><Users size={15}/>{t.detailGroup}: {num(tour.group)}</span><span><Sparkles size={15}/>{t.from} {num(tour.price)} <small>{fa ? 'تومان' : 'toman'}</small></span></div>
        <button className="button" onClick={() => openBooking(key)}>{t.requestTour}<ArrowUpRight size={16}/></button>
      </Dialog.Content></Dialog.Portal>; })()}
    </Dialog.Root>

    <Dialog.Root open={bookingOpen} onOpenChange={setBookingOpen}><Dialog.Portal><Dialog.Overlay className="sfn-overlay"/><Dialog.Content className="sfn-dialog booking-dialog" dir={fa ? 'rtl' : 'ltr'}>
      <Dialog.Close className="dialog-close" aria-label={t.close}><X size={22}/></Dialog.Close>
      {success ? <div className="success-state"><div><Check size={30}/></div><Dialog.Title>{t.successTitle}</Dialog.Title><Dialog.Description>{t.successText}</Dialog.Description><button className="button" onClick={() => setBookingOpen(false)}>{t.done}<Sparkles size={17}/></button></div> : <>
        <p className="eyebrow">{t.bookLabel}</p>
        <Dialog.Title>{t.bookTitle}</Dialog.Title>
        <Dialog.Description>{t.bookDesc}</Dialog.Description>
        <form onSubmit={submit} className="booking-form">
          <div className="form-row"><label>{t.tour}<select name="tour" value={selectedTour} onChange={e => setSelectedTour(e.target.value)}>{tourKeys.map(key => <option key={key} value={copy.en.tourNames[key]}>{t.tourNames[key]}</option>)}</select></label><label>{t.travellers}<select name="travellers" defaultValue="2">{[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={String(n)}>{num(n)}</option>)}</select></label></div>
          <div className="form-row"><label>{t.depart}<input type="date" name="departDate" required min={today}/></label><label>{t.phone}<input name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" required minLength={7} maxLength={30} placeholder={t.phonePlaceholder}/></label></div>
          <label>{t.name}<input name="name" autoComplete="name" required maxLength={120} placeholder={t.namePlaceholder}/></label>
          <label>{t.note}<textarea name="note" rows={3} maxLength={2000} placeholder={t.notePlaceholder}/></label>
          {!configured && <p className="form-notice"><ShieldCheck size={17}/>{t.unconfigured}</p>}
          <p role="status" className="form-error">{status}</p>
          <button className="button" disabled={!configured || pending} type="submit">{pending ? t.sending : t.request}<Compass size={17}/></button>
        </form>
      </>}
    </Dialog.Content></Dialog.Portal></Dialog.Root>

    <Dialog.Root open={lightbox >= 0} onOpenChange={open => { if (!open) setLightbox(-1); }}>
      {lightbox >= 0 && <Dialog.Portal><Dialog.Overlay className="sfn-overlay lightbox-overlay"/><Dialog.Content className="sfn-lightbox" dir={fa ? 'rtl' : 'ltr'}>
        <img src={image(gallery[lightbox].key)} alt={fa ? gallery[lightbox].fa : gallery[lightbox].en}/>
        <Dialog.Title className="lightbox-title">{fa ? gallery[lightbox].fa : gallery[lightbox].en}</Dialog.Title>
        <Dialog.Close className="lightbox-close" aria-label={t.close}><X size={22}/></Dialog.Close>
        <div className="lightbox-controls"><button onClick={() => setLightbox((lightbox + 3) % 4)} aria-label={t.previous}><ChevronLeft size={18}/></button><p>{num(lightbox + 1)} / {num(4)}</p><button onClick={() => setLightbox((lightbox + 1) % 4)} aria-label={t.next}><ChevronRight size={18}/></button></div>
      </Dialog.Content></Dialog.Portal>}
    </Dialog.Root>
  </div>;
}
