/**
 * Danjeh Home content — the built-in fallback catalog for the architecture,
 * interior-design and curtain-boutique site.
 *
 * When the template runs inside Joorchin and the studio has published rows in
 * the editorial models (joorchin/models.json), pages render those rows instead
 * (see src/site/content.js). This file keeps the site complete before that.
 *
 * IMPORTANT: every project, team profile and Instagram tile below is SAMPLE
 * content (isSample: true) that demonstrates the structure. It is labelled as
 * such on the site and must be replaced with the studio's authentic material.
 * No completed projects, testimonials, awards, credentials or statistics are
 * claimed here.
 *
 * Image fields are asset keys from joorchin/assets.json, resolved by image().
 * Text fields are bilingual ({en, fa}); the site is Persian-first (RTL).
 */

/** Bilingual label helper. */
export const L = (en, fa) => ({ en, fa });

/* ------------------------------------------------------------------ studio */

/** Studio contact defaults (overridable by the studio_settings model). */
export const STUDIO = {
  phone: "+98 911 000 0000",
  phoneIsSample: true,
  whatsapp: "989110000000",
  email: "",
  instagramHandle: "danjeh.home.design",
  instagramUrl: "https://www.instagram.com/danjeh.home.design/",
  address: L(
    "Lahijan, Kamarbandi, corner of Golestan 17, Khaneh Danjeh Building",
    "لاهیجان، کمربندی، نبش گلستان ۱۷، ساختمان خانه دانژه",
  ),
  addressConfirmed: false,
  hours: L("Visits by appointment — please call ahead.", "بازدید حضوری با هماهنگی قبلی"),
  // Approximate centre of Lahijan until the studio confirms its exact pin.
  mapLat: 37.2072,
  mapLng: 50.0035,
};

// Backwards-compatible named exports used across the site.
export const INSTAGRAM_HANDLE = STUDIO.instagramHandle;
export const INSTAGRAM_URL = STUDIO.instagramUrl;
export const WHATSAPP_NUMBER = STUDIO.whatsapp;
export const PHONE_DISPLAY = STUDIO.phone;
export const STUDIO_ADDRESS = STUDIO.address;

/* ------------------------------------------------------------------ filters */

export const PROJECT_FILTERS = [
  { slug: "all", label: L("All projects", "همه پروژه‌ها") },
  { slug: "architecture", label: L("Architecture", "معماری") },
  { slug: "interior", label: L("Interior design", "طراحی داخلی") },
  { slug: "residential", label: L("Residential", "مسکونی") },
  { slug: "commercial", label: L("Commercial", "تجاری") },
  { slug: "renovation", label: L("Renovation", "بازسازی") },
  { slug: "design-build", label: L("Design & build", "طراحی و اجرا") },
];

export const CURTAIN_FILTERS = [
  { slug: "all", label: L("All collections", "همه مجموعه‌ها") },
  { slug: "sheer", label: L("Sheer", "حریر و شفاف") },
  { slug: "blackout", label: L("Blackout", "بلک‌اوت") },
  { slug: "modern", label: L("Modern", "مدرن") },
  { slug: "classic", label: L("Classic", "کلاسیک") },
  { slug: "linen", label: L("Natural linen", "لینن طبیعی") },
];

const F = Object.fromEntries(PROJECT_FILTERS.map((f) => [f.slug, f.label]));
const C = Object.fromEntries(CURTAIN_FILTERS.map((f) => [f.slug, f.label]));

/* ------------------------------------------------------------------ projects */

const STATUS = {
  done: L("Completed (sample)", "تکمیل‌شده (نمونه)"),
  building: L("Under construction (sample)", "در حال اجرا (نمونه)"),
  design: L("In design (sample)", "در مرحله طراحی (نمونه)"),
};

const progress = (pcts) =>
  [
    L("Consultation & brief", "مشاوره و شناخت نیازها"),
    L("Concept design", "طراحی مفهومی"),
    L("3D design", "طراحی سه‌بعدی"),
    L("Material selection", "انتخاب متریال"),
    L("Execution & supervision", "اجرا و نظارت"),
    L("Handover", "تحویل پروژه"),
  ].map((label, i) => ({ label, pct: pcts[i] ?? 0 }));

const specs = (area, type, scope) => [
  { label: L("Approximate area", "متراژ تقریبی"), value: area },
  { label: L("Location", "موقعیت"), value: L("Lahijan, Gilan", "لاهیجان، گیلان") },
  { label: L("Project type", "نوع پروژه"), value: type },
  { label: L("Scope", "دامنه خدمات"), value: scope },
];

