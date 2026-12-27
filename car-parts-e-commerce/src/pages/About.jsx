import { createElement, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion as M } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock,
  Globe,
  Instagram,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import ApexHeader from '@/components/ApexHeader';
import { APP_ID, createEntity } from '@/api/joorchin';
import { image } from '@/lib/images';
import '@/styles/apex.css';

const STATS = [
  { value: '+۱۵۰۰', label: 'برند معتبر جهانی' },
  { value: '+۱۲', label: 'سال تجربه تخصصی تیونینگ' },
  { value: '۲۴ ساعته', label: 'ارسال اکسپرس سراسری' },
  { value: '۱۰۰٪', label: 'ضمانت اصالت و فیت فابریک' },
];

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'تضمین اصالت با سریال رسمی',
    description:
      'تمامی قطعات فیبرکربن، اگزوزهای تیتانیومی و اکسسوری‌های کابین مستقیماً از تولیدکنندگان معتبر تأمین و با کد اصالت عرضه می‌شوند.',
  },
  {
    icon: Wrench,
    title: 'مرکز نصب مهندسی اختصاصی',
    description:
      'نصب کاملاً سوکت‌به‌سوکت بدون آسیب به سیم‌کشی و گارانتی خودرو توسط تکنسین‌های آموزش‌دیده در کارگاه مرکزی اپکس موتور.',
  },
  {
    icon: Award,
    title: 'مشاوره تخصصی قبل از خرید',
    description:
      'تیم مهندسی ما بر اساس مدل، سال ساخت و شماره شاسی (VIN) خودروی شما، دقیق‌ترین پکیج ارتقا را پیشنهاد می‌دهد.',
  },
  {
    icon: Sparkles,
    title: 'پشتیبانی و گارانتی واقعی',
    description:
      'از لحظه انتخاب قطعه تا نصب نهایی و خدمات پس از فروش، همراه شما هستیم تا تجربه‌ای بی‌دغدغه و لوکس داشته باشید.',
  },
];

const CONTACT_INFO = [
  {
    icon: Phone,
    title: 'تماس مستقیم و مشاوره',
    primary: '۰۲۱-۸۸۴۵۹۲۱۰',
    secondary: 'پاسخگویی سریع در ساعات کاری',
    href: 'tel:+982188459210',
  },
  {
    icon: Mail,
    title: 'ایمیل پشتیبانی و سفارشات',
    primary: 'support@apexmotor.ir',
    secondary: 'پاسخگویی زیر ۴ ساعت کاری',
    href: 'mailto:support@apexmotor.ir',
  },
  {
    icon: MapPin,
    title: 'شوروم و مرکز نصب مهندسی',
    primary: 'تهران، بلوار اندرزگو، پلاک ۱۲۴، مجموعه اپکس موتور',
    secondary: 'مراجعه حضوری با هماهنگی قبلی',
    href: '#location-map',
  },
  {
    icon: Clock,
    title: 'ساعات کاری',
    primary: 'شنبه تا چهارشنبه: ۹:۳۰ الی ۱۹:۳۰',
    secondary: 'پنج‌شنبه‌ها: ۹:۳۰ الی ۱۵:۰۰',
    href: null,
  },
];

const FAQ_CATEGORIES = [
  { id: 'all', label: 'همه سوالات' },
  { id: 'shipping', label: 'سفارش و ارسال' },
  { id: 'install', label: 'نصب و گارانتی' },
  { id: 'authenticity', label: 'اصالت و سفارشی‌سازی' },
];

