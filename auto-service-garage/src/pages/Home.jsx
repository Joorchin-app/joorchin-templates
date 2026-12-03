import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Wrench,
  ShieldCheck,
  Clock3,
  Check,
  Menu,
  X,
  MapPin,
  Languages,
  Gauge,
  Disc3,
  CircleDot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createEntity } from "@/api/joorchin";
import { image } from "@/lib/images";
import {
  services,
  timeWindows,
  localDay,
  submitAppointment,
} from "@/lib/appointments";
import "@/styles/garage.css";

const icons = [Wrench, Disc3, Gauge, CircleDot];
const copy = {
  en: {
    brand: "MILEMARK",
    descriptor: "INDEPENDENT AUTO CARE",
    demo: "DEMO GARAGE · EXAMPLE SERVICES & PRICES",
    nav: ["Services", "Our approach", "Repair journey", "Visit us"],
    request: "Request a visit",
    menu: "Toggle navigation",
    language: "Choose language",
    eyebrow: "GOOD PEOPLE. GOOD WORK. NO GUESSWORK.",
    title: "A little care.\nA lot more miles.",
    intro:
      "Your everyday car deserves an honest garage. Straightforward diagnostics, clear estimates, and a conversation before a wrench turns.",
    explore: "Explore our services",
    heroAlt:
      "A dark station wagon in a bright independent workshop with orange vehicle lifts",
    imageNote: "A preview of the Milemark workshop · AI-generated illustration",
    promise: "You approve it. Then we repair it.",
    promiseSub: "No extra work without a conversation.",
    strip: [
      "Clear estimates",
      "All makes welcome",
      "English & فارسی",
      "No online payment",
    ],
    serviceLabel: "01 / THE WORK WE DO",
    serviceTitle: "The essentials,\ndone properly.",
    serviceIntro:
      "Routine care or a new noise? Start here. These are sample starting prices in USD, not live quotes. Parts and additional labor are quoted separately.",
    from: "Demo from",
    duration: "Typical visit",
    minutes: "min",
    selectService: "Request this service",
    serviceNames: [
      "Oil & routine care",
      "Brakes & safety",
      "Diagnostics",
      "Tires & alignment",
    ],
    serviceDescriptions: [
      "Oil, filters, fluid levels, and the small checks that keep bigger problems away.",
      "A careful inspection of pads, discs, and brake fluid. Know what needs attention and what can wait.",
      "Warning light? Unfamiliar sound? We find the cause before recommending the fix.",
      "Pressure, tread, balancing, and alignment checks for a smoother road ahead.",
    ],
    approachLabel: "02 / A DIFFERENT KIND OF GARAGE",
    approachTitle: "Less jargon.\nMore peace of mind.",
    approachText:
      "We believe looking after a car starts with looking after its owner. You get a clear explanation, a written estimate, and room to ask questions.",
    principles: [
      ["Inspect first", "We explain what we find, in everyday language."],
      [
        "Agree together",
        "You approve the scope and estimate before repairs begin.",
      ],
      [
        "Keep you in the loop",
        "If something changes, we call. It is still your decision.",
      ],
    ],
    journeyLabel: "03 / FROM DROP-OFF TO DRIVE-HOME",
    journeyTitle: "Know what happens next.",
    journeyIntro:
      "This is a guide to the repair process, not live repair tracking. Your service advisor provides actual updates directly.",
    steps: [
      [
        "Request & confirm",
        "Send your preferred window. The garage calls to agree the appointment.",
      ],
      [
        "Inspect & estimate",
        "We assess the vehicle and explain the work, cost, and expected timing.",
      ],
      [
        "Approve & repair",
        "Only approved work goes ahead. Changes need your permission.",
      ],
      [
        "Check & collect",
        "A final check, a clear invoice, and advice for the miles ahead.",
      ],
    ],
    faqTitle: "Before you pull in.",
    faqs: [
      [
        "Is my appointment confirmed online?",
        "No. This form sends a request only. The garage must confirm a time and availability directly.",
      ],
      [
        "Are the prices final?",
        "No. All prices are demo starting estimates in USD. Vehicle, parts, and inspection findings affect the final written quote.",
      ],
      [
        "Can I check my repair status here?",
        "Not in this template. Contact your service advisor for a real update. The repair journey above is explanatory only.",
      ],
      [
        "What if my car is unsafe to drive?",
        "Do not drive it here. Contact a local roadside assistance provider. This demo site does not offer emergency dispatch.",
      ],
    ],
    bookingLabel: "04 / LET’S GET YOU SORTED",
    bookingTitle: "Tell us what\nyour car needs.",
    bookingIntro:
      "Pick a preferred arrival window, not a reserved slot. The garage confirms availability and pricing before your visit.",
    name: "Full name",
    phone: "Phone number",
    vehicle: "Vehicle (make, model & year)",
    service: "Service",
    date: "Preferred date",
    time: "Preferred arrival window",
    note: "Anything else? (optional)",
    noteHint:
      "Describe a sound, a warning light, or a question. Please do not include sensitive information.",
    choose: "Choose a service",
    send: "Send appointment request",
    sending: "Sending request…",
    consent:
      "By sending, you agree the garage may contact you about this request. Contact details are not publicly readable.",
    unconfigured:
      "Preview mode: requests are disabled until this template is connected to a Joorchin app.",
    success:
      "Your request was saved. The garage still needs to confirm your appointment. No slot is reserved and no payment was taken.",
    failure:
      "We could not save your request. Your details are still here; please try again.",
    invalid:
      "Check the form: enter a name, a valid phone number, vehicle, service, and arrival window.",
    dateError: "Please select today or a future date.",
    contactTitle: "A good place\nto start again.",
    contactText: "Demo location and hours — replace before publishing.",
    address: "24 Foundry Lane, Columbus, OH (demo address)",
    hours: "Monday–Friday · 09:00–17:00 (demo)",
    contactNote:
      "This is a fictional business. No real appointments, staff profiles, or customer reviews are represented.",
    footer: "Built for the road ahead.",
    footerNote:
      "Milemark is a demonstration template. Services, prices, hours, and location are sample content.",
    top: "Back to top",
  },
  fa: {
    brand: "مایل‌مارک",
    descriptor: "تعمیر و نگهداری مستقل خودرو",
    demo: "تعمیرگاه نمایشی · خدمات و قیمت‌های نمونه",
    nav: ["خدمات", "روش کار ما", "مراحل تعمیر", "نشانی ما"],
    request: "درخواست مراجعه",
    menu: "باز و بسته کردن فهرست",
    language: "انتخاب زبان",
    eyebrow: "کار درست. توضیح روشن. خیال آسوده.",
    title: "کمی مراقبت.\nمسیرهای بیشتر.",
    intro:
      "خودروی روزمره شما شایسته یک تعمیرگاه قابل اعتماد است. عیب‌یابی روشن، برآورد شفاف و گفت‌وگو پیش از شروع هر تعمیر.",
    explore: "آشنایی با خدمات",
    heroAlt: "خودروی تیره در تعمیرگاه روشن با بالابرهای نارنجی",
    imageNote: "تصویر نمایشی تعمیرگاه مایل‌مارک · ساخته‌شده با هوش مصنوعی",
    promise: "اول تأیید شما، بعد تعمیر ما.",
    promiseSub: "هیچ کار اضافه‌ای بدون هماهنگی انجام نمی‌شود.",
    strip: [
      "برآورد شفاف",
      "پذیرش برندهای مختلف",
      "فارسی و انگلیسی",
      "بدون پرداخت آنلاین",
    ],
    serviceLabel: "۰۱ / خدمات ما",
    serviceTitle: "کارهای ضروری،\nبا دقت و حوصله.",
    serviceIntro:
      "سرویس دوره‌ای یا صدایی تازه؟ از اینجا شروع کنید. قیمت‌ها نمونه و به دلار آمریکا هستند، نه پیشنهاد قیمت قطعی. قطعات و اجرت اضافی جداگانه برآورد می‌شوند.",
    from: "شروع قیمت نمونه",
    duration: "زمان معمول مراجعه",
    minutes: "دقیقه",
    selectService: "درخواست این خدمت",
    serviceNames: [
      "روغن و سرویس دوره‌ای",
      "ترمز و ایمنی",
      "عیب‌یابی",
      "لاستیک و تنظیم فرمان",
    ],
    serviceDescriptions: [
      "روغن، فیلتر، سطح مایعات و بررسی‌های کوچکی که از مشکلات بزرگ‌تر پیشگیری می‌کنند.",
      "بررسی دقیق لنت، دیسک و روغن ترمز؛ بدانید چه چیزی فوری است و چه چیزی می‌تواند صبر کند.",
      "چراغ هشدار یا صدای ناآشنا؟ پیش از پیشنهاد تعمیر، علت را پیدا می‌کنیم.",
      "بررسی باد، آج، بالانس و تنظیم فرمان برای رانندگی نرم‌تر و ایمن‌تر.",
    ],
    approachLabel: "۰۲ / تعمیرگاهی با رویکرد متفاوت",
    approachTitle: "اصطلاحات کمتر.\nآرامش بیشتر.",
    approachText:
      "مراقبت از خودرو با توجه به صاحب آن شروع می‌شود. توضیح روشن، برآورد مکتوب و فرصت کافی برای پرسیدن سؤال حق شماست.",
    principles: [
      ["اول بررسی", "یافته‌ها را با زبان ساده توضیح می‌دهیم."],
      ["توافق مشترک", "پیش از تعمیر، محدوده کار و هزینه را تأیید می‌کنید."],
      [
        "همراهی در هر مرحله",
        "اگر چیزی تغییر کند، تماس می‌گیریم. تصمیم همچنان با شماست.",
      ],
    ],
    journeyLabel: "۰۳ / از پذیرش تا تحویل",
    journeyTitle: "مرحله بعد را بدانید.",
    journeyIntro:
      "این بخش راهنمای روند تعمیر است، نه پیگیری زنده خودرو. وضعیت واقعی را مستقیماً از مسئول پذیرش بپرسید.",
    steps: [
      [
        "درخواست و تأیید",
        "بازه دلخواه را ارسال کنید. تعمیرگاه برای تأیید زمان تماس می‌گیرد.",
      ],
      [
        "بررسی و برآورد",
        "خودرو بررسی می‌شود و کار لازم، هزینه و زمان تقریبی توضیح داده می‌شود.",
      ],
      [
        "تأیید و تعمیر",
        "فقط کار تأییدشده انجام می‌شود. هر تغییری به اجازه شما نیاز دارد.",
      ],
      [
        "بازبینی و تحویل",
        "بررسی نهایی، صورتحساب روشن و توصیه‌هایی برای ادامه مسیر.",
      ],
    ],
    faqTitle: "پیش از مراجعه.",
    faqs: [
      [
        "آیا نوبت من آنلاین قطعی می‌شود؟",
        "خیر. این فرم فقط درخواست را ثبت می‌کند. زمان و ظرفیت باید مستقیماً از طرف تعمیرگاه تأیید شود.",
      ],
      [
        "آیا قیمت‌ها نهایی هستند؟",
        "خیر. همه قیمت‌ها نمونه اولیه و به دلار آمریکا هستند. نوع خودرو، قطعات و نتیجه بررسی بر برآورد نهایی مکتوب اثر دارند.",
      ],
      [
        "آیا وضعیت تعمیر را اینجا می‌بینم؟",
        "در این قالب خیر. برای اطلاع واقعی با مسئول پذیرش تماس بگیرید. مراحل بالا فقط توضیح روند کار است.",
      ],
      [
        "اگر رانندگی با خودرو خطرناک باشد چه کنم؟",
        "با آن رانندگی نکنید. با امداد خودروی محلی تماس بگیرید. این سایت نمایشی خدمات اعزام اضطراری ندارد.",
      ],
    ],
    bookingLabel: "۰۴ / برای شروع آماده‌اید؟",
    bookingTitle: "خودروی شما\nبه چه نیاز دارد؟",
    bookingIntro:
      "یک بازه پیشنهادی برای مراجعه انتخاب کنید؛ این انتخاب رزرو نیست. تعمیرگاه پیش از مراجعه، ظرفیت و قیمت را تأیید می‌کند.",
    name: "نام و نام خانوادگی",
    phone: "شماره تماس",
    vehicle: "خودرو (برند، مدل و سال ساخت)",
    service: "خدمت",
    date: "تاریخ دلخواه",
    time: "بازه دلخواه مراجعه",
    note: "توضیح بیشتر (اختیاری)",
    noteHint:
      "صدا، چراغ هشدار یا پرسش خود را بنویسید. اطلاعات حساس وارد نکنید.",
    choose: "یک خدمت انتخاب کنید",
    send: "ارسال درخواست مراجعه",
    sending: "در حال ارسال درخواست…",
    consent:
      "با ارسال، اجازه می‌دهید تعمیرگاه درباره همین درخواست با شما تماس بگیرد. اطلاعات تماس برای عموم قابل خواندن نیست.",
    unconfigured:
      "حالت پیش‌نمایش: تا اتصال این قالب به یک برنامه جورچین، ارسال درخواست غیرفعال است.",
    success:
      "درخواست شما ذخیره شد. تعمیرگاه هنوز باید نوبت را تأیید کند. هیچ زمانی رزرو نشده و پرداختی انجام نشده است.",
    failure:
      "درخواست ذخیره نشد. اطلاعات شما در فرم باقی مانده است؛ دوباره تلاش کنید.",
    invalid:
      "فرم را بررسی کنید: نام، شماره تماس معتبر، خودرو، خدمت و بازه مراجعه را وارد کنید.",
    dateError: "لطفاً امروز یا تاریخی در آینده را انتخاب کنید.",
    contactTitle: "شروعی خوب\nبرای مسیر بعد.",
    contactText: "نشانی و ساعت‌ها نمایشی هستند؛ پیش از انتشار جایگزین شوند.",
    address: "آمریکا، اوهایو، کلمبوس، خیابان فاندری، پلاک ۲۴ (نشانی نمایشی)",
    hours: "دوشنبه تا جمعه · ۹ تا ۱۷ (نمایشی)",
    contactNote:
      "این کسب‌وکار خیالی است. هیچ نوبت واقعی، مشخصات کارکنان یا نظر مشتری واقعی در این سایت نمایش داده نمی‌شود.",
    footer: "برای ادامه مسیر.",
    footerNote:
      "مایل‌مارک یک قالب نمایشی است. خدمات، قیمت‌ها، ساعت‌ها و نشانی همگی نمونه هستند.",
    top: "بازگشت به بالا",
  },
};
const navIds = ["services", "approach", "journey", "visit"];
const storageKey = "milemark-language";