export const PROJECTS = [
  {
    id: "villa-hayat",
    title: L("Courtyard Villa", "ویلای حیاط مرکزی"),
    category: F.architecture,
    tags: [F.residential, F["design-build"]],
    location: L("Lahijan, Gilan", "لاهیجان، گیلان"),
    status: STATUS.done,
    area: L("about 420 m²", "حدود ۴۲۰ متر مربع"),
    areaValue: 420,
    image: "project-villa",
    heroImage: "project-villa",
    gallery: ["project-villa", "project-house", "intro-main", "hero"],
    drawings: ["drawing-plan", "sketch-concept"],
    moodboard: ["moodboard"],
    renders: ["render-3d"],
    beforeImage: "construction",
    afterImage: "project-villa",
    overview: L(
      "A family villa organised around a central courtyard, where daylight, privacy and the greenery of Gilan meet. The living spaces open towards the garden while the private rooms keep their distance.",
      "ویلایی خانوادگی که حول یک حیاط مرکزی شکل گرفته است؛ جایی که نور روز، حریم خصوصی و سرسبزی گیلان به هم می‌رسند. فضاهای نشیمن رو به باغ گشوده می‌شوند و اتاق‌های خصوصی فاصله آرام خود را حفظ می‌کنند.",
    ),
    concept: L(
      "The courtyard is the heart of the plan: every room borrows light and cross-ventilation from it, answering the humid climate of the north. Warm timber, travertine and cream plaster keep the architecture calm and timeless.",
      "حیاط، قلب پلان است؛ هر فضا نور و کوران هوا را از آن وام می‌گیرد تا پاسخی به اقلیم مرطوب شمال باشد. چوب گرم، سنگ تراورتن و گچ کرم، معماری را آرام و ماندگار نگه می‌دارند.",
    ),
    specs: specs(L("about 420 m²", "حدود ۴۲۰ متر مربع"), L("Residential villa", "ویلای مسکونی"), L("Architecture, interior, execution", "معماری، داخلی و اجرا")),
    materials: [
      { name: L("Travertine stone", "سنگ تراورتن") },
      { name: L("Oak timber", "چوب بلوط") },
      { name: L("Cream lime plaster", "گچ آهکی کرم") },
      { name: L("Linen sheers", "حریر لینن") },
    ],
    progress: progress([100, 100, 100, 100, 100, 100]),
    featured: true,
    isSample: true,
  },
  {
    id: "interior-aram",
    title: L("Calm Apartment", "آپارتمان آرامش"),
    category: F.interior,
    tags: [F.residential],
    location: L("Lahijan, Gilan", "لاهیجان، گیلان"),
    status: STATUS.done,
    area: L("about 180 m²", "حدود ۱۸۰ متر مربع"),
    areaValue: 180,
    image: "project-living",
    heroImage: "project-living",
    gallery: ["project-living", "project-bedroom", "intro-main"],
    drawings: ["drawing-plan"],
    moodboard: ["moodboard"],
    renders: ["render-3d"],
    beforeImage: "before-room",
    afterImage: "project-living",
    overview: L(
      "The interior of a family apartment where cream tones, timber and warm light turn the living room into a quiet, private stage for everyday life.",
      "طراحی داخلی یک آپارتمان خانوادگی که در آن رنگ‌های کرم، چوب و نور گرم، نشیمن را به صحنه‌ای آرام و خصوصی برای زندگی روزمره تبدیل می‌کنند.",
    ),
    concept: L(
      "A restrained palette and concealed storage keep the rooms uncluttered, so furniture, light and texture can speak for themselves.",
      "پالت رنگی محدود و فضاهای ذخیره‌سازی پنهان، اتاق‌ها را خلوت نگه می‌دارند تا مبلمان، نور و بافت‌ها خودشان سخن بگویند.",
    ),
    specs: specs(L("about 180 m²", "حدود ۱۸۰ متر مربع"), L("Apartment", "آپارتمان"), L("Interior design & execution", "طراحی و اجرای داخلی")),
    materials: [
      { name: L("Walnut veneer", "روکش چوب گردو") },
      { name: L("Bouclé upholstery", "پارچه بوکله") },
      { name: L("Wool rug", "فرش پشمی") },
      { name: L("Burgundy velvet accents", "جزئیات مخمل زرشکی") },
    ],
    progress: progress([100, 100, 100, 100, 100, 100]),
    featured: true,
    isSample: true,
  },
  {
    id: "cafe-sabz",
    title: L("Garden Café", "کافه باغ"),
    category: F.commercial,
    tags: [F.interior, F["design-build"]],
    location: L("Lahijan, Gilan", "لاهیجان، گیلان"),
    status: STATUS.done,
    area: L("about 220 m²", "حدود ۲۲۰ متر مربع"),
    areaValue: 220,
    image: "project-cafe",
    heroImage: "project-cafe",
    gallery: ["project-cafe", "project-house", "project-living"],
    drawings: ["drawing-plan", "sketch-concept"],
    moodboard: ["moodboard"],
    renders: ["render-3d"],
    beforeImage: "before-room",
    afterImage: "project-cafe",
    overview: L(
      "A café interior that balances planting, daylight and quiet seating zones — a commercial space designed for people to stay.",
      "طراحی داخلی کافه‌ای که گیاه، نور روز و فضاهای نشستن آرام را در تعادل قرار می‌دهد؛ فضایی تجاری که برای ماندن طراحی شده است.",
    ),
    concept: L(
      "A light palette, a planted wall and slatted timber screens keep the room warm and lively, with a window counter facing the street.",
      "پالت روشن، دیوار سبز و جداکننده‌های چوبی، فضا را گرم و زنده نگه می‌دارند و پیشخوانی کنار پنجره، کافه را با خیابان پیوند می‌دهد.",
    ),
    specs: specs(L("about 220 m²", "حدود ۲۲۰ متر مربع"), L("Commercial — café", "تجاری — کافه"), L("Design & build", "طراحی و اجرا")),
    materials: [
      { name: L("Light ceramic tile", "کاشی روشن") },
      { name: L("Planted wall", "دیوار سبز") },
      { name: L("Oak slat screens", "جداکننده چوب بلوط") },
      { name: L("Warm lighting", "نورپردازی گرم") },
    ],
    progress: progress([100, 100, 100, 100, 100, 100]),
    featured: true,
    isSample: true,
  },
  {
    id: "kitchen-marble",
    title: L("Stone Kitchen", "آشپزخانه سنگی"),
    category: F.renovation,
    tags: [F.residential, F.interior],
    location: L("Lahijan, Gilan", "لاهیجان، گیلان"),
    status: STATUS.building,
    area: L("about 65 m²", "حدود ۶۵ متر مربع"),
    areaValue: 65,
    image: "project-kitchen",
    heroImage: "project-kitchen",
    gallery: ["project-kitchen", "project-living"],
    drawings: ["drawing-plan"],
    moodboard: ["moodboard"],
    renders: ["render-3d"],
    beforeImage: "before-room",
    afterImage: "project-kitchen",
    overview: L(
      "Renovating a dark, closed kitchen into a bright and practical space where stone and timber sit together in one quiet composition.",
      "بازسازی آشپزخانه‌ای تاریک و بسته و تبدیل آن به فضایی روشن و کاربردی که در آن سنگ و چوب در ترکیبی آرام کنار هم قرار می‌گیرند.",
    ),
    concept: L(
      "A stone island, timber cabinetry and layered lighting make the kitchen a place where cooking and family life share the same scene.",
      "جزیره سنگی، کابینت چوبی و نورپردازی لایه‌لایه، آشپزخانه را به جایی تبدیل می‌کنند که آشپزی و زندگی خانوادگی در یک صحنه جریان دارند.",
    ),
    specs: specs(L("about 65 m²", "حدود ۶۵ متر مربع"), L("Kitchen renovation", "بازسازی آشپزخانه"), L("Renovation & supervision", "بازسازی و نظارت")),
    materials: [
      { name: L("Honed stone worktop", "صفحه سنگ مات") },
      { name: L("Oak cabinetry", "کابینت چوب بلوط") },
      { name: L("Brushed brass fittings", "یراق برنجی مات") },
    ],
    progress: progress([100, 100, 100, 100, 60, 0]),
    featured: false,
    isSample: true,
  },
  {
    id: "bedroom-aramesh",
    title: L("Quiet Bedroom Suite", "سوئیت خواب آرام"),
    category: F.interior,
    tags: [F.residential, F.renovation],
    location: L("Lahijan, Gilan", "لاهیجان، گیلان"),
    status: STATUS.done,
    area: L("about 40 m²", "حدود ۴۰ متر مربع"),
    areaValue: 40,
    image: "project-bedroom",
    heroImage: "project-bedroom",
    gallery: ["project-bedroom", "curtain-hero", "curtain-sheer"],
    drawings: ["drawing-plan"],
    moodboard: ["moodboard"],
    renders: ["render-3d"],
    beforeImage: "before-room",
    afterImage: "project-bedroom",
    overview: L(
      "A master bedroom reworked around rest: soft textiles, filtered daylight and bespoke curtains from the Danjeh Home boutique.",
      "اتاق خواب اصلی که حول مفهوم آسایش بازطراحی شده است: منسوجات نرم، نور روز فیلترشده و پرده‌های سفارشی بوتیک دانژه هوم.",
    ),
    concept: L(
      "Layered sheer and blackout curtains let the room move from bright morning to complete darkness, while timber and linen keep it warm.",
      "ترکیب پرده حریر و بلک‌اوت به اتاق اجازه می‌دهد از نور صبحگاهی تا تاریکی کامل تغییر کند و چوب و لینن، گرمای فضا را حفظ می‌کنند.",
    ),
    specs: specs(L("about 40 m²", "حدود ۴۰ متر مربع"), L("Bedroom suite", "سوئیت خواب"), L("Interior & curtains", "طراحی داخلی و پرده")),
    materials: [
      { name: L("Linen bedding", "منسوجات لینن") },
      { name: L("Sheer + blackout curtain layers", "پرده دولایه حریر و بلک‌اوت") },
      { name: L("Upholstered headboard", "تاج تخت پارچه‌ای") },
    ],
    progress: progress([100, 100, 100, 100, 100, 100]),
    featured: false,
    isSample: true,
  },
  {
    id: "house-hayat",
    title: L("Forest Edge House", "خانه لبه جنگل"),
    category: F.architecture,
    tags: [F.residential, F["design-build"]],
    location: L("Around Lahijan, Gilan", "حوالی لاهیجان، گیلان"),
    status: STATUS.design,
    area: L("about 300 m²", "حدود ۳۰۰ متر مربع"),
    areaValue: 300,
    image: "project-house",
    heroImage: "project-house",
    gallery: ["project-house", "sketch-concept", "render-3d"],
    drawings: ["sketch-concept", "drawing-plan"],
    moodboard: ["moodboard"],
    renders: ["render-3d"],
    beforeImage: "construction",
    afterImage: "project-house",
    overview: L(
      "A house at the edge of the forest, designed to frame the trees and the changing light of the seasons.",
      "خانه‌ای در لبه جنگل که برای قاب گرفتن درختان و نور متغیر فصل‌ها طراحی شده است.",
    ),
    concept: L(
      "Deep roof overhangs protect the facade from rain, while tall openings bring the forest inside. The project is currently in the design phase.",
      "پیش‌آمدگی عمیق بام، نما را از باران محافظت می‌کند و بازشوهای بلند، جنگل را به درون خانه می‌آورند. این پروژه در مرحله طراحی است.",
    ),
    specs: specs(L("about 300 m²", "حدود ۳۰۰ متر مربع"), L("Residential house", "خانه مسکونی"), L("Architecture & design-build", "معماری و طراحی و اجرا")),
    materials: [
      { name: L("Exposed concrete", "بتن نمایان") },
      { name: L("Charred timber cladding", "نمای چوب سوخته") },
      { name: L("Slim steel window frames", "قاب پنجره فلزی باریک") },
    ],
    progress: progress([100, 100, 70, 20, 0, 0]),
    featured: true,
    isSample: true,
  },
];

