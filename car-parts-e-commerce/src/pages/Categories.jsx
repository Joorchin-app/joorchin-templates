import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  MotionConfig,
  motion as M,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  Layers,
  Menu,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { image } from '@/lib/images';
import { toPersianDigits } from '@/data/apexData';
import '@/styles/apex.css';

const HEAVY_EASE = [0.22, 1, 0.36, 1];
const SNAP_EASE = [0.16, 1, 0.3, 1];

const CATEGORIES = [
  {
    id: 'steering-wheels',
    catalogCat: 'فرمان و کنترل',
    index: '01',
    badge: 'پرفروش‌ترین',
    badgeTone: 'accent',
    count: '۱۸ محصول فعال',
    title: 'فرمان اسپرت، آلکانترا و شیفتر',
    subtitle: 'کنترل مطلق و ارگونومی مسابقه‌ای در هر پیچ',
    description:
      'فرمان‌های D-Cut با طراحی ارگونومیک، نمایشگر LED شیفت‌لایت هوشمند و پدال‌های مگنتی کربن خشک. ساخته شده برای رانندگانی که حس مستقیم جاده و واکنش آنی در تعویض دنده را می‌خواهند.',
    highlights: ['فرمان D-Cut کربن', 'نمایشگر LED شیفت‌لایت', 'پدال مگنتی خشک'],
    imageKey: 'cat3dSteering',
    baseTiltY: 11,
    baseTiltX: 4,
    floatDelay: 0,
  },
  {
    id: 'sport-seats',
    catalogCat: 'صندلی و چرم',
    index: '02',
    badge: 'سفارشی‌دوزی',
    badgeTone: 'neutral',
    count: '۱۴ محصول فعال',
    title: 'صندلی اسپرت و چرم ناپا',
    subtitle: 'تلفیق مهندسی پیست و راحتی لوکس روزمره',
    description:
      'باکت‌های پوسته کربن فوق‌سبک، روکش فابریک چرم ناپا با دوخت لیزری و کوسن‌های ارگونومیک آلکانترا. ثبات جانبی بی‌نقص در پیچ‌های سریع همراه با تهویه و دوام بالا.',
    highlights: ['باکت پوسته کربن', 'چرم ناپا طبیعی', 'کوسن ارگونومیک آلکانترا'],
    imageKey: 'cat3dSeats',
    baseTiltY: -11,
    baseTiltX: 3,
    floatDelay: 0.4,
  },
  {
    id: 'ambient-lighting',
    catalogCat: 'نورپردازی کابین',
    index: '03',
    badge: '۶۴ رنگ هوشمند',
    badgeTone: 'accent',
    count: '۱۲ محصول فعال',
    title: 'نورپردازی محیطی',
    subtitle: 'اتمسفر مدرن کابین با کنترل هوشمند موبایل',
    description:
      'فیبرنوری فابریک رودری، خط نوری داشبورد و رکاب‌های نورانی با نصب کاملاً سوکت‌به‌سوکت بدون آسیب به سیم‌کشی. قابل همگام‌سازی با ریتم موسیقی و حالت رانندگی.',
    highlights: ['فیبرنوری فابریک رودری', 'خط نوری داشبورد', 'رکاب نورانی LED'],
    imageKey: 'cat3dAmbient',
    baseTiltY: 9,
    baseTiltX: 5,
    floatDelay: 0.2,
  },
  {
    id: 'dry-carbon-trim',
    catalogCat: 'تریم کربن',
    index: '04',
    badge: 'کربن خشک ۲×۲',
    badgeTone: 'neutral',
    count: '۲۲ محصول فعال',
    title: 'تریم داخلی فیبرکربن خشک',
    subtitle: 'بافت واقعی اتوکلاو با پوشش UV ضدخش',
    description:
      'پنل کنسول میانی، قاب داشبورد و رودری‌های فیبرکربن ۲×۲ و فورج‌شده (Forged Carbon) با قالب‌گیری دقیق لیزری برای فیت شدن میلی‌متری روی قطعات فابریک کابین.',
    highlights: ['پنل کنسول میانی', 'قاب داشبورد', 'کربن ۲×۲ و فورج‌شده'],
    imageKey: 'cat3dCarbon',
    baseTiltY: -10,
    baseTiltX: 5,
    floatDelay: 0.6,
  },
  {
    id: '3d-mats-organizers',
    catalogCat: 'کفپوش و نظم‌دهنده',
    index: '05',
    badge: 'برش لیزری دقیق',
    badgeTone: 'neutral',
    count: '۱۹ محصول فعال',
    title: 'کفپوش سه‌بعدی و باکس صندوق',
    subtitle: 'محافظت کامل کف کابین با استایل لوکس',
    description:
      'چرم‌دوزی لوزی لیزری مقاوم در برابر سایش و رطوبت، کاور زیرآرنجی هماهنگ و نظم‌دهنده صندوق با تریم کربن. طراحی شده دقیقاً مطابق اسکن سه‌بعدی کف خودرو.',
    highlights: ['چرم‌دوزی لوزی لیزری', 'کاور زیرآرنجی', 'نظم‌دهنده کربن'],
    imageKey: 'cat3dMats',
    baseTiltY: 8,
    baseTiltX: 6,
    floatDelay: 0.3,
  },
  {
    id: 'cockpit-gadgets',
    catalogCat: 'گجت و مالتی‌مدیا',
    index: '06',
    badge: 'تکنولوژی کاکپیت',
    badgeTone: 'accent',
    count: '۱۵ محصول فعال',
    title: 'گجت هوشمند و تجهیزات کاکپیت',
    subtitle: 'دیتای زنده خودرو و شارژ سریع بدون سیم',
    description:
      'شارژر بی‌سیم MagSafe با خنک‌کننده فعال، نمایشگر OLED تلمتری متصل به پورت OBD-II برای نمایش بوست، دمای روغن و شتاب، همراه با هولدرهای مگنتی آلومینیومی CNC.',
    highlights: ['شارژر بی‌سیم MagSafe', 'نمایشگر OLED تلمتری', 'هولدر مگنتی CNC'],
    imageKey: 'cat3dGadgets',
    baseTiltY: -10,
    baseTiltX: 4,
    floatDelay: 0.5,
  },
];