export default function Home() {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === "fa" ? "fa" : "en";
    } catch {
      return "en";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const submitting = useRef(false);
  const configured = Boolean(String(import.meta.env.VITE_APP_ID || "").trim());
  const t = copy[language];
  const number = (value) =>
    new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(value);
  const price = (value) =>
    new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("is-fa", language === "fa");
    document.title =
      language === "fa"
        ? "مایل‌مارک | تعمیر و مراقبت خودرو"
        : "Milemark | Independent auto care";
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      /* Private browsing may disallow storage. */
    }
  }, [language]);
  const languageToggle = (
    <div className="garage-languages" role="group" aria-label={t.language}>
      {["en", "fa"].map((lang) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          aria-pressed={language === lang}
          onClick={() => setLanguage(lang)}
        >
          {lang === "en" ? "EN" : "فا"}
        </button>
      ))}
    </div>
  );
  function chooseService(id) {
    setSelectedService(id);
    setStatus("");
    document
      .getElementById("appointment")
      ?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("request-name")?.focus({ preventScroll: true });
  }
  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    submitting.current = true;
    setPending(true);
    setStatus("");
    try {
      await submitAppointment(
        { ...values, language },
        { appId: import.meta.env.VITE_APP_ID, create: createEntity },
      );
      setStatus("success");
      form.reset();
      setSelectedService("");
      setPreferredDate("");
    } catch (error) {
      const key = error instanceof Error ? error.message : "";
      setStatus(
        ["unconfigured", "invalid", "dateError"].includes(key)
          ? key
          : "failure",
      );
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }
  return (
    <div className="garage" id="top">
      <div className="garage-demo">
        <span>{t.demo}</span>
        <span>
          <Languages size={14} aria-hidden="true" /> EN / فا
        </span>
      </div>
      <header className="garage-header garage-container">
        <a className="garage-brand" href="#top">
          <span className="garage-mark">
            <Wrench size={24} aria-hidden="true" />
          </span>
          <span>
            <strong>{t.brand}</strong>
            <small>{t.descriptor}</small>
          </span>
        </a>
        <nav
          aria-label={language === "fa" ? "فهرست اصلی" : "Main navigation"}
          className={menuOpen ? "is-open" : ""}
          id="garage-nav"
        >
          {t.nav.map((label, i) => (
            <a
              href={`#${navIds[i]}`}
              key={navIds[i]}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="garage-header-actions">
          {languageToggle}
          <a className="garage-cta garage-header-cta" href="#appointment">
            {t.request}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="garage-menu"
            aria-controls="garage-nav"
            aria-expanded={menuOpen}
            aria-label={t.menu}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="garage-hero garage-container">
          <div className="garage-hero-copy">
            <p className="garage-eyebrow">
              <span />
              {t.eyebrow}
            </p>
            <h1>{t.title}</h1>
            <p className="garage-lead">{t.intro}</p>
            <div className="garage-hero-actions">
              <a className="garage-cta" href="#appointment">
                {t.request}
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="garage-text-link" href="#services">
                {t.explore}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="garage-hero-note">
              <ShieldCheck size={26} aria-hidden="true" />
              <div>
                <strong>{t.promise}</strong>
                <span>{t.promiseSub}</span>
              </div>
            </div>
          </div>
          <figure className="garage-hero-image">
            <img
              src={image("workshop")}
              alt={t.heroAlt}
              width="1264"
              height="848"
              fetchPriority="high"
            />
            <figcaption>{t.imageNote}</figcaption>
            <span className="garage-image-badge" aria-hidden="true">
              <Wrench size={25} /> M / M
            </span>
          </figure>
        </section>
        <div className="garage-strip">
          <div className="garage-container">
            {t.strip.map((item) => (
              <span key={item}>
                <Check size={17} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <section className="garage-section garage-container" id="services">
          <div className="garage-section-heading">
            <div>
              <p className="garage-eyebrow">{t.serviceLabel}</p>
              <h2>{t.serviceTitle}</h2>
            </div>
            <p>{t.serviceIntro}</p>
          </div>
          <div className="garage-services">
            {services.map((service, i) => {
              const Icon = icons[i];
              return (
                <article key={service.id} className="garage-service">
                  <div className="garage-service-top">
                    <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                    <span>
                      {number(i + 1).padStart(language === "fa" ? 1 : 2, "0")}
                    </span>
                  </div>
                  <h3>{t.serviceNames[i]}</h3>
                  <p>{t.serviceDescriptions[i]}</p>
                  <div className="garage-service-meta">
                    <span>
                      {t.from}
                      <strong>{price(service.price)}</strong>
                    </span>
                    <span>
                      <Clock3 size={14} aria-hidden="true" />
                      {number(service.minutes)} {t.minutes}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => chooseService(service.id)}
                    aria-label={`${t.selectService}: ${t.serviceNames[i]}`}
                  >
                    {t.selectService}
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </section>
        <section className="garage-approach" id="approach">
          <div className="garage-container">
            <div>
              <p className="garage-eyebrow">{t.approachLabel}</p>
              <h2>{t.approachTitle}</h2>
              <p>{t.approachText}</p>
              <a className="garage-text-link" href="#appointment">
                {t.request}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="garage-principles">
              {t.principles.map(([title, text], i) => (
                <article key={title}>
                  <span>{number(i + 1)}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <Check size={20} aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="garage-section garage-container" id="journey">
          <div className="garage-section-heading">
            <div>
              <p className="garage-eyebrow">{t.journeyLabel}</p>
              <h2>{t.journeyTitle}</h2>
            </div>
            <p>{t.journeyIntro}</p>
          </div>
          <ol className="garage-steps">
            {t.steps.map(([title, text], i) => (
              <li key={title}>
                <span>{number(i + 1)}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="garage-faq">
            <h3>{t.faqTitle}</h3>
            <div>
              {t.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="garage-booking" id="appointment">
          <div className="garage-container">
            <div>
              <p className="garage-eyebrow">{t.bookingLabel}</p>
              <h2>{t.bookingTitle}</h2>
              <p>{t.bookingIntro}</p>
              <div className="garage-booking-callout">
                <ShieldCheck size={28} aria-hidden="true" />
                <p>{t.consent}</p>
              </div>
            </div>
            <form onSubmit={submit} aria-label={t.request} aria-busy={pending}>
              <fieldset disabled={pending}>
                <div className="garage-form-grid">
                  <label htmlFor="request-name">
                    {t.name}
                    <input
                      id="request-name"
                      name="name"
                      autoComplete="name"
                      maxLength={120}
                      required
                    />
                  </label>
                  <label>
                    {t.phone}
                    <input
                      name="phone"
                      type="tel"
                      dir="ltr"
                      autoComplete="tel"
                      minLength={7}
                      maxLength={30}
                      required
                    />
                  </label>
                  <label className="garage-form-wide">
                    {t.vehicle}
                    <input
                      name="vehicle"
                      minLength={2}
                      maxLength={160}
                      required
                    />
                  </label>
                  <label className="garage-form-wide">
                    {t.service}
                    <select
                      name="service"
                      required
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                    >
                      <option value="">{t.choose}</option>
                      {services.map((service, i) => (
                        <option key={service.id} value={service.id}>
                          {t.serviceNames[i]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t.date}
                    <input
                      name="preferredDate"
                      type="date"
                      min={localDay()}
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                    {preferredDate && (
                      <output className="garage-date-preview">
                        {new Intl.DateTimeFormat(
                          language === "fa" ? "fa-IR" : "en-US",
                          { dateStyle: "medium" },
                        ).format(new Date(`${preferredDate}T12:00:00`))}
                      </output>
                    )}
                  </label>
                  <label>
                    {t.time}
                    <select name="preferredTime" required>
                      {timeWindows.map((time) => (
                        <option key={time} value={time}>
                          {language === "fa"
                            ? time.replace(
                                /\d/g,
                                (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)],
                              )
                            : time}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="garage-form-wide">
                    {t.note}
                    <textarea
                      name="note"
                      maxLength={2000}
                      rows={3}
                      aria-describedby="request-note-hint"
                    />
                  </label>
                </div>
                <p id="request-note-hint" className="garage-form-hint">
                  {t.noteHint}
                </p>
                <Button
                  type="submit"
                  className="garage-cta garage-submit"
                  disabled={!configured || pending}
                >
                  {pending ? t.sending : t.send}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Button>
              </fieldset>
              {!configured && (
                <p className="garage-form-message">{t.unconfigured}</p>
              )}
              <p
                className={`garage-form-message ${status === "success" ? "is-success" : ""}`}
                role="status"
                aria-live="polite"
              >
                {status ? t[status] : ""}
              </p>
            </form>
          </div>
        </section>
        <section
          className="garage-visit garage-section garage-container"
          id="visit"
        >
          <div>
            <p className="garage-eyebrow">
              <MapPin size={15} aria-hidden="true" /> MILEMARK /{" "}
              {language === "fa" ? "تعمیرگاه" : "THE GARAGE"}
            </p>
            <h2>{t.contactTitle}</h2>
          </div>
          <div>
            <p>{t.contactText}</p>
            <address>{t.address}</address>
            <p>{t.hours}</p>
            <p className="garage-form-hint">{t.contactNote}</p>
          </div>
        </section>
      </main>
      <footer className="garage-footer">
        <div className="garage-container">
          <div>
            <a className="garage-brand" href="#top">
              <Wrench size={26} aria-hidden="true" />
              <strong>{t.brand}</strong>
            </a>
            <p>{t.footer}</p>
          </div>
          <p>{t.footerNote}</p>
          <div>
            {languageToggle}
            <a href="#top">{t.top} ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