/* ------------------------------------------------------------------ curtains */

const hex = (en, fa, h) => ({ en, fa, hex: h });

export const CURTAINS = [
  {
    id: "voile-ivory",
    name: L("Ivory Voile", "حریر عاجی"),
    collection: C.sheer,
    tags: [C.sheer, C.modern],
    style: L("Modern", "مدرن"),
    fabric: L("Fine voile", "حریر وال"),
    opacity: L("Sheer — softly diffuses daylight", "شفاف — نور روز را نرم پخش می‌کند"),
    opacityPct: 15,
    image: "curtain-sheer",
    gallery: ["curtain-sheer", "fabric-silk", "curtain-hero"],
    description: L(
      "A weightless ivory voile that softens daylight without hiding the view — the quiet first layer of every window.",
      "حریری سبک به رنگ عاجی که نور روز را بدون پنهان کردن منظره نرم می‌کند؛ نخستین لایه آرام هر پنجره.",
    ),
    colors: [hex("Ivory", "عاجی", "#F4EFE6"), hex("Warm white", "سفید گرم", "#FAF9F6"), hex("Sand", "شنی", "#D0C2B4")],
    features: [L("Floor-to-ceiling drop", "ارتفاع کف تا سقف"), L("Wave or pinch pleat", "چین موجی یا چین دوبل"), L("Pairs with blackout", "قابل ترکیب با بلک‌اوت")],
    isSample: true,
  },
  {
    id: "velvet-burgundy",
    name: L("Burgundy Velvet", "مخمل زرشکی"),
    collection: C.blackout,
    tags: [C.blackout, C.classic],
    style: L("Classic", "کلاسیک"),
    fabric: L("Heavy velvet with blackout lining", "مخمل سنگین با آستر بلک‌اوت"),
    opacity: L("Blackout — blocks almost all light", "بلک‌اوت — تقریباً تمام نور را مسدود می‌کند"),
    opacityPct: 98,
    image: "curtain-blackout",
    gallery: ["curtain-blackout", "fabric-velvet", "curtain-hero"],
    description: L(
      "Deep burgundy velvet with generous folds and a full blackout lining — warmth, acoustic softness and complete darkness.",
      "مخمل زرشکی عمیق با چین‌های پرحجم و آستر کامل بلک‌اوت؛ گرما، نرمی صوتی و تاریکی کامل.",
    ),
    colors: [hex("Burgundy", "زرشکی", "#601D32"), hex("Charcoal", "زغالی", "#242424"), hex("Nude cream", "کرم نود", "#E6D5C3")],
    features: [L("Full blackout lining", "آستر کامل بلک‌اوت"), L("Thermal & acoustic", "عایق حرارتی و صوتی"), L("Motorised track option", "امکان ریل برقی")],
    isSample: true,
  },
  {
    id: "linen-natural",
    name: L("Natural Linen", "لینن طبیعی"),
    collection: C.linen,
    tags: [C.linen, C.modern],
    style: L("Modern", "مدرن"),
    fabric: L("Washed linen blend", "لینن شسته ترکیبی"),
    opacity: L("Light-filtering", "نیمه‌شفاف"),
    opacityPct: 55,
    image: "fabric-linen",
    gallery: ["fabric-linen", "curtain-hero", "project-living"],
    description: L(
      "A relaxed, washed linen with a natural slub — honest texture for calm living rooms and bedrooms.",
      "لینن شسته با بافت طبیعی و نامنظم؛ بافتی صادق برای نشیمن‌ها و اتاق‌خواب‌های آرام.",
    ),
    colors: [hex("Flax", "کتانی", "#D9CBB6"), hex("Nude cream", "کرم نود", "#E6D5C3"), hex("Stone", "سنگی", "#B8AC9C")],
    features: [L("Natural texture", "بافت طبیعی"), L("Soft, relaxed drape", "افتادگی نرم و آزاد"), L("Optional lining", "آستر اختیاری")],
    isSample: true,
  },
  {
    id: "satin-champagne",
    name: L("Champagne Satin", "ساتن شامپاینی"),
    collection: C.classic,
    tags: [C.classic],
    style: L("Classic", "کلاسیک"),
    fabric: L("Satin with a soft sheen", "ساتن با درخشش ملایم"),
    opacity: L("Semi-opaque", "نیمه‌تیره"),
    opacityPct: 70,
    image: "fabric-satin",
    gallery: ["fabric-satin", "curtain-hero", "project-bedroom"],
    description: L(
      "A champagne satin that catches evening light with a quiet sheen — for formal living and dining rooms.",
      "ساتنی به رنگ شامپاینی که نور غروب را با درخششی آرام بازتاب می‌دهد؛ مناسب پذیرایی و ناهارخوری‌های رسمی.",
    ),
    colors: [hex("Champagne", "شامپاینی", "#E3D3B5"), hex("Pearl", "مرواریدی", "#EFE9DF"), hex("Taupe", "طوسی گرم", "#A39383")],
    features: [L("Subtle sheen", "درخشش ملایم"), L("Classic pinch pleat", "چین دوبل کلاسیک"), L("Tie-backs available", "امکان دستک پرده")],
    isSample: true,
  },
  {
    id: "silk-sheer-sand",
    name: L("Sand Silk Sheer", "حریر ابریشمی شنی"),
    collection: C.sheer,
    tags: [C.sheer, C.classic],
    style: L("Classic", "کلاسیک"),
    fabric: L("Silk-touch sheer", "حریر با لطافت ابریشم"),
    opacity: L("Sheer — warm filtered light", "شفاف — نور گرم و فیلترشده"),
    opacityPct: 25,
    image: "fabric-silk",
    gallery: ["fabric-silk", "curtain-sheer", "curtain-hero"],
    description: L(
      "A silk-touch sheer in warm sand that turns late-afternoon light golden — ideal for west-facing windows.",
      "حریری با لطافت ابریشم به رنگ شنی گرم که نور عصر را طلایی می‌کند؛ مناسب پنجره‌های رو به غرب.",
    ),
    colors: [hex("Sand", "شنی", "#D0C2B4"), hex("Ivory", "عاجی", "#F4EFE6"), hex("Blush", "صورتی خاکی", "#E2C7BC")],
    features: [L("Silk-touch hand", "لطافت ابریشمی"), L("Golden light", "نور طلایی"), L("Custom heights", "ارتفاع سفارشی")],
    isSample: true,
  },
  {
    id: "blackout-modern-charcoal",
    name: L("Charcoal Blackout", "بلک‌اوت زغالی"),
    collection: C.blackout,
    tags: [C.blackout, C.modern],
    style: L("Modern", "مدرن"),
    fabric: L("Woven blackout", "بلک‌اوت بافته"),
    opacity: L("Blackout", "بلک‌اوت"),
    opacityPct: 99,
    image: "curtain-blackout",
    gallery: ["curtain-blackout", "fabric-linen", "project-bedroom"],
    description: L(
      "A matte woven blackout with a clean, architectural fall — for bedrooms, home cinemas and offices.",
      "بلک‌اوت بافته با سطح مات و افتادگی تمیز و معمارانه؛ برای اتاق خواب، سینمای خانگی و دفتر کار.",
    ),
    colors: [hex("Charcoal", "زغالی", "#242424"), hex("Soft beige", "بژ ملایم", "#D0C2B4"), hex("Burgundy", "زرشکی", "#601D32")],
    features: [L("Matte finish", "سطح مات"), L("Ripplefold track", "ریل چین موجی"), L("Room-darkening", "تاریکی کامل اتاق")],
    isSample: true,
  },
  {
    id: "velvet-classic-cream",
    name: L("Cream Velvet", "مخمل کرم"),
    collection: C.classic,
    tags: [C.classic],
    style: L("Classic", "کلاسیک"),
    fabric: L("Soft velvet", "مخمل نرم"),
    opacity: L("Semi-opaque", "نیمه‌تیره"),
    opacityPct: 80,
    image: "fabric-velvet",
    gallery: ["fabric-velvet", "curtain-hero"],
    description: L(
      "A soft velvet available in cream and burgundy, with deep folds that give formal rooms a sense of depth.",
      "مخملی نرم در رنگ‌های کرم و زرشکی با چین‌های عمیق که به فضاهای رسمی عمق و شکوه می‌دهد.",
    ),
    colors: [hex("Nude cream", "کرم نود", "#E6D5C3"), hex("Burgundy", "زرشکی", "#601D32")],
    features: [L("Deep folds", "چین‌های عمیق"), L("Rich texture", "بافت غنی"), L("Optional blackout lining", "آستر بلک‌اوت اختیاری")],
    isSample: true,
  },
  {
    id: "linen-sheer-layer",
    name: L("Linen Sheer Layer", "حریر لینن"),
    collection: C.linen,
    tags: [C.linen, C.sheer, C.modern],
    style: L("Modern", "مدرن"),
    fabric: L("Linen-look sheer", "حریر با بافت لینن"),
    opacity: L("Sheer", "شفاف"),
    opacityPct: 30,
    image: "curtain-hero",
    gallery: ["curtain-hero", "curtain-sheer", "fabric-linen"],
    description: L(
      "A linen-look sheer that combines the honesty of natural fibre with the lightness of voile.",
      "حریری با بافت لینن که صداقت الیاف طبیعی را با سبکی حریر ترکیب می‌کند.",
    ),
    colors: [hex("Warm white", "سفید گرم", "#FAF9F6"), hex("Flax", "کتانی", "#D9CBB6")],
    features: [L("Natural look", "ظاهر طبیعی"), L("Light & airy", "سبک و پرنور"), L("Layer-ready", "مناسب ترکیب دولایه")],
    isSample: true,
  },
];