const FAQS = [
  {
    id: 'faq-1',
    category: 'authenticity',
    question: 'چگونه از اصالت قطعات فیبرکربن و پرفورمنس مطمئن شوم؟',
    answer:
      'تمامی محصولات اپکس موتور همراه با کارت گارانتی رسمی و شماره سریال قابل استعلام عرضه می‌شوند. قطعات کربن خشک ما با فرآیند اتوکلاو و لایه محافظ UV تولید شده و پیش از ارسال توسط تیم کنترل کیفیت بررسی می‌شوند.',
  },
  {
    id: 'faq-2',
    category: 'install',
    question: 'آیا نصب نورپردازی محیطی و فرمان اسپرت به سیم‌کشی خودرو آسیب می‌زند؟',
    answer:
      'خیر. تمام کیت‌های نورپردازی، فرمان‌ها و گجت‌های کاکپیت به‌صورت کاملاً فابریک و سوکت‌به‌سوکت (Plug & Play) طراحی شده‌اند و بدون کوچک‌ترین برش سیم‌کشی یا ابطال گارانتی خودرو نصب می‌شوند.',
  },
  {
    id: 'faq-3',
    category: 'shipping',
    question: 'زمان ارسال سفارش‌ها در تهران و سایر شهرها چقدر است؟',
    answer:
      'سفارش‌های ثبت‌شده در تهران طی ۲ تا ۴ ساعت با پیک اختصاصی و در سایر شهرهای کشور ظرف ۲۴ تا ۴۸ ساعت کاری از طریق پست اکسپرس یا تیپاکس همراه با بیمه‌نامه کامل ارسال می‌شوند.',
  },
  {
    id: 'faq-4',
    category: 'authenticity',
    question: 'آیا امکان سفارش‌سازی رنگ دوخت فرمان یا صندلی وجود دارد؟',
    answer:
      'بله، برای فرمان‌های آلکانترا، صندلی‌های اسپرت چرم ناپا و کفپوش‌های سه‌بعدی امکان انتخاب رنگ دوخت، خط وسط فرمان (۱۲ ساعت) و بافت کربن ۲×۲ یا فورج‌شده به‌صورت اختصاصی وجود دارد.',
  },
  {
    id: 'faq-5',
    category: 'install',
    question: 'اگر در شهر دیگری باشم، چگونه قطعه را نصب کنم؟',
    answer:
      'اپکس موتور در شهرهای اصلی شبکه نصابان مورد تأیید دارد. پس از ثبت سفارش، نزدیک‌ترین مرکز مجاز به شما معرفی می‌شود و همچنین ویدیوی راهنمای نصب مرحله‌به‌مرحله در اختیار شما قرار می‌گیرد.',
  },
  {
    id: 'faq-6',
    category: 'shipping',
    question: 'شرایط بازگشت کالا یا تعویض قطعه چیست؟',
    answer:
      'در صورت عدم تطابق قطعه با خودروی شما یا وجود هرگونه ایراد فنی، تا ۷ روز پس از تحویل امکان تعویض یا عودت کامل وجه بدون قید و شرط فراهم است.',
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function About() {
  const configured = Boolean(APP_ID);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    topic: 'مشاوره خرید و تیونینگ',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // FAQ State
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [openFaqId, setOpenFaqId] = useState(FAQS[0].id);

  const filteredFaqs =
    activeFaqCategory === 'all'
      ? FAQS
      : FAQS.filter((item) => item.category === activeFaqCategory);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();
    const carModel = formData.carModel.trim() || 'نامشخص';

    if (!name || !phone || !message) {
      setSubmitError('لطفاً فیلدهای ستاره‌دار را کامل کنید.');
      return;
    }

    if (phone.length < 7) {
      setSubmitError('لطفاً شماره تماس یا ایمیل معتبر وارد کنید.');
      return;
    }

    if (!configured) {
      setSubmitError(
        'ارسال فرم در نسخه پیش‌نمایش مستقل غیرفعال است. پس از اتصال به اپلیکیشن جورچین می‌توانید پیام خود را ثبت کنید.',
      );
      return;
    }

    setSubmitting(true);
    try {
      await createEntity('consultationrequest', {
        carModel: carModel.slice(0, 120),
        phone: phone.slice(0, 30),
        requestType: formData.topic.slice(0, 60),
        note: `نام: ${name} — ${message}`.slice(0, 1000),
      });
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        carModel: '',
        topic: 'مشاوره خرید و تیونینگ',
        message: '',
      });
    } catch {
      setSubmitError('ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="apex-app min-h-screen bg-[#070709] text-white selection:bg-[#FF5A1F]/30"
        style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
      >
        <ApexHeader position="sticky" />

        {/* ==========================================
            1. HERO / ABOUT US SECTION
        ========================================== */}
        <section className="relative pt-16 sm:pt-24 pb-20 border-b border-white/[0.07] overflow-hidden">
          {/* Background Grid & Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-1/4 w-[520px] h-[300px] rounded-full bg-[#FF5A1F]/15 blur-[140px]"
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
              <Link to="/" className="hover:text-white transition-colors">
                صفحه اصلی
              </Link>
              <ChevronLeft className="w-3.5 h-3.5 text-zinc-600" />
              <span className="text-[#FF5A1F] font-medium">درباره ما و تماس</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Story Copy */}
              <M.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF5A1F] mb-4">
                  <span className="w-7 h-[2px] bg-[#FF5A1F]" />
                  <span>داستان اپکس موتور</span>
                </div>

                <h1 className="text-4xl sm:text-5xl font-black leading-[1.2] tracking-tight text-white mb-6">
                  مهندسی دقیق برای کسانی که به{' '}
                  <span className="text-[#FF5A1F]">کمال در رانندگی</span> اهمیت
                  می‌دهند.
                </h1>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4">
                  اپکس موتور با هدف پر کردن خلأ میان قطعات افترمارکت استاندارد و
                  تیونینگ لوکس بین‌المللی متولد شد. ما معتقدیم هر جزئیات در کابین و
                  بدنه خودرو—از بافت فیبرکربن فرمان تا صدای اگزوز تیتانیومی—باید
                  دقیقاً با استانداردهای کارخانه‌ای و حس هیجان رانندگی هماهنگ باشد.
                </p>

                <p className="text-sm text-zinc-400 leading-relaxed mb-8">
                  امروز با بیش از یک دهه تجربه، شبکه تأمین مستقیم از برندهای برتر
                  اروپا و آسیا و یک مرکز نصب مهندسی مجهز، همراه مطمئن مالکان
                  خودروهای اسپرت و پریمیوم در سراسر کشور هستیم.
                </p>

                {/* Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 rounded-2xl bg-[#111114] border border-white/[0.08]"
                    >
                      <div className="text-xl sm:text-2xl font-black text-[#FF5A1F]">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-zinc-400 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </M.div>

              {/* Visual Showcase Card */}
              <M.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
                className="lg:col-span-5"
              >
                <div className="relative rounded-3xl overflow-hidden bg-[#111114] border border-white/[0.08] shadow-[0_24px_80px_rgba(0,0,0,0.65)] aspect-[4/5]">
                  <img
                    src={image('showcaseCar', { width: 1000, format: 'webp' })}
                    alt="مرکز مهندسی و تیونینگ اپکس موتور"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/30 to-transparent" />
                  <div className="absolute bottom-6 inset-x-6 p-5 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/10">
                    <div className="text-xs font-semibold text-[#FF5A1F] mb-1">
                      مرکز مهندسی اپکس موتور
                    </div>
                    <div className="text-sm font-bold text-white">
                      تجهیز شده به ابزارهای کالیبراسیون، نصب فابریک و تست کیفیت
                    </div>
                  </div>
                </div>
              </M.div>
            </div>
          </div>
        </section>

        {/* ==========================================
            2. CORE VALUES / WHY US
        ========================================== */}
        <section className="py-20 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-xl mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF5A1F] mb-3">
                <span className="w-6 h-[2px] bg-[#FF5A1F]" />
                <span>چرا اپکس موتور؟</span>
              </div>
              <h2 className="text-3xl font-extrabold text-white">
                استانداردهایی که ما را متمایز می‌کند
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((item, idx) => (
                <M.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                  className="p-6 rounded-3xl bg-[#111114] border border-white/[0.08] hover:border-[#FF5A1F]/40 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FF5A1F]/10 border border-[#FF5A1F]/25 flex items-center justify-center mb-5">
                    {createElement(item.icon, { className: 'w-5 h-5 text-[#FF5A1F]' })}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </M.div>
              ))}
            </div>
          </div>
        </section>

        {/* ==========================================
            3. CONTACT INFO & INTERACTIVE FORM
        ========================================== */}
        <section id="contact" className="py-20 border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF5A1F] mb-3">
                <span className="w-6 h-[2px] bg-[#FF5A1F]" />
                <span>ارتباط با ما</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                درخواست مشاوره یا تماس مستقیم
              </h2>
              <p className="text-sm text-zinc-400">
                برای استعلام موجودی، مشاوره تیونینگ اختصاصی یا رزرو وقت نصب در
                مرکز مهندسی، با ما در ارتباط باشید.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Contact Cards + Stylized Map */}
              <div className="lg:col-span-5 space-y-4">
                {CONTACT_INFO.map((item) => {
                  const Wrapper = item.href ? 'a' : 'div';
                  return (
                    <Wrapper
                      key={item.title}
                      href={item.href || undefined}
                      className="flex items-start gap-4 p-5 rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-[#FF5A1F]/35 transition-colors"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#FF5A1F]/10 border border-[#FF5A1F]/25 flex items-center justify-center shrink-0">
                        {createElement(item.icon, { className: 'w-5 h-5 text-[#FF5A1F]' })}
                      </div>
                      <div>
                        <div className="text-xs text-zinc-400 mb-1">{item.title}</div>
                        <div className="text-sm font-bold text-white">
                          {item.primary}
                        </div>
                        <div className="text-xs text-zinc-500 mt-1">
                          {item.secondary}
                        </div>
                      </div>
                    </Wrapper>
                  );
                })}

                {/* Dark Stylized Location Card */}
                <div
                  id="location-map"
                  className="relative p-6 rounded-3xl bg-[#111114] border border-white/[0.08] overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        'radial-gradient(#FF5A1F 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  />
                  <div className="relative flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-[#FF5A1F] mb-1">
                        مسیریابی سریع
                      </div>
                      <div className="text-sm font-bold text-white">
                        شوروم مرکزی بلوار اندرزگو
                      </div>
                      <div className="flex items-center gap-3 mt-4">
                        <a
                          href="https://maps.google.com"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                          باز کردن در نقشه
                        </a>
                        <a
                          href="https://instagram.com"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="اینستاگرام"
                          className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                        >
                          <Instagram className="w-4 h-4" />
                        </a>
                        <Link
                          to="/"
                          aria-label="وب‌سایت"
                          className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                        >
                          <Globe className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Contact Form */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#111114] border border-white/[0.08]">
                {submitted ? (
                  <M.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-16 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      پیام شما با موفقیت ثبت شد
                    </h3>
                    <p className="text-sm text-zinc-400 max-w-md mx-auto mb-7">
                      کارشناسان فنی اپکس موتور درخواست شما را بررسی کرده و در
                      کوتاه‌ترین زمان با شما تماس می‌گیرند.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white cursor-pointer"
                    >
                      ارسال پیام جدید
                    </button>
                  </M.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
                      <MessageSquare className="w-4 h-4 text-[#FF5A1F]" />
                      <span>فرم ارسال پیام و مشاوره فنی</span>
                    </div>

                    {!configured && (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 leading-relaxed">
                        در پیش‌نمایش مستقل (بدون شناسه اپلیکیشن جورچین)، ارسال پیام
                        غیرفعال است. پس از انتشار روی جورچین، درخواست‌ها مستقیماً ثبت
                        می‌شوند.
                      </div>
                    )}

                    {submitError && (
                      <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-200 leading-relaxed">
                        {submitError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-2">
                          نام و نام خانوادگی *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="مثلاً علی رضایی"
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-2">
                          شماره تماس یا ایمیل *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="۰۹۱۲XXXXXXX"
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-2">
                          مدل و سال ساخت خودرو (اختیاری)
                        </label>
                        <input
                          type="text"
                          value={formData.carModel}
                          onChange={(e) =>
                            setFormData({ ...formData, carModel: e.target.value })
                          }
                          placeholder="مثلاً BMW 528i 2016"
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-2">
                          موضوع درخواست
                        </label>
                        <select
                          value={formData.topic}
                          onChange={(e) =>
                            setFormData({ ...formData, topic: e.target.value })
                          }
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white cursor-pointer"
                        >
                          <option>مشاوره خرید و تیونینگ</option>
                          <option>رزرو وقت نصب در مرکز مهندسی</option>
                          <option>پیگیری سفارش و ارسال</option>
                          <option>سفارش‌سازی اختصاصی کربن و چرم</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-zinc-400 mb-2">
                        شرح درخواست یا پیام شما *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="قطعه مورد نظر یا سوال فنی خود را بنویسید..."
                        className="w-full p-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white placeholder:text-zinc-600 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || !configured}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition-all shadow-[0_8px_28px_rgba(255,90,31,0.3)] cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {submitting ? 'در حال ارسال...' : 'ارسال پیام به تیم فنی'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            4. FAQ SECTION
        ========================================== */}
        <section id="faq" className="py-20">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF5A1F] mb-3">
                <span className="w-6 h-[2px] bg-[#FF5A1F]" />
                <span>پرسش‌های متداول</span>
                <span className="w-6 h-[2px] bg-[#FF5A1F]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                پاسخ به سوالات رایج شما
              </h2>
              <p className="text-sm text-zinc-400">
                پاسخ سوال خود را پیدا نکردید؟ از طریق فرم بالا با ما در تماس باشید.
              </p>
            </div>

            {/* FAQ Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {FAQ_CATEGORIES.map((cat) => {
                const active = activeFaqCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveFaqCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FF5A1F] text-white'
                        : 'bg-[#111114] text-zinc-400 hover:text-white border border-white/[0.08]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Accordion List */}
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl bg-[#111114] border transition-colors ${
                      isOpen ? 'border-[#FF5A1F]/45' : 'border-white/[0.08]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-right cursor-pointer"
                    >
                      <span className="text-sm sm:text-[15px] font-bold text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#FF5A1F] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <M.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/[0.05]">
                            {faq.answer}
                          </div>
                        </M.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