function ApexLogo() {
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center apex-btn-electric shadow-[0_0_20px_rgba(255,77,0,0.4)] group-hover:shadow-[0_0_28px_rgba(255,77,0,0.65)] transition-all duration-300 shrink-0">
      <svg
        className="w-6 h-6 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 22 19 17 19 12 10 7 19 2 19 12 2" />
        <line x1="9" y1="19" x2="15" y2="19" />
      </svg>
    </div>
  );
}

/**
 * Interactive frameless 3D product stage:
 * - Zero background card or border: mix-blend-lighten dissolves pure #08090B into the canvas
 * - Resting 3D perspective angle + smooth pointer-reactive tilt on hover
 * - Subtle scroll-synced vertical parallax drift
 */
function FloatingProduct3D({ category, isImageLeft, imageDelay }) {
  const stageRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothRotateY = useSpring(pointerX, { stiffness: 180, damping: 22, mass: 0.6 });
  const smoothRotateX = useSpring(pointerY, { stiffness: 180, damping: 22, mass: 0.6 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const parallaxY = useTransform(smoothScroll, [0, 1], [28, -28]);

  const initialX = isImageLeft ? -76 : 76;
  const initialRotateY = isImageLeft ? category.baseTiltY + 10 : category.baseTiltY - 10;

  function handlePointerMove(event) {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX * 18);
    pointerY.set(normY * -14);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <M.div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{
        opacity: 0,
        x: initialX,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{
        duration: 0.9,
        delay: imageDelay,
        ease: HEAVY_EASE,
      }}
      className={`lg:col-span-7 relative flex items-center justify-center min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] ${
        isImageLeft ? 'lg:order-1' : 'lg:order-2'
      }`}
      style={{ perspective: '1150px' }}
    >
      {/* Floating soft radial glow behind the cutout (no hard box edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[72%] h-[64%] rounded-full blur-[95px] opacity-20"
        style={{
          background:
            category.badgeTone === 'accent'
              ? 'radial-gradient(circle, rgba(255,77,0,0.65) 0%, rgba(255,106,0,0.18) 48%, transparent 75%)'
              : 'radial-gradient(circle, rgba(255,90,31,0.38) 0%, rgba(148,163,184,0.14) 50%, transparent 78%)',
        }}
      />

      {/* Subtle grounded shadow ellipse floating underneath the 3D object */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 sm:bottom-6 w-[56%] h-7 rounded-full blur-2xl opacity-60 bg-black"
      />

      {/* Badge positioned cleanly in upper open corner */}
      <M.div
        dir="rtl"
        initial={{ opacity: 0, y: -14, scale: 0.86 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          type: 'spring',
          stiffness: 270,
          damping: 20,
          delay: imageDelay + 0.3,
        }}
        className={`z-20 absolute top-1 sm:top-4 ${
          isImageLeft ? 'right-2 sm:right-6' : 'left-2 sm:left-6'
        } px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold backdrop-blur-md border ${
          category.badgeTone === 'accent'
            ? 'bg-electric text-white border-electric/50 shadow-[0_0_24px_rgba(255,77,0,0.42)]'
            : 'bg-obsidian/80 text-white/90 border-white/15'
        }`}
      >
        {category.badge}
      </M.div>

      {/* Subtle active count & oversized ghost index in lower open corner */}
      <M.div
        dir="rtl"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.55,
          delay: imageDelay + 0.38,
          ease: SNAP_EASE,
        }}
        className="z-20 pointer-events-none absolute bottom-0 sm:bottom-3 inset-x-2 sm:inset-x-6 flex items-center justify-between"
      >
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-graphite/80 backdrop-blur-md border apex-border-subtle text-[11px] sm:text-xs font-semibold text-electric">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse" />
          {category.count}
        </span>

        <span className="font-mono text-3xl sm:text-5xl font-black tracking-tighter text-white/[0.08] select-none">
          {category.index}
        </span>
      </M.div>

      {/* True 3D perspective wrapper with scroll parallax + interactive tilt */}
      <M.div
        style={{
          y: parallaxY,
          rotateY: smoothRotateY,
          rotateX: smoothRotateX,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 w-full flex items-center justify-center will-change-transform group"
      >
        <M.div
          initial={{
            rotateY: initialRotateY,
            rotateX: category.baseTiltX + 4,
            scale: 1.05,
          }}
          whileInView={{
            rotateY: category.baseTiltY,
            rotateX: category.baseTiltX,
            scale: 1,
          }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{
            duration: 1.05,
            delay: imageDelay,
            ease: HEAVY_EASE,
          }}
          whileHover={{
            scale: 1.05,
            transition: { duration: 0.45, ease: HEAVY_EASE },
          }}
          className="relative w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[560px] select-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <img
            src={image(category.imageKey)}
            alt={category.title}
            draggable="false"
            className="w-full h-auto object-contain mx-auto mix-blend-lighten drop-shadow-[0_28px_42px_rgba(0,0,0,0.92)] pointer-events-none"
          />
        </M.div>
      </M.div>
    </M.div>
  );
}

function CategoryRow({ category, rowIndex }) {
  // Desktop alternating layout enforced via dir="ltr" on grid container:
  // Row 1 (0): Image LEFT,  Text RIGHT
  // Row 2 (1): Image RIGHT, Text LEFT
  // Row 3 (2): Image LEFT,  Text RIGHT ...
  const isImageLeft = rowIndex % 2 === 0;

  // Contrasting asymmetrical timing:
  // Even rows lead with image; odd rows lead with text.
  const imageDelay = isImageLeft ? 0.04 : 0.22;
  const textDelay = isImageLeft ? 0.2 : 0.04;
  const textInitialX = isImageLeft ? 48 : -48;

  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: textDelay,
        staggerChildren: 0.085,
      },
    },
  };

  const textItemVariants = {
    hidden: { opacity: 0, y: 26, x: textInitialX * 0.4 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.65, ease: SNAP_EASE },
    },
  };

  return (
    <section
      id={category.id}
      className="relative py-16 sm:py-20 lg:py-28 border-b apex-border-hair last:border-b-0 overflow-hidden"
    >
      {/* Subtle asymmetrical atmospheric glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[360px] sm:w-[460px] h-[360px] sm:h-[460px] rounded-full blur-[150px] opacity-[0.07] bg-electric ${
          isImageLeft ? '-left-32' : '-right-32'
        }`}
      />

      {/* dir="ltr" locks exact left/right placement; text column restores dir="rtl" */}
      <div
        dir="ltr"
        className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center"
      >
        <FloatingProduct3D
          category={category}
          isImageLeft={isImageLeft}
          imageDelay={imageDelay}
        />

        {/* TEXT COLUMN */}
        <M.div
          dir="rtl"
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.28 }}
          className={`lg:col-span-5 flex flex-col justify-center text-right ${
            isImageLeft ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <M.div
            variants={textItemVariants}
            className="inline-flex items-center gap-2.5 text-xs font-bold text-electric mb-3.5"
          >
            <span className="w-7 h-[2px] bg-electric rounded-full" />
            <span>دسته‌بندی {toPersianDigits(category.index)}</span>
          </M.div>

          <M.h2
            variants={textItemVariants}
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-[1.28] tracking-tight mb-3"
          >
            {category.title}
          </M.h2>

          <M.p
            variants={textItemVariants}
            className="text-sm sm:text-base font-semibold text-white/85 mb-3.5"
          >
            {category.subtitle}
          </M.p>

          <M.p
            variants={textItemVariants}
            className="text-sm sm:text-[15px] leading-relaxed apex-text-muted mb-6"
          >
            {category.description}
          </M.p>

          {/* Feature Pills */}
          <M.div
            variants={textItemVariants}
            className="flex flex-wrap gap-2 mb-7 sm:mb-8"
          >
            {category.highlights.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-xl bg-white/[0.04] border apex-border-subtle text-xs text-white/85"
              >
                {item}
              </span>
            ))}
          </M.div>

          {/* CTA Button */}
          <M.div variants={textItemVariants}>
            <Link
              to={`/?cat=${encodeURIComponent(category.catalogCat)}#interior-catalog`}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl apex-btn-electric text-white text-sm font-bold transition-all duration-300 shadow-[0_10px_30px_rgba(255,77,0,0.28)] hover:shadow-[0_14px_38px_rgba(255,77,0,0.48)]"
            >
              <span>مشاهده محصولات این دسته</span>
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </M.div>
        </M.div>
      </div>
    </section>
  );
}