/** Fabric & texture gallery for the boutique. */
export const FABRICS = [
  { id: "voile", name: L("Voile", "حریر وال"), texture: L("Weightless, translucent", "بسیار سبک و شفاف"), image: "curtain-sheer", colors: [hex("Ivory", "عاجی", "#F4EFE6"), hex("Sand", "شنی", "#D0C2B4")] },
  { id: "linen", name: L("Linen", "لینن"), texture: L("Natural slub, matte", "بافت طبیعی و مات"), image: "fabric-linen", colors: [hex("Flax", "کتانی", "#D9CBB6"), hex("Stone", "سنگی", "#B8AC9C")] },
  { id: "satin", name: L("Satin", "ساتن"), texture: L("Fluid with a soft sheen", "روان با درخشش ملایم"), image: "fabric-satin", colors: [hex("Champagne", "شامپاینی", "#E3D3B5"), hex("Pearl", "مرواریدی", "#EFE9DF")] },
  { id: "silk", name: L("Silk-touch", "حریر ابریشمی"), texture: L("Soft, warm glow", "نرم با تابش گرم"), image: "fabric-silk", colors: [hex("Sand", "شنی", "#D0C2B4"), hex("Blush", "صورتی خاکی", "#E2C7BC")] },
  { id: "velvet", name: L("Velvet", "مخمل"), texture: L("Deep pile, rich colour", "پرز عمیق و رنگ غنی"), image: "fabric-velvet", colors: [hex("Burgundy", "زرشکی", "#601D32"), hex("Nude cream", "کرم نود", "#E6D5C3")] },
  { id: "blackout", name: L("Blackout", "بلک‌اوت"), texture: L("Dense weave, room-darkening", "بافت متراکم و تاریک‌کننده"), image: "curtain-blackout", colors: [hex("Charcoal", "زغالی", "#242424"), hex("Burgundy", "زرشکی", "#601D32")] },
];

