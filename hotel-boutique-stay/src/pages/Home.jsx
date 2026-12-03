import { useEffect, useState } from 'react';
import { ArrowUpRight, Bath, BedDouble, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, Coffee, Flower2, Globe2, KeyRound, Leaf, Mail, MapPin, Menu, Phone, ShieldCheck, Sparkles, Users, Wifi, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { createEntity } from '@/api/joorchin';
import { image } from '@/lib/images';
import '@/styles/hotel.css';

const rooms = [
  { key: 'garden', price: 4200000, area: '24', view: 'garden', images: ['garden'], amenities: ['wifi', 'bath', 'tea', 'breakfast'] },
  { key: 'terrace', price: 6800000, area: '36', view: 'rooftop', images: ['terrace'], amenities: ['wifi', 'bath', 'tea', 'breakfast', 'terrace'] },
  { key: 'courtyard', price: 3900000, area: '22', view: 'courtyard', images: ['courtyard'], amenities: ['wifi', 'tea', 'breakfast'] },
];

const gallery = [
  { key: 'hero', en: 'The courtyard at dusk', fa: 'حیاط هنگام غروب' },
  { key: 'tea', en: 'The tea house corner', fa: 'گوشه چای‌خانه' },
  { key: 'breakfast', en: 'Breakfast from the oven', fa: 'صبحانه از تنور' },
  { key: 'courtyard', en: 'A courtyard room', fa: 'اتاق رو به حیاط' },
];

const copy = {
  en: {
    announcement: 'A small house in the city, kept the old way.', discover: 'Plan your stay',
    nav: ['Rooms', 'The tea house', 'Gallery', 'Our story', 'Visit us'], book: 'Book a stay',
    eyebrow: 'SARAY BOUTIQUE HOTEL — AN OLD HOUSE, TEN ROOMS', hero1: 'Stay in a', hero2: 'house that', hero3: 'remembers.',
    intro: 'A restored courtyard house in the old quarter. Ten quiet rooms, a tea house under the pomegranate trees, and breakfast from the oven at dawn.', explore: 'See the rooms',
    loved: 'Guests keep coming back.', rating: '4.8 / 5 from our guests', scroll: 'SCROLL INTO THE COURTYARD',
    floating: 'Welcome. Your room is ready.', since: 'A RESTORED HOUSE, WELCOMING SINCE 2019',
    promises: ['Ten rooms, one quiet house', 'Breakfast baked at dawn', 'Tea under the pomegranate trees', 'Honest guidance to the old city'],
    roomsLabel: 'ROOMS & SUITES', roomsTitle: 'Pick the room that slows you down.', roomsIntro: 'Three kinds of rooms around one courtyard. Handmade textiles, local art, and a kettle that is never cold.', night: 'a night', perNight: 'From', viewRoom: 'View room',
    roomNames: { garden: 'Garden Room', terrace: 'Terrace Suite', courtyard: 'Courtyard Room' },
    roomViews: { garden: 'OPENS TO THE GARDEN', terrace: 'PRIVATE ROOFTOP TERRACE', courtyard: 'ARCHED WINDOW OVER THE COURTYARD' },
    roomDescriptions: { garden: 'A calm ground-floor room that opens straight onto the garden. Terracotta tones, a wide bed, and birds instead of traffic.', terrace: 'Our largest room, under the roof. A private terrace with the whole city at dusk, a low daybed, and kilim underfoot.', courtyard: 'A bright room with a tall arched window over the courtyard fountain. Listen to the water and sleep like the house does.' },
    amenities: { wifi: 'Fast wifi', bath: 'Rain shower', tea: 'Tea set & saffron', breakfast: 'Breakfast included', terrace: 'Private terrace' },
    detailGuests: 'Sleeps', detailArea: 'm²', requestRoom: 'Request this room', close: 'Close',
    diningLabel: 'THE TEA HOUSE', diningTitle: 'Tea at four. Bread at eight.', diningText: 'Under the pomegranate trees, the tea house pours saffron tea all afternoon. In the morning, the oven turns out barbari bread, feta, herbs, and dates — breakfast eaten slowly, the way it should be.', diningNote: 'Tea house open to guests all day; the neighbourhood joins us on Fridays.', dining1: 'Saffron tea & dates', dining2: 'Barbari bread from the oven', dining3: 'Herbs, feta & pomegranate',
    storyLabel: 'A LITTLE ABOUT SARAY', storyTitle: 'Saray means house.\nOurs took two years to wake up.', storyText: 'We found a crumbling courtyard house in the old quarter and spent two years waking it up — fixing the brickwork, keeping the arches, planting pomegranates where there was concrete.', storyText2: 'Saray is small on purpose. Ten rooms means we know your name, your tea, and which window you like at sunrise.', rooms10: 'TEN QUIET ROOMS', years: 'YEARS OF WAKING THE HOUSE UP', trees: 'POMEGRANATE TREES IN THE YARD',
    galleryLabel: 'THE GALLERY', galleryTitle: 'The house, unhurried.', viewPhoto: 'View photo',
    reviewsLabel: 'KIND WORDS FROM OUR GUESTS', reviewsTitle: 'Guests who slept well.', reviews: [['“The quietest sleep I have had in years. Breakfast under the trees felt like visiting family.”', 'Leila', 'stayed in the Garden Room'], ['“The terrace at dusk is worth the trip alone. The team’s tips sent us to places no app knew.”', 'Daniel', 'stayed in the Terrace Suite'], ['“A house with a memory. The tea, the bread, the fountain — everything unhurried.”', 'Mahtab', 'stayed in the Courtyard Room']],
    faqLabel: 'BEFORE YOUR STAY', faqTitle: 'A few things guests ask.', faqs: [['How do I request a stay?', 'Choose “Book a stay”, pick your room, dates, and guests, then send the request. Our team will contact you to confirm availability and price. A request is not a confirmed reservation.'], ['Is breakfast included?', 'Yes. Every rate includes breakfast from the oven — barbari bread, feta, fresh herbs, dates, and as much tea as you can drink.'], ['Can you help with the rest of the trip?', 'Happily. Tell us what you like in the note field and we will send honest suggestions for the old city — the ones we give friends, not the ones apps sell.'], ['Do you welcome guests in Persian and English?', 'Yes. The whole team welcomes you in both Persian and English, in person and in every message.']],
    visitLabel: 'FIND THE HOUSE', visitTitle: 'An old quarter,\na green door.', visitText: 'The green door is between the bakery and the carpet shop. Ring the bell — someone always answers.', address: 'No. 12, Saray Alley, Old Quarter, Tehran (demo address)', hours1: 'Check-in from 14:00 — check-out until 12:00', hours2: 'Tea house 08:00–22:00, breakfast until 11:00', phone: '+98 21 0000 0000', email: 'stay@saray-demo.example',
    bookLabel: 'YOUR STAY AT SARAY', bookTitle: 'Ask for your room.', bookDesc: 'Tell us when you would like to stay. We will confirm availability by phone — nothing is charged online.',
    room: 'Your room', anyRoom: 'No preference', checkIn: 'Check-in', checkOut: 'Check-out', guests: 'Guests', name: 'Your name', phone: 'Phone number', note: 'Anything we should know? (optional)', namePlaceholder: 'First and last name', phonePlaceholder: '+98 912 000 0000', notePlaceholder: 'Arrival time, dietary needs, or what brings you to the city…', request: 'Request my stay', sending: 'Sending your request…', unconfigured: 'Stay requests will be available when this house is connected to Joorchin. You can still explore the rooms and plan your visit.', successTitle: 'Your request is on its way.', successText: 'Thank you. Our team will contact you to confirm your dates, room, and price. Your reservation is not confirmed until then.', done: 'Lovely, thank you', failure: 'We couldn’t send your request. Please try again.', selectDates: 'Please choose a valid date range.', language: 'Change language', openMenu: 'Open navigation', previous: 'Previous review', next: 'Next review', back: 'Back to top', footerTag: 'A small house, kept the old way.', footerNote: 'Saray is a demonstration brand — replace the address, prices, and contacts before publishing.', copyright: '© Saray Boutique Hotel (demo template)', madeWith: 'MADE WITH CARE',
  },
  fa: {
    announcement: 'خانه‌ای کوچک در دل شهر، به سبک قدیم.', discover: 'برنامه‌ریزی اقامت',
    nav: ['اتاق‌ها', 'چای‌خانه', 'گالری', 'قصهٔ ما', 'راه رسیدن'], book: 'درخواست اقامت',
    eyebrow: 'هتل بوتیک سرای — خانه‌ای قدیمی، ده اتاق', hero1: 'در خانه‌ای بمانید که', hero2: 'خاطره', hero3: 'دارد.',
    intro: 'یک خانه حیاط‌دارِ مرمت‌شده در محلهٔ قدیم. ده اتاق آرام، چای‌خانه‌ای زیر درخت‌های انار، و صبحانه‌ای از تنورِ سحر.', explore: 'دیدن اتاق‌ها',
    loved: 'مهمان‌ها برمی‌گردند.', rating: '۴٫۸ از ۵ از نظر میهمان‌ها', scroll: 'به سمت حیاط اسکرول کنید',
    floating: 'خوش آمدید. اتاقتان آماده است.', since: 'خانه‌ای مرمت‌شده، از ۱۳۹۸ میزبان',
    promises: ['ده اتاق، یک خانهٔ آرام', 'صبحانه از تنورِ سحر', 'چای زیر درخت‌های انار', 'راهنمای صادقِ محلهٔ قدیم'],
    roomsLabel: 'اتاق‌ها و سوئیت‌ها', roomsTitle: 'اتاقی انتخاب کنید که آرامتان کند.', roomsIntro: 'سه نوع اتاق دور یک حیاط. منسوجات دست‌باف، هنر محلی و کتری‌ای که سرد نمی‌شود.', night: 'هر شب', perNight: 'از', viewRoom: 'جزئیات اتاق',
    roomNames: { garden: 'اتاق باغ', terrace: 'سوئیت تراس', courtyard: 'اتاق حیاط' },
    roomViews: { garden: 'رو به باغ', terrace: 'تراس خصوصی روی پشت‌بام', courtyard: 'پنجرهٔ قوسی رو به حیاط' },
    roomDescriptions: { garden: 'اتاقی آرام در همکف که درش باز می‌شود به باغ. رنگ‌های خاکی، تخت پهن و صدای پرنده‌ها به‌جای ماشین‌ها.', terrace: 'بزرگ‌ترین اتاق ما، زیر شیروانی. تراس خصوصی با نمای شهر در غروب، تخت‌خوابِ روزانه و گلیم زیر پا.', courtyard: 'اتاقی روشن با پنجرهٔ قوسیِ بلند رو به فوارهٔ حیاط. صدای آب را گوش کنید و مثل خودِ خانه بخوابید.' },
    amenities: { wifi: 'وای‌فای پرسرعت', bath: 'دوش آب گرم', tea: 'چای و زعفران', breakfast: 'صبحانه دارد', terrace: 'تراس خصوصی' },
    detailGuests: 'ظرفیت', detailArea: 'متر', requestRoom: 'درخواست همین اتاق', close: 'بستن',
    diningLabel: 'چای‌خانه', diningTitle: 'چای ساعت چهار. نان ساعت هشت.', diningText: 'زیر درخت‌های انار، چای‌خانه تا عصر چای زعفران دم می‌کند. صبح‌ها تنور نان بربری می‌دهد؛ با پنیر، سبزی و خرما — صبحانه‌ای که باید آرام خورده شود.', diningNote: 'چای‌خانه تمام روز برای میهمان‌ها باز است؛ جمعه‌ها همسایه‌ها هم می‌آیند.', dining1: 'چای زعفران و خرما', dining2: 'نان بربری از تنور', dining3: 'سبزی، پنیر و انار',
    storyLabel: 'کمی دربارهٔ سرای', storyTitle: 'سرای یعنی خانه.\nمالِ ما دو سال بیدار شد.', storyText: 'خانه‌ای فرسوده در محلهٔ قدیم پیدا کردیم و دو سال وقت گذاشتیم تا بیدار شود — دیوار چینی، حفظ قوس‌ها و کاشتن انارها جای بتن.', storyText2: 'سرای عمداً کوچک است. ده اتاق یعنی اسم‌تان را می‌دانیم، چایتان را می‌دانیم و می‌دانیم کدام پنجره را صبح‌ها بیشتر دوست دارید.', rooms10: 'ده اتاق آرام', years: 'سال بیدار کردنِ خانه', trees: 'درخت انار در حیاط',
    galleryLabel: 'گالری', galleryTitle: 'خانه، بی‌عجله.', viewPhoto: 'نمایش عکس',
    reviewsLabel: 'حرف‌های میهمان‌ها', reviewsTitle: 'میهمان‌هایی که خوب خوابیدند.', reviews: [['«چند سال بود این‌قدر آرام نخوابیده بودم. صبحانه زیر درخت‌ها شبیه مهمانی خانواده بود.»', 'لیلا', 'اتاق باغ'], ['«غروبِ تراس تنها کافی است که سفر را می‌ارزد. راهنمایی تیم به جاهایی بردمان که هیچ اپلیکیشنی بلد نبود.»', 'دانیال', 'سوئیت تراس'], ['«خانه‌ای با حافظه. چای، نان، فواره — همه‌چیز بی‌عجله.»', 'مهتاب', 'اتاق حیاط']],
    faqLabel: 'قبل از اقامت', faqTitle: 'چند سؤال پرتکرار.', faqs: [['چطور درخواست اقامت بدهم؟', 'از «درخواست اقامت» اتاق، تاریخ‌ها و تعداد میهمان را انتخاب و ارسال کنید. برای هماهنگی و قطعی‌کردن، با شما تماس می‌گیریم. تا تأیید ما، درخواست رزرو قطعی نیست.'], ['صبحانه داخل نرخ است؟', 'بله. همهٔ نرخ‌ها صبحانه از تنور را هم دارند؛ بربری، پنیر، سبزی تازه، خرما و چای بی‌نهایت.'], ['برای ادامهٔ سفر کمک می‌کنید؟', 'با کمال میل. در یادداشت بنویسید چه می‌پسندید تا پیشنهادهای صادقانهٔ محلهٔ قدیم را بفرستیم؛ همان‌هایی که به دوستان می‌گوییم، نه آن‌هایی که اپلیکیشن‌ها می‌فروشند.'], ['مهمان‌ها با فارسی و انگلیسی راحت‌اند؟', 'بله. تیم ما حضوری و در همهٔ پیام‌ها به فارسی و انگلیسی در خدمت‌تان است.']],
    visitLabel: 'راه رسیدن', visitTitle: 'محلهٔ قدیم،\nیک درِ سبز.', visitText: 'درِ سبز بین نانوایی و قالبی‌فروشی است. زنگ را بزنید؛ همیشه یکی جواب می‌دهد.', address: 'کوچهٔ سرای، محلهٔ قدیم، تهران (نشانی نمونه)', hours1: 'پذیرش از ۱۴:۰۰ — تخلیه تا ۱۲:۰۰', hours2: 'چای‌خانه ۸ تا ۲۲، صبحانه تا ۱۱', phone: '+98 21 0000 0000', email: 'stay@saray-demo.example',
    bookLabel: 'اقامت در سرای', bookTitle: 'اتاق‌تان را بخواهید.', bookDesc: 'بگویید چه زمانی می‌خواهید بمانید. برای قطعی‌کردن تلفنی تماس می‌گیریم؛ آنلاین هیچ پرداختی انجام نمی‌شود.',
    room: 'اتاق دلخواه', anyRoom: 'فرقی ندارد', checkIn: 'تاریخ ورود', checkOut: 'تاریخ خروج', guests: 'تعداد میهمان', name: 'نام شما', phone: 'شماره تماس', note: 'نکته‌ای هست که بدانیم؟ (اختیاری)', namePlaceholder: 'نام و نام خانوادگی', phonePlaceholder: '۰۹۱۲ ۰۰۰ ۰۰۰۰', notePlaceholder: 'ساعت رسیدن، رژیم غذایی یا دلیل سفرتان…', request: 'ارسال درخواست اقامت', sending: 'در حال ارسال درخواست…', unconfigured: 'ارسال درخواست پس از اتصال این خانه به جورچین فعال می‌شود. فعلاً می‌توانید اتاق‌ها را ببینید و سفرتان را برنامه‌ریزی کنید.', successTitle: 'درخواست شما راهی شد.', successText: 'ممنون. برای قطعی‌کردن تاریخ‌ها، اتاق و نرخ با شما تماس می‌گیریم. تا آن زمان رزرو قطعی نیست.', done: 'عالیه، ممنون', failure: 'ارسال درخواست ناموفق بود. لطفاً دوباره تلاش کنید.', selectDates: 'لطفاً بازهٔ تاریخِ درستی انتخاب کنید.', language: 'تغییر زبان', openMenu: 'باز کردن منو', previous: 'نظر قبلی', next: 'نظر بعدی', back: 'بازگشت به بالا', footerTag: 'خانه‌ای کوچک، به سبک قدیم.', footerNote: 'سرای یک برند نمایشی است؛ پیش از انتشار نشانی، نرخ‌ها و راه‌های تماس را جایگزین کنید.', copyright: '© هتل بوتیک سرای (قالب نمونه)', madeWith: 'با عشق ساخته شده',
  },
};

const roomKeys = ['garden', 'terrace', 'courtyard'];

export default function Home() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('saray-language') === 'fa' ? 'fa' : 'en'; } catch { return 'en'; } });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [detailRoom, setDetailRoom] = useState(null);
  const [lightbox, setLightbox] = useState(-1);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [review, setReview] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState('garden');
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState('');
  const [success, setSuccess] = useState(false);
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  const fa = lang === 'fa';
  const t = copy[lang];
  const num = value => new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US').format(value);
  const today = new Date().toISOString().slice(0, 10);
  const navIds = ['rooms', 'tea-house', 'gallery', 'story', 'visit'];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = fa ? 'rtl' : 'ltr';
    try { localStorage.setItem('saray-language', lang); } catch { /* storage is optional */ }
  }, [lang, fa]);

  function openBooking(room) {
    if (room) setSelectedRoom(room);
    setDetailRoom(null);
    setSuccess(false);
    setStatus('');
    setBookingOpen(true);
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const checkIn = String(values.get('checkIn'));
    const checkOut = String(values.get('checkOut'));
    if (!checkIn || !checkOut || checkOut <= checkIn) { setStatus(t.selectDates); return; }
    setStatus('');
    setPending(true);
    try {
      await createEntity('stayrequest', { name: String(values.get('name')), phone: String(values.get('phone')), room: String(values.get('room')), checkIn, checkOut, guests: String(values.get('guests')), note: String(values.get('note')), language: lang });
      setSuccess(true); form.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t.failure);
    } finally { setPending(false); }
  }

  const langToggle = () => <button className="language-toggle" onClick={() => setLang(fa ? 'en' : 'fa')} aria-label={t.language}><Globe2 size={15}/><span className={!fa ? 'active' : ''}>EN</span><span className="lang-divider">/</span><span className={fa ? 'active' : ''}>فا</span></button>;

  const Brand = () => <a className="saray-brand" href="#top"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="currentColor" opacity=".12"/><path d="M32 12c7 0 13 5 13 12v22H19V24c0-7 6-12 13-12z" fill="none" stroke="currentColor" strokeWidth="2.6"/><path d="M24 46V30c0-4.4 3.6-8 8-8s8 3.6 8 8v16" fill="none" stroke="currentColor" strokeWidth="1.6"/><circle cx="32" cy="34" r="3.2" fill="currentColor"/></svg><span className="brand-type">{fa ? 'سرای' : 'SARAY'}<small>{fa ? 'هتل بوتیک' : 'BOUTIQUE HOTEL'}</small></span></a>;

  return <div className={`saray-site ${fa ? 'is-fa' : ''}`} id="top" dir={fa ? 'rtl' : 'ltr'}>
    <a className="skip-link" href="#rooms">{t.roomsLabel}</a>
    <div className="announcement">{t.announcement}</div>
    <header className="site-header wrap"><Brand/><nav className="desktop-nav" aria-label={fa ? 'منوی اصلی' : 'Main navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item}>{item}</a>)}</nav><div className="header-actions">{langToggle()}<button className="button button-small header-book" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={15}/></button><button className="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={t.openMenu} aria-expanded={mobileOpen}>{mobileOpen ? <X/> : <Menu/>}</button></div></header>
    {mobileOpen && <nav className="mobile-nav wrap" aria-label={fa ? 'منوی موبایل' : 'Mobile navigation'}>{t.nav.map((item, i) => <a href={`#${navIds[i]}`} key={item} onClick={() => setMobileOpen(false)}>{item}</a>)}</nav>}

    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="little-line"/>{t.eyebrow}</p>
        <h1>{t.hero1} <em>{t.hero2}</em> {t.hero3}</h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-buttons"><button className="button" onClick={() => openBooking()}>{t.discover}<ArrowUpRight size={16}/></button><button className="text-link" onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })}>{t.explore}<ChevronRight size={15} className={fa ? 'flip-rtl' : ''}/></button></div>
        <div className="hero-social-proof"><div className="tiny-stars">★★★★★<small>{t.rating}</small></div></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo"><img src={image('hero')} alt={fa ? 'حیاط هتل سرای هنگام غروب' : 'Saray’s courtyard at dusk'}/><div className="photo-shade"/><p className="photo-caption"><span>{fa ? 'حیاط مرکزی' : 'THE COURTYARD'}</span><span>{fa ? 'محلهٔ قدیم' : 'OLD QUARTER'}</span></p></div>
        <div className="hero-seal"><Flower2 aria-hidden="true"/><span>{t.since}</span></div>
        <div className="floating-note"><span className="note-icon"><Coffee size={18}/></span><div><small>{t.loved}</small><p>{t.floating}</p></div></div>
        <p className="scroll-cue"><span>↓</span>{t.scroll}</p>
      </div>
    </section>

    <div className="promise-band"><div className="promise-inner wrap">{t.promises.map((promise, i) => <div key={promise}>{promise}<span className="promise-star">✦</span></div>)}</div></div>

    <section className="section wrap" id="rooms">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.roomsLabel}</p><h2>{t.roomsTitle}</h2></div><p className="section-intro">{t.roomsIntro}</p></div>
      <div className="room-grid">{roomKeys.map((key, i) => <article className="room-card" key={key}>
        <button className="room-image" onClick={() => setDetailRoom(i)} aria-label={`${t.viewRoom} — ${t.roomNames[key]}`}><img src={image(key)} alt={t.roomNames[key]}/><span className="room-view">{t.roomViews[key]}</span><span className="image-arrow"><ArrowUpRight size={15}/></span></button>
        <div className="room-body"><h3>{t.roomNames[key]}</h3><p>{t.roomDescriptions[key]}</p><div className="room-foot"><p>{t.perNight} <strong>{num(rooms[i].price)}</strong> <small>{t.night}</small></p><button className="text-link" onClick={() => setDetailRoom(i)}>{t.viewRoom}<ArrowUpRight size={14}/></button></div></div>
      </article>)}</div>
    </section>

    <section className="dining-section" id="tea-house"><div className="dining-inner wrap">
      <div className="dining-copy"><p className="eyebrow"><span className="little-line"/>{t.diningLabel}</p><h2>{t.diningTitle}</h2><p>{t.diningText}</p><ul className="dining-list">{[t.dining1, t.dining2, t.dining3].map(item => <li key={item}><Coffee size={15}/>{item}</li>)}</ul><p className="dining-note">{t.diningNote}</p></div>
      <div className="dining-photos"><figure><img src={image('tea')} alt={fa ? 'گوشه چای‌خانه' : 'The tea house corner'}/></figure><figure><img src={image('breakfast')} alt={fa ? 'صبحانه سرای' : 'Breakfast at Saray'}/></figure></div>
    </div></section>

    <section className="section wrap story-section" id="story">
      <div className="story-copy"><p className="eyebrow"><span className="little-line"/>{t.storyLabel}</p><h2>{t.storyTitle.split('\n').map((line, i) => <span key={line} className="story-line">{line}</span>)}</h2><p>{t.storyText}</p><p>{t.storyText2}</p><button className="text-link" onClick={() => openBooking()}>{t.discover}<ArrowUpRight size={14}/></button></div>
      <div className="story-stats"><div className="stat"><strong>{num(10)}</strong><span>{t.rooms10}</span></div><div className="stat"><strong>{num(2)}</strong><span>{t.years}</span></div><div className="stat"><strong>{num(4)}</strong><span>{t.trees}</span></div></div>
    </section>

    <section className="section wrap" id="gallery">
      <div className="section-heading"><div><p className="eyebrow"><span className="little-line"/>{t.galleryLabel}</p><h2>{t.galleryTitle}</h2></div></div>
      <div className="gallery-grid">{gallery.map((photo, i) => <button className={`gallery-item gallery-${i}`} key={photo.key} onClick={() => setLightbox(i)} aria-label={t.viewPhoto}><img src={image(photo.key)} alt={fa ? photo.fa : photo.en}/><span><ArrowUpRight size={16}/></span></button>)}</div>
    </section>

    <section className="reviews-section" id="kind-words"><div className="wrap review-content"><Flower2 aria-hidden="true"/><p className="eyebrow">{t.reviewsLabel}</p><h2>{t.reviewsTitle}</h2><div className="review-stars" aria-label="5 stars">★★★★★</div><blockquote key={`${lang}-${review}`}>{t.reviews[review][0]}</blockquote><p className="review-author">{t.reviews[review][1]}<span>—</span><small>{t.reviews[review][2]}</small></p><div className="review-controls"><button onClick={() => setReview((review + 2) % 3)} aria-label={t.previous}><ChevronLeft size={18}/></button><div>{t.reviews.map((_, i) => <button key={i} className={i === review ? 'selected' : ''} onClick={() => setReview(i)} aria-label={`${fa ? 'نظر' : 'Review'} ${i + 1}`} aria-pressed={i === review}/>)}</div><button onClick={() => setReview((review + 1) % 3)} aria-label={t.next}><ChevronRight size={18}/></button></div></div></section>

    <section className="section wrap faq-section">
      <div><p className="eyebrow"><span className="little-line"/>{t.faqLabel}</p><h2>{t.faqTitle}</h2><Flower2 className="faq-flower" aria-hidden="true"/></div>
      <div>{t.faqs.map(([question, answer], i) => <div className={`faq-item ${faqOpen === i ? 'expanded' : ''}`} key={question}><h3><button onClick={() => setFaqOpen(faqOpen === i ? -1 : i)} aria-expanded={faqOpen === i}>{question}<ChevronRight size={16} className={fa ? 'flip-rtl' : ''}/></button></h3>{faqOpen === i && <div><p>{answer}</p></div>}</div>)}</div>
    </section>

    <section className="visit-section" id="visit"><div className="visit-inner wrap">
      <div><p className="eyebrow">{t.visitLabel}</p><h2>{t.visitTitle.split('\n').map(line => <span key={line} className="story-line">{line}</span>)}</h2><p>{t.visitText}</p><button className="button button-light" onClick={() => openBooking()}>{t.book}<ArrowUpRight size={16}/></button></div>
      <div className="visit-info">
        <div className="visit-info-row"><MapPin size={19}/><div><h3>{fa ? 'نشانی' : 'ADDRESS'}</h3><p>{t.address}</p></div></div>
        <div className="visit-info-row"><Clock3 size={19}/><div><h3>{fa ? 'ساعات' : 'HOURS'}</h3><p>{t.hours1}<br/>{t.hours2}</p></div></div>
        <div className="visit-info-row"><Phone size={19}/><div><h3>{fa ? 'تماس' : 'CONTACT'}</h3><p dir="ltr">{t.phone}</p><p dir="ltr"><Mail size={13}/> {t.email}</p></div></div>
      </div>
    </div></section>

    <footer className="site-footer wrap"><div className="footer-top"><Brand/><p>{t.footerTag}<small>{t.footerNote}</small></p><a className="text-link" href="#top">{t.back}<span>↑</span></a></div><div className="footer-bottom"><p>{t.copyright}</p><span>{t.madeWith} <Sparkles size={11}/></span>{langToggle()}</div></footer>

    <Dialog.Root open={detailRoom !== null} onOpenChange={open => { if (!open) setDetailRoom(null); }}>
      {detailRoom !== null && (() => { const room = rooms[detailRoom]; const key = roomKeys[detailRoom]; return <Dialog.Portal><Dialog.Overlay className="saray-overlay"/><Dialog.Content className="saray-dialog room-dialog" dir={fa ? 'rtl' : 'ltr'}>
        <Dialog.Close className="dialog-close" aria-label={t.close}><X size={22}/></Dialog.Close>
        <div className="room-dialog-photo"><img src={image(room.images[0])} alt={t.roomNames[key]}/></div>
        <p className="eyebrow">{t.roomViews[key]}</p>
        <Dialog.Title>{t.roomNames[key]}</Dialog.Title>
        <Dialog.Description>{t.roomDescriptions[key]}</Dialog.Description>
        <ul className="amenity-list">{room.amenities.map(a => <li key={a}>{a === 'bath' ? <Bath size={15}/> : a === 'wifi' ? <Wifi size={15}/> : a === 'terrace' ? <Leaf size={15}/> : <Coffee size={15}/>}{t.amenities[a]}</li>)}</ul>
        <div className="room-dialog-meta"><span><Users size={15}/>{t.detailGuests}: {num(key === 'terrace' ? 3 : 2)}</span><span><BedDouble size={15}/>{num(room.area)} {t.detailArea}</span><span><CalendarDays size={15}/>{t.perNight} {num(room.price)} <small>{t.night}</small></span></div>
        <button className="button" onClick={() => openBooking(key)}>{t.requestRoom}<ArrowUpRight size={16}/></button>
      </Dialog.Content></Dialog.Portal>; })()}
    </Dialog.Root>

    <Dialog.Root open={bookingOpen} onOpenChange={setBookingOpen}><Dialog.Portal><Dialog.Overlay className="saray-overlay"/><Dialog.Content className="saray-dialog booking-dialog" dir={fa ? 'rtl' : 'ltr'}>
      <Dialog.Close className="dialog-close" aria-label={t.close}><X size={22}/></Dialog.Close>
      {success ? <div className="success-state"><div><Check size={30}/></div><Dialog.Title>{t.successTitle}</Dialog.Title><Dialog.Description>{t.successText}</Dialog.Description><button className="button" onClick={() => setBookingOpen(false)}>{t.done}<Sparkles size={17}/></button></div> : <>
        <p className="eyebrow">{t.bookLabel}</p>
        <Dialog.Title>{t.bookTitle}</Dialog.Title>
        <Dialog.Description>{t.bookDesc}</Dialog.Description>
        <form onSubmit={submit} className="booking-form">
          <label>{t.room}<select name="room" value={selectedRoom} onChange={e => setSelectedRoom(e.target.value)}>{roomKeys.map(key => <option key={key} value={copy.en.roomNames[key]}>{t.roomNames[key]}</option>)}</select></label>
          <div className="form-row"><label>{t.checkIn}<input type="date" name="checkIn" required min={today}/></label><label>{t.checkOut}<input type="date" name="checkOut" required min={today}/></label></div>
          <div className="form-row"><label>{t.guests}<select name="guests" defaultValue="2">{[1, 2, 3, 4].map(n => <option key={n} value={String(n)}>{num(n)}</option>)}</select></label><label>{t.phone}<input name="phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" required minLength={7} maxLength={30} placeholder={t.phonePlaceholder}/></label></div>
          <label>{t.name}<input name="name" autoComplete="name" required maxLength={120} placeholder={t.namePlaceholder}/></label>
          <label>{t.note}<textarea name="note" rows={3} maxLength={2000} placeholder={t.notePlaceholder}/></label>
          {!configured && <p className="form-notice"><ShieldCheck size={17}/>{t.unconfigured}</p>}
          <p role="status" className="form-error">{status}</p>
          <button className="button" disabled={!configured || pending} type="submit">{pending ? t.sending : t.request}<KeyRound size={17}/></button>
        </form>
      </>}
    </Dialog.Content></Dialog.Portal></Dialog.Root>

    <Dialog.Root open={lightbox >= 0} onOpenChange={open => { if (!open) setLightbox(-1); }}>
      {lightbox >= 0 && <Dialog.Portal><Dialog.Overlay className="saray-overlay lightbox-overlay"/><Dialog.Content className="saray-lightbox" dir={fa ? 'rtl' : 'ltr'}>
        <img src={image(gallery[lightbox].key)} alt={fa ? gallery[lightbox].fa : gallery[lightbox].en}/>
        <Dialog.Title className="lightbox-title">{fa ? gallery[lightbox].fa : gallery[lightbox].en}</Dialog.Title>
        <Dialog.Close className="lightbox-close" aria-label={t.close}><X size={22}/></Dialog.Close>
        <div className="lightbox-controls"><button onClick={() => setLightbox((lightbox + 3) % 4)} aria-label={t.previous}><ChevronLeft size={18}/></button><p>{num(lightbox + 1)} / {num(4)}</p><button onClick={() => setLightbox((lightbox + 1) % 4)} aria-label={t.next}><ChevronRight size={18}/></button></div>
      </Dialog.Content></Dialog.Portal>}
    </Dialog.Root>
  </div>;
}