export default function Categories() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.lang = 'fa';
    document.documentElement.dir = 'rtl';
    document.title = 'دسته‌بندی‌های تخصصی کابین | اپکس موتور';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const scrollToCategory = (id) => {
    setActiveFilter(id);
    if (id === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="apex-app" dir="rtl">
        {/* Top Scroll Progress Bar */}
        <M.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] apex-bar-electric origin-right z-50 pointer-events-none"
        />

        {/* Sticky Glassmorphic Header */}
        <header className="fixed top-0 inset-x-0 z-40 bg-obsidian/80 backdrop-blur-xl border-b apex-border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20 gap-4">
              <Link to="/" className="flex items-center gap-3 group shrink-0">
                <ApexLogo />
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tight text-white leading-none">
                    اپکس موتور
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.22em] text-electric uppercase mt-1">
                    APEX MOTOR
                  </span>
                </div>
              </Link>

              <nav className="hidden lg:flex items-center gap-8 text-sm font-medium apex-text-muted">
                <Link
                  to="/"
                  className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all"
                >
                  صفحه اصلی
                </Link>
                <Link
                  to="/categories"
                  className="text-white font-semibold relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-full after:h-0.5 after:bg-electric"
                >
                  دسته‌بندی‌ها
                </Link>
                <Link
                  to="/#interior-catalog"
                  className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all"
                >
                  کاتالوگ کابین
                </Link>
                <Link
                  to="/#showcase"
                  className="hover:text-white transition-colors relative py-2 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-0.5 after:bg-electric hover:after:w-full after:transition-all"
                >
                  مشاوره تیونینگ
                </Link>
              </nav>

              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  to="/#interior-catalog"
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-graphite-light/80 border apex-border-subtle text-xs sm:text-sm font-semibold text-white hover:border-electric/60 transition-all"
                >
                  <span>مشاهده فروشگاه</span>
                  <ArrowLeft className="w-4 h-4 text-electric" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label="منو"
                  className="lg:hidden p-2.5 rounded-xl bg-graphite-light/80 border apex-border-subtle apex-text-muted hover:text-white transition-all"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <M.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: APEX_EASE_SAFE }}
                className="lg:hidden bg-graphite border-t apex-border-subtle overflow-hidden"
              >
                <div className="px-4 py-4 space-y-2">
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft"
                  >
                    صفحه اصلی
                  </Link>
                  <Link
                    to="/categories"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-bold text-electric bg-electric/10 border border-electric/30"
                  >
                    دسته‌بندی‌های تخصصی
                  </Link>
                  <Link
                    to="/#interior-catalog"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft"
                  >
                    کاتالوگ کابین
                  </Link>
                  <Link
                    to="/#showcase"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium apex-text-muted hover:text-white apex-surface-soft"
                  >
                    مشاوره تیونینگ
                  </Link>
                </div>
              </M.div>
            )}
          </AnimatePresence>
        </header>

        {/* Page Hero Header */}
        <section className="relative pt-28 sm:pt-32 pb-12 sm:pb-16 border-b apex-border-hair overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-1/4 w-[480px] h-[280px] rounded-full bg-electric/15 blur-[140px]"
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
            {/* Breadcrumb */}
            <M.nav
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: SNAP_EASE }}
              className="flex items-center gap-2 text-xs apex-text-muted mb-6"
            >
              <Link to="/" className="hover:text-white transition-colors">
                صفحه اصلی
              </Link>
              <ChevronLeft className="w-3.5 h-3.5 text-white/30" />
              <span className="text-electric font-semibold">دسته‌بندی‌های تخصصی کابین</span>
            </M.nav>

            {/* Hero Copy & Trust Stats */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 sm:gap-8">
              <M.div
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.72, ease: HEAVY_EASE }}
                className="max-w-2xl"
              >
                <div className="inline-flex items-center gap-2.5 text-xs font-bold text-electric mb-3">
                  <span className="w-7 h-[2px] bg-electric rounded-full" />
                  <span>دسته‌بندی‌های تخصصی کابین</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.2] mb-4">
                  تمام جزئیات فضای داخلی خودرو
                </h1>
                <p className="text-sm sm:text-base apex-text-muted leading-relaxed">
                  از فرمان‌های کربن خشک و صندلی‌های اسپرت تا نورپردازی ۶۴ رنگ و گجت‌های هوشمند
                  کاکپیت؛ هر بخش کابین را با دقت مهندسی و قطعات فابریک ارتقا دهید.
                </p>
              </M.div>

              <M.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: SNAP_EASE }}
                className="flex flex-wrap gap-2.5 sm:gap-3"
              >
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-graphite border apex-border-subtle">
                  <Layers className="w-4 h-4 text-electric shrink-0" />
                  <span className="text-xs text-white/85">۶ دسته تخصصی</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-graphite border apex-border-subtle">
                  <Sparkles className="w-4 h-4 text-electric shrink-0" />
                  <span className="text-xs text-white/85">۱۰۰+ محصول فعال</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-graphite border apex-border-subtle">
                  <ShieldCheck className="w-4 h-4 text-electric shrink-0" />
                  <span className="text-xs text-white/85">نصب فابریک و گارانتی</span>
                </div>
              </M.div>
            </div>

            {/* Quick-Jump Pills (Mobile swipeable) */}
            <M.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease: SNAP_EASE }}
              className="mt-8 sm:mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            >
              <span className="inline-flex items-center gap-1.5 text-xs apex-text-muted ml-1 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-electric" />
                پرش سریع:
              </span>
              <button
                type="button"
                onClick={() => scrollToCategory('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-electric text-white shadow-[0_0_20px_rgba(255,77,0,0.35)]'
                    : 'bg-graphite text-white/80 hover:text-white border apex-border-subtle'
                }`}
              >
                همه دسته‌ها
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollToCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                    activeFilter === cat.id
                      ? 'bg-electric text-white shadow-[0_0_20px_rgba(255,77,0,0.35)]'
                      : 'bg-graphite text-white/80 hover:text-white border apex-border-subtle'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </M.div>
          </div>
        </section>

        {/* Alternating 3D Category Rows */}
        <main>
          {CATEGORIES.map((category, idx) => (
            <CategoryRow key={category.id} category={category} rowIndex={idx} />
          ))}
        </main>

        {/* Bottom CTA Strip */}
        <section className="py-16 sm:py-20 apex-band">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
              آماده ارتقای کابین خودروی خود هستید؟
            </h2>
            <p className="text-sm sm:text-base apex-text-muted max-w-xl mx-auto mb-7 leading-relaxed">
              تمام محصولات با ضمانت اصالت متریال، نصب فابریک سوکت‌به‌سوکت و امکان انتخاب رنگ دوخت
              سفارشی عرضه می‌شوند.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/#interior-catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl apex-btn-electric text-white text-sm font-bold shadow-[0_10px_30px_rgba(255,77,0,0.3)] hover:shadow-[0_14px_38px_rgba(255,77,0,0.5)] transition-all"
              >
                <span>ورود به کاتالوگ کامل کابین</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link
                to="/#vip-booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-graphite border apex-border-subtle hover:border-electric/50 text-white text-sm font-semibold transition-all"
              >
                <span>درخواست مشاوره تخصصی</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Compact Matching Footer */}
        <footer className="apex-footer py-10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs apex-text-muted">
            <div className="flex items-center gap-3">
              <ApexLogo />
              <div>
                <span className="text-sm font-black text-white block leading-none">اپکس موتور</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-electric uppercase">
                  APEX MOTOR
                </span>
              </div>
            </div>
            <p>© ۱۴۰۴ اپکس موتور (APEX MOTOR). تمامی حقوق محفوظ است.</p>
            <Link to="/" className="text-electric hover:text-electric-light font-semibold transition-colors">
              بازگشت به صفحه اصلی
            </Link>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

const APEX_EASE_SAFE = HEAVY_EASE;