/* ------------------------------------------------------------------ services */

/** The seven core services from the studio brief. */
export const SERVICES = [
  {
    id: "architecture",
    title: L("Architectural design", "طراحی معماری"),
    summary: L(
      "From the first sketch to construction drawings: plans and facades that respect the site, the climate of Gilan and the way you live.",
      "از نخستین اسکیس تا نقشه‌های اجرایی: پلان و نمایی که به زمین، اقلیم گیلان و شیوه زندگی شما احترام می‌گذارد.",
    ),
    scope: [L("Site analysis", "تحلیل زمین"), L("Concept & plans", "کانسپت و پلان‌ها"), L("Facade design", "طراحی نما"), L("Construction drawings", "نقشه‌های اجرایی")],
    image: "service-architecture",
  },
  {
    id: "interior",
    title: L("Interior design", "طراحی داخلی"),
    summary: L(
      "Complete interiors — layout, lighting, furniture and finishes — designed down to the last detail.",
      "طراحی داخلی کامل؛ چیدمان، نورپردازی، مبلمان و نازک‌کاری، تا آخرین جزئیات.",
    ),
    scope: [L("Space planning", "چیدمان فضا"), L("Lighting design", "طراحی نور"), L("Furniture & joinery", "مبلمان و کابینت"), L("3D visualisation", "تصویرسازی سه‌بعدی")],
    image: "service-interior",
  },
  {
    id: "design-build",
    title: L("Project design & execution", "طراحی و اجرای پروژه"),
    summary: L(
      "Design and construction by one accountable team, with clear phases and regular visual progress reports.",
      "طراحی و ساخت با یک تیم مسئول، با مراحل روشن و گزارش‌های تصویری منظم از پیشرفت کار.",
    ),
    scope: [L("Single point of responsibility", "مسئولیت واحد"), L("Scheduling", "برنامه‌ریزی زمانی"), L("Site supervision", "نظارت کارگاهی"), L("Progress reports", "گزارش پیشرفت")],
    image: "construction",
  },
  {
    id: "renovation",
    title: L("Renovation & remodelling", "بازسازی و نوسازی"),
    summary: L(
      "Tired spaces renewed through a coherent design and carefully supervised works.",
      "نوسازی فضاهای فرسوده با طراحی یکپارچه و اجرای دقیق و نظارت‌شده.",
    ),
    scope: [L("Condition survey", "برداشت وضع موجود"), L("Redesign", "بازطراحی"), L("Phased works", "اجرای مرحله‌ای"), L("Finishing", "نازک‌کاری")],
    image: "service-renovation",
  },
  {
    id: "materials",
    title: L("Material design & selection", "طراحی و انتخاب متریال"),
    summary: L(
      "Moodboards and real samples — stone, timber, fabric and finishes — chosen together under the light of your own space.",
      "مودبرد و نمونه‌های واقعی سنگ، چوب، پارچه و رنگ که با هم و زیر نور فضای خودتان انتخاب می‌شوند.",
    ),
    scope: [L("Moodboards", "مودبرد"), L("Physical samples", "نمونه‌های واقعی"), L("Colour palettes", "پالت رنگ"), L("Supplier coordination", "هماهنگی با تأمین‌کنندگان")],
    image: "moodboard",
  },
  {
    id: "consultation",
    title: L("Architectural consultation", "مشاوره معماری"),
    summary: L(
      "A first conversation to clarify the right direction, the scope and the next steps for your project.",
      "گفت‌وگویی نخستین برای روشن شدن مسیر درست، دامنه کار و گام‌های بعدی پروژه شما.",
    ),
    scope: [L("Needs assessment", "شناخت نیازها"), L("Feasibility", "امکان‌سنجی"), L("Design direction", "جهت‌گیری طراحی"), L("Initial estimate", "برآورد اولیه")],
    image: "studio",
  },
  {
    id: "curtains",
    title: L("Bespoke curtain design & installation", "طراحی و اجرای پرده‌های خاص"),
    summary: L(
      "On-site measuring, fabric selection, custom sewing and installation through the Danjeh Home curtain boutique.",
      "اندازه‌گیری در محل، انتخاب پارچه، دوخت سفارشی و نصب از طریق بوتیک پرده دانژه هوم.",
    ),
    scope: [L("On-site measuring", "اندازه‌گیری در محل"), L("Fabric selection", "انتخاب پارچه"), L("Custom sewing", "دوخت سفارشی"), L("Installation", "نصب")],
    image: "service-curtain",
  },
];

/* ------------------------------------------------------------------ timeline */

/** From design to execution — the six-stage project lifecycle. */
export const TIMELINE = [
  {
    title: L("Consultation & understanding needs", "مشاوره و شناخت نیازها"),
    desc: L(
      "We listen first: how you live, what you need and what the site allows. The brief is written together.",
      "ابتدا گوش می‌دهیم: شیوه زندگی، نیازها و امکانات زمین. شرح پروژه را با هم می‌نویسیم.",
    ),
    image: "studio",
    media: L("Studio meeting", "جلسه در استودیو"),
  },
  {
    title: L("Ideation & concept design", "ایده‌پردازی و طراحی مفهومی"),
    desc: L(
      "Sketches and diagrams explore the idea of the space before a single line becomes final.",
      "اسکیس‌ها و دیاگرام‌ها، ایده فضا را پیش از قطعی شدن هر خط جست‌وجو می‌کنند.",
    ),
    image: "sketch-concept",
    media: L("Architectural sketch", "اسکیس معماری"),
  },
  {
    title: L("3D design", "طراحی سه‌بعدی"),
    desc: L(
      "Three-dimensional models let you walk through the space, its light and proportions before it is built.",
      "مدل‌های سه‌بعدی به شما اجازه می‌دهند پیش از ساخت، در فضا، نور و تناسباتش قدم بزنید.",
    ),
    image: "render-3d",
    media: L("3D visualisation", "تصویر سه‌بعدی"),
  },
  {
    title: L("Material selection", "انتخاب متریال"),
    desc: L(
      "Stone, timber, fabric and colour are chosen from real samples, under real light.",
      "سنگ، چوب، پارچه و رنگ از روی نمونه‌های واقعی و زیر نور واقعی انتخاب می‌شوند.",
    ),
    image: "moodboard",
    media: L("Material moodboard", "مودبرد متریال"),
  },
  {
    title: L("Execution & supervision", "اجرا و نظارت"),
    desc: L(
      "Construction proceeds under our direct supervision, with regular visual progress reports.",
      "اجرا زیر نظارت مستقیم ما پیش می‌رود، همراه با گزارش‌های تصویری منظم از پیشرفت کار.",
    ),
    image: "construction",
    media: L("Construction photography", "عکس کارگاهی"),
  },
  {
    title: L("Project handover", "تحویل پروژه"),
    desc: L(
      "The finished space is handed over clean and complete, with its documentation.",
      "فضای تکمیل‌شده، پاکیزه و کامل همراه با مدارک پروژه تحویل داده می‌شود.",
    ),
    image: "project-villa",
    media: L("Completed project", "پروژه تکمیل‌شده"),
  },
];

/* ------------------------------------------------------------------ team */

/** Team roles — SAMPLE profiles until the studio provides real ones. */
export const TEAM = [
  {
    name: L("Lead architect (sample profile)", "معمار ارشد (پروفایل نمونه)"),
    role: L("Architecture & design direction", "معماری و هدایت طراحی"),
    bio: L(
      "Leads concept and architectural design and keeps every project faithful to its original idea.",
      "هدایت طراحی مفهومی و معماری را بر عهده دارد و وفاداری هر پروژه به ایده اولیه‌اش را حفظ می‌کند.",
    ),
    image: "team-1",
    isSample: true,
  },
  {
    name: L("Interior designer (sample profile)", "طراح داخلی (پروفایل نمونه)"),
    role: L("Interiors & materials", "طراحی داخلی و متریال"),
    bio: L(
      "Turns plans into warm, liveable interiors with close attention to material, colour and light.",
      "نقشه‌ها را با توجه دقیق به متریال، رنگ و نور به فضاهای داخلی گرم و قابل زندگی تبدیل می‌کند.",
    ),
    image: "team-2",
    isSample: true,
  },
  {
    name: L("Project manager (sample profile)", "مدیر اجرا (پروفایل نمونه)"),
    role: L("Execution & supervision", "اجرا و نظارت"),
    bio: L(
      "Coordinates site works and contractors and reports progress transparently at each stage.",
      "اجرای کارگاه و هماهنگی پیمانکاران را مدیریت می‌کند و پیشرفت کار را در هر مرحله شفاف گزارش می‌دهد.",
    ),
    image: "team-3",
    isSample: true,
  },
  {
    name: L("Curtain boutique lead (sample profile)", "مسئول بوتیک پرده (پروفایل نمونه)"),
    role: L("Bespoke curtains", "پرده‌های خاص"),
    bio: L(
      "Guides fabric selection, on-site measuring, sewing and installation for every curtain order.",
      "انتخاب پارچه، اندازه‌گیری در محل، دوخت و نصب هر سفارش پرده را همراهی می‌کند.",
    ),
    image: "team-4",
    isSample: true,
  },
];

/* ------------------------------------------------------------------ instagram */

/**
 * Instagram gallery tiles. `url` is the direct post link — left empty until
 * the studio supplies real post links, in which case tiles open the profile.
 */
export const INSTAGRAM_POSTS = [
  { image: "project-villa", caption: L("Courtyard light", "نور حیاط مرکزی"), url: "" },
  { image: "curtain-blackout", caption: L("Burgundy velvet folds", "چین‌های مخمل زرشکی"), url: "" },
  { image: "sketch-concept", caption: L("From the first sketch", "از نخستین اسکیس"), url: "" },
  { image: "moodboard", caption: L("Material selection", "انتخاب متریال"), url: "" },
  { image: "project-living", caption: L("Warm interiors", "فضای داخلی گرم"), url: "" },
  { image: "curtain-sheer", caption: L("Morning light through voile", "نور صبح از پشت حریر"), url: "" },
];

/* ------------------------------------------------------------------ forms */

/** Project types for the consultation form. */
export const PROJECT_TYPES = [
  L("Residential — villa", "مسکونی — ویلا"),
  L("Residential — apartment", "مسکونی — آپارتمان"),
  L("Commercial", "تجاری"),
  L("Office", "اداری"),
  L("Renovation", "بازسازی"),
  L("Curtains & soft furnishing", "پرده و دکوراسیون"),
  L("Other", "سایر"),
];

/** Kept for older imports: the consultation type list. */
export const CONSULT_TYPES = PROJECT_TYPES;

export const BUDGETS = [
  L("Under 500 million toman", "کمتر از ۵۰۰ میلیون تومان"),
  L("500 million – 1 billion toman", "۵۰۰ میلیون تا ۱ میلیارد تومان"),
  L("1 – 3 billion toman", "۱ تا ۳ میلیارد تومان"),
  L("Over 3 billion toman", "بیش از ۳ میلیارد تومان"),
  L("Not decided yet", "هنوز مشخص نیست"),
];
