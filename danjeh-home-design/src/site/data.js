/**
 * Danjeh Home content — the studio's catalog data for the architecture and
 * interior-design site. Image fields reference declared assets (see
 * joorchin/assets.json) through the image() helper; text is bilingual
 * ({en, fa}) so the i18n provider can render either language.
 *
 * Note: project and fabric details below are sample content that shows the
 * portfolio structure; they are replaced with the studio's official assets
 * once received.
 */

/** Bilingual label helper: pass {en, fa} or a plain string. */
export const L = (en, fa) => ({ en, fa });

export const INSTAGRAM_HANDLE = "danjeh.home.design";
export const INSTAGRAM_URL = "https://www.instagram.com/danjeh.home.design/";
export const WHATSAPP_NUMBER = "989000000000";
export const PHONE_DISPLAY = "98 911 900 00 00";
export const STUDIO_ADDRESS = {
  fa: "لاهیجان، کمربندی، نبش گلستان ۱۷",
  en: "Lahijan, Kamrbandi, corner of Golestan 17",
};
export const PROJECT_FILTERS = [
  L("All projects", "همه پروژه‌ها"),
  L("Architecture", "معماری"),
  L("Interior design", "طراحی داخلی"),
  L("Residential", "مسکونی"),
  L("Commercial", "تجاری"),
  L("Renovation", "بازسازی"),
  L("Design & build", "طراحی و اجرا"),
];
export const CURTAIN_FILTERS = [
  L("All collections", "همه مجموعه‌ها"),
  L("Silk & sheer", "حریر و شفاف"),
  L("Modern", "مدرن"),
  L("Classic", "کلاسیک"),
  L("Blackout", "بلک‌اوت"),
  L("Natural linen", "لینن طبیعی"),
];

/** Declared local image keys, resolved with the image() helper. */
const img = {
  hero: "hero",
  introMain: "intro-main",
  introSmall: "intro-small",
  curtainHero: "curtain-hero",
  fabricSatin: "fabric-satin",
  fabricLinen: "fabric-linen",
  fabricSilk: "fabric-silk",
  fabricVelvet: "fabric-velvet",
  projectVilla: "project-villa",
  projectLiving: "project-living",
  projectKitchen: "project-kitchen",
  projectBedroom: "project-bedroom",
  projectCafe: "project-cafe",
  projectHouse: "project-house",
  serviceArchitecture: "service-architecture",
  serviceInterior: "service-interior",
  serviceRenovation: "service-renovation",
  serviceCurtain: "service-curtain",
  team1: "team-1",
  team2: "team-2",
  team3: "team-3",
  team4: "team-4",
};

/** Featured portfolio projects. */
export const PROJECTS = [
  {
    id: "villa-hayat",
    title: { en: "Hayat Villa", fa: "ویلا حیات" },
    category: L("Architecture", "معماری"),
    tags: [L("Residential", "مسکونی"), L("Design & build", "طراحی و اجرا")],
    location: { en: "Lahijan, Gilan", fa: "لاهیجان، گیلان" },
    status: { en: "Delivered 2024", fa: "تحویل ۱۳۰۳" },
    year: "1403",
    area: { en: "420 m²", fa: "۴۲۰ متر مربع" },
    areaValue: 420,
    image: img.projectVilla,
    gallery: [img.projectVilla, img.projectHouse, img.introMain],
    before: { en: "Before renovation", fa: "قبل از بازسازی" },
    after: { en: "After", fa: "بعد از" },
    overview: {
      en: "A family villa around an inner courtyard: light, privacy and the green of Gilan meet in one composition, with the living hall opening onto the garden.",
      fa: "ویلای خانوادگی با حیاط میانی: نور، حریم و طراوت گیلان در یک ترکیب به هم می‌رسند و سالون در روی باغ باز می‌شود.",
    },
    concept: {
      en: "The design connects the villa's rooms around a central courtyard so every room gets cross-ventilation and natural light; wood and cream tones keep the architecture calm.",
      fa: "طراحیห้องพัก‌های ویلایรอบ حیاط میانی را به هم متصل می‌کند تا هر فضا، تهویه و نور طبیعی داشته باشد؛ چوب و رنگ‌های کرم، معماری را آرام نگه می‌دارند.",
    },
    specs: [
      { label: { en: "Area", fa: "متراژ" }, value: { en: "420 m²", fa: "۴۲۰ متر مربع" } },
      { label: { en: "Year", fa: "سال اجرا" }, value: { en: "1403", fa: "۱۴۰۳" } },
      { label: { en: "Location", fa: "موقعیت" }, value: { en: "Lahijan", fa: "لاهیجان" } },
      { label: { en: "Category", fa: "دسته" }, value: { en: "Architecture & build", fa: "معماری و اجرا" } },
    ],
    materials: [
      { name: { en: "Engineered wood panels", fa: "پانل‌های چوب کارگذاری" } },
      { name: { en: "Travertine stone", fa: "سنگ تراورتن" } },
      { name: { en: "Warm ceramic floor", fa: "سرامیک رومی گرم" } },
      { name: { en: "Cream plaster and varnish", fa: "پلاستر کرم و ورنيش" } },
    ],
    progress: [
      { label: { en: "Concept & drawings", fa: "کانسپت و نقشه‌ها" }, pct: 100 },
      { label: { en: "Architectural execution", fa: "اجرای معماری" }, pct: 100 },
      { label: { en: "Interior design", fa: "طراحی داخلی" }, pct: 100 },
      { label: { en: "Delivered", fa: "تحویل نهایی" }, pct: 100 },
    ],
    featured: true,
  },
  {
    id: "interior-aram",
    title: { en: "Aram Interior", fa: "طراحی داخلی آرامش" },
    category: L("Interior design", "طراحی داخلی"),
    tags: [L("Residential", "مسکونی"), L("Interior design", "طراحی داخلی")],
    location: { en: "Lahijan, Gilan", fa: "لاهیجان، گیلان" },
    status: { en: "Delivered 2024", fa: "تحویل ۱۳۰۳" },
    year: "1403",
    areaValue: 180,
    image: img.projectLiving,
    gallery: [img.projectLiving, img.introMain, img.projectBedroom],
    before: { en: "Before", fa: "قبل از" },
    after: { en: "After", fa: "بعد از" },
    overview: {
      en: "A calm apartment interior where cream, wood and warm light turn a shared living room into a quiet, private living scene.",
      fa: "طراحی داخلی آپارتمان آرام، جایی که کرم، چوب و نور گرم، سالن را به یک صحنه زندگی آرام و خصوصی تبدیل می‌کنند.",
    },
    concept: {
      en: "The interior uses a warm, quiet palette with hidden storage, so life and clutter stay out of each other's way.",
      fa: "طراحی داخلی از پالت گرم و آرام با ذخیره‌سازی مخفی استفاده می‌کند، تا زندگی و وسایل بر هم نشینند.",
    },
    specs: [
      { label: { en: "Area", fa: "متراژ" }, value: { en: "180 m²", fa: "۱۸۰ متر مربع" } },
      { label: { en: "Year", fa: "سال اجرا" }, value: { en: "1403", fa: "۱۴۰۳" } },
      { label: { en: "Location", fa: "موقعیت" }, value: { en: "Lahijan", fa: "لاهیجان" } },
      { label: { en: "Category", fa: "دسته" }, value: { en: "Interior design", fa: "طراحی داخلی" } },
    ],
    materials: [
      { name: { en: "Cream wall covering", fa: "پوشش دیوار کرم" } },
      { name: { en: "Walnut wood", fa: "چوب برزیلی" } },
      { name: { en: "Warm fabric sofa", fa: "مبل پارچه‌ای گرم" } },
      { name: { en: "Wool rug", fa: "کنسول و فرش پشمی" } },
    ],
    progress: [
      { label: { en: "Concept & drawings", fa: "کانسپت و نقشه‌ها" }, pct: 100 },
      { label: { en: "Interior design", fa: "طراحی داخلی" }, pct: 100 },
      { label: { en: "Delivered", fa: "تحویل نهایی" }, pct: 100 },
    ],
    featured: true,
  },
  {
    id: "cafe-sabz",
    title: { en: "Sabz Cafe", fa: "کافه سبز" },
    category: L("Commercial", "تجاری"),
    tags: [L("Commercial", "تجاری"), L("Interior design", "طراحی داخلی")],
    location: { en: "Lahijan, Gilan", fa: "لاهیجان، گیلان" },
    status: { en: "Delivered 2023", fa: "تحویل ۱۳۰۲" },
    year: "1402",
    areaValue: 220,
    image: img.projectCafe,
    gallery: [img.projectCafe, img.projectHouse, img.projectLiving],
    before: { en: "Before", fa: "قبل از" },
    after: { en: "After", fa: "بعد از" },
    overview: {
      en: "A commercial cafe whose interior balances greenery, natural light and quiet social zones for a space people stay in.",
      fa: "کافه‌ای تجاری که طراحی داخلی، گیاه، نور طبیعی وZoneهای اجتماعی آرام را متعادل می‌کند، جایی که آدم‌ها در آن بمانند.",
    },
    concept: {
      en: "A light palette, green wall and wooden screens keep the space warm and lively, with a window bar that faces the street.",
      fa: "پالت روشن، دیوار سبز و سپرهای چوبی، فضا را گرم و زنده نگه می‌دارند، با یک دکه که رو به خیابان است.",
    },
    specs: [
      { label: { en: "Area", fa: "متراژ" }, value: { en: "220 m²", fa: "۲۲۰ متر مربع" } },
      { label: { en: "Year", fa: "سال اجرا" }, value: { en: "1402", fa: "۱۴۰۲" } },
      { label: { en: "Location", fa: "موقعیت" }, value: { en: "Lahijan", fa: "لاهیجان" } },
      { label: { en: "Category", fa: "دسته" }, value: { en: "Commercial", fa: "تجاری" } },
    ],
    materials: [
      { name: { en: "Light ceramic tile", fa: "سرامیک روشن" } },
      { name: { en: "Green wall", fa: "دیوار سبز" } },
      { name: { en: "Oak wood screens", fa: "سپرهای چوب بلوط" } },
      { name: { en: "Warm lighting", fa: "نور گرم" } },
    ],
    progress: [
      { label: { en: "Concept & drawings", fa: "کانسپت و نقشه‌ها" }, pct: 100 },
      { label: { en: "Interior design", fa: "طراحی داخلی" }, pct: 100 },
      { label: { en: "Delivered", fa: "تحویل نهایی" }, pct: 100 },
    ],
    featured: false,
  },
  {
    id: "kitchen-marble",
    title: { en: "Marble Kitchen", fa: "آشپزخانه 玛格丽特" },
    category: L("Renovation", "بازسازی"),
    tags: [L("Renovation", "بازسازی"), L("Interior design", "طراحی داخلی")],
    location: { en: "Lahijan, Gilan", fa: "لاهیجان، گیلان" },
    status: { en: "In progress", fa: "در حال اجرا" },
    year: "1403",
    areaValue: 65,
    image: img.projectKitchen,
    gallery: [img.projectKitchen, img.projectLiving, img.projectBedroom],
    before: { en: "Before", fa: "قبل از" },
    after: { en: "After", fa: "بعد از" },
    overview: {
      en: "A kitchen renovation that turns a dark, closed room into a bright, functional space with marble and wood in one quiet composition.",
      fa: "بازسازی آشپزخانه، جایی که یک فضا تاریک و بسته به یک فضای روشن و کاربردی با سنگ مارمر و چوب در یک ترکیب آرام تبدیل می‌شود.",
    },
    concept: {
      en: "Dark marble island, wood cabinets and warm lighting make the kitchen a place where cooking and family life share the same scene.",
      fa: "جزره سنگ مارمر تیره، کابینت‌های چوبی و نور گرم، آشپزخانه را جایی تبدیل می‌کنند که آشپزی و زندگی خانوادگی یک صحنه را شریک شوند.",
    },
    specs: [
      { label: { en: "Area", fa: "متراژ" }, value: { en: "65 m²", fa: "۶۵ متر مربع" } },
      { label: { en: "Year", fa: "سال اجرا" }, value: { en: "1403", fa: "۱۴۰۳" } },
      { label: { en: "Location", fa: "موقعیت" }, value: { en: "Lahijan", fa: "لاهیجان" } },
      { label: { en: "Category", fa: "دسته" }, value: { en: "Renovation", fa: "بازسازی" } },
    ],
    materials: [
      { name: { en: "Black marble", fa: "مارمر تیره" } },
      { name: { en: "Walnut wood", fa: "چوب برزیلی" } },
      { name: { en: "Soft laminate", fa: "لامینیت ملایم" } },
      { name: { en: "Warm task lighting", fa: "نور گرم کاري" } },
    ],
    progress: [
      { label: { en: "Concept & drawings", fa: "کانسپت و نقشه‌ها" }, pct: 100 },
      { label: { en: "Execution", fa: "اجرای کابینت‌ها" }, pct: 70 },
      { label: { en: "Delivered", fa: "تحویل نهایی" }, pct: 0 },
    ],
    featured: true,
  },
  {
    id: "bedroom-aramesh",
    title: { en: "Aramesh Bedroom", fa: "اتاق آرامش" },
    category: L("Interior design", "طراحی داخلی"),
    tags: [L("Residential", "مسکونی"), L("Interior design", "طراحی داخلی")],
    location: { en: "Lahijan, Gilan", fa: "لاهیجان، گیلان" },
    status: { en: "Delivered 2024", fa: "تحویل ۱۳۰۳" },
    year: "1403",
    areaValue: 40,
    image: img.projectBedroom,
    gallery: [img.projectBedroom, img.projectLiving, img.introMain],
    before: { en: "Before", fa: "قبل از" },
    after: { en: "After", fa: "بعد از" },
    overview: {
      en: "A serene bedroom with a warm, calm palette, soft lighting and a bed that becomes the center of rest.",
      fa: "اتاقی آرام با پالت گرم و آرام، نور ملایم و یک تخت که می‌شود مرکز استراحت.",
    },
    concept: {
      en: "Soft fabrics, warm wood and layered curtains shape the evening light into a quiet, restful room.",
      fa: "پارچه‌های ملایم، چوب گرم و پرده‌های لایه‌لایه، نور شب را به یک فضایی آرام و استواری شکل می‌دهند.",
    },
    specs: [
      { label: { en: "Area", fa: "متراژ" }, value: { en: "40 m²", fa: "۴۰ متر مربع" } },
      { label: { en: "Year", fa: "سال اجرا" }, value: { en: "1403", fa: "۱۴۰۳" } },
      { label: { en: "Location", fa: "موقعیت" }, value: { en: "Lahijan", fa: "لاهیجان" } },
      { label: { en: "Category", fa: "دسته" }, value: { en: "Interior design", fa: "طراحی داخلی" } },
    ],
    materials: [
      { name: { en: "Soft fabric headboard", fa: "سر تخت پارچه‌ای ملایم" } },
      { name: { en: "Warm wood floor", fa: " کف چوب گرم" } },
      { name: { en: "Blackout curtain", fa: "پرده بلک‌اوت" } },
      { name: { en: "Warm bedside lighting", fa: "نور گرم کنار تخت" } },
    ],
    progress: [
      { label: { en: "Concept & drawings", fa: "کانسپت و نقشه‌ها" }, pct: 100 },
      { label: { en: "Interior design", fa: "طراحی داخلی" }, pct: 100 },
      { label: { en: "Delivered", fa: "تحویل نهایی" }, pct: 100 },
    ],
    featured: false,
  },
  {
    id: "house-hayat",
    title: { en: "Hayat House", fa: "خانه حیات" },
    category: L("Architecture", "معماری"),
    tags: [L("Residential", "مسکونی"), L("Design & build", "طراحی و اجرا")],
    location: { en: "Lahijan, Gilan", fa: "لاهیجان، گیلان" },
    status: { en: "Design in progress", fa: "طراحی در حال انجام" },
    year: "1403",
    areaValue: 300,
    image: img.projectHouse,
    gallery: [img.projectHouse, img.projectVilla, img.introMain],
    before: { en: "Before", fa: "قبل از" },
    after: { en: "After", fa: "بعد از" },
    overview: {
      en: "A compact family house with a warm roofline, a front garden and a living court, designed for a quiet life in the green of Lahijan.",
      fa: "خانه‌ای خانوادگی کوچک با سقف گرم، باغหน้า و حیاط زندگی، طراحی شده برای یک زندگی آرام در طراوت لاهیجان.",
    },
    concept: {
      en: "The plan keeps the private rooms at the back and the living spaces open to the garden, with a roof that frames the evening light.",
      fa: "نقشه،ห้องพัก‌های خصوصی را در عقب نگه می‌دارد و فضاهای زندگی را روی باغ باز می‌کند، با سقف که نور شب را قاب می‌کند.",
    },
    specs: [
      { label: { en: "Area", fa: "متراژ" }, value: { en: "300 m²", fa: "۳۰۰ متر مربع" } },
      { label: { en: "Year", fa: "سال اجرا" }, value: { en: "1403", fa: "۱۴۰۳" } },
      { label: { en: "Location", fa: "موقعیت" }, value: { en: "Lahijan", fa: "لاهیجان" } },
      { label: { en: "Category", fa: "دسته" }, value: { en: "Architecture & build", fa: "معماری و اجرا" } },
    ],
    materials: [
      { name: { en: "Stone and brick facade", fa: "نما سنگ و بلوک" } },
      { name: { en: "Engineered wood", fa: "چوب کارگذاری" } },
      { name: { en: "Travertine floor", fa: "کف تراورتن" } },
      { name: { en: "Warm plaster", fa: "پلاستر گرم" } },
    ],
    progress: [
      { label: { en: "Concept & drawings", fa: "کانسپت و نقشه‌ها" }, pct: 60 },
      { label: { en: "Architectural execution", fa: "اجرای معماری" }, pct: 10 },
      { label: { en: "Interior design", fa: "طراحی داخلی" }, pct: 0 },
      { label: { en: "Delivered", fa: "تحویل نهایی" }, pct: 0 },
    ],
    featured: true,
  },
];

/** The bespoke curtain collection. */
export const CURTAINS = [
  {
    id: "silk-sheer",
    name: { en: "Silk Sheer", fa: "حریر شفاف" },
    collection: L("Silk & sheer", "حریر و شفاف"),
    style: L("Light & modern", "روشن و مدرن"),
    fabric: { en: "Silk sheer", fa: "حریر شفاف" },
    opacity: { en: "Light-filtering", fa: "قابل رویت نور" },
    opacityPct: 70,
    image: img.fabricSilk,
    gallery: [img.fabricSilk, img.fabricLinen, img.curtainHero],
    description: {
      en: "A translucent silk that spreads the light like morning mist, ideal for living rooms that want softness without losing light.",
      fa: "حریر شفاف که نور را انگار مه صبح می‌پاشد، مناسب سالن‌هایی که لطافت می‌خواهند، اما نور را از دست نمی‌دهند.",
    },
    colors: [
      { en: "White", fa: "سفید" },
      { en: "Beige", fa: "سفید مایل به کرم" },
      { en: "Soft gray", fa: "سفید مایل به خاکستری" },
    ],
    features: [
      { en: "Soft, spreads the light", fa: "لطیف و پخش‌کننده نور" },
      { en: "Machine washable", fa: "قابل شست‌شو در لباسشویی" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
  {
    id: "satin-beige",
    name: { en: "Beige Satin", fa: "ساتن بادی" },
    collection: L("Modern", "مدرن"),
    style: L("Modern & clean", "مدرن و شیک"),
    fabric: { en: "Satin", fa: "ساتن" },
    opacity: { en: "Light-filtering", fa: "روشن‌ده" },
    opacityPct: 60,
    image: img.fabricSatin,
    gallery: [img.fabricSatin, img.fabricSilk, img.curtainHero],
    description: {
      en: "A warm beige satin with a smooth sheen, a quiet modern presence that works for living rooms and bedrooms alike.",
      fa: "ساتن بادی گرم با درخشش صاف، حضوری مدرن و آرام که هم برای سالن و هم برای اتاقนอน می‌آید.",
    },
    colors: [
      { en: "Beige", fa: "بادی" },
      { en: "Ivory", fa: "عاج" },
      { en: "Gray", fa: "خاکستری" },
    ],
    features: [
      { en: "Smooth sheen", fa: "درخشش صاف" },
      { en: "Holds its drape", fa: "保持良好的 افتادگی" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
  {
    id: "linen-natural",
    name: { en: "Natural Linen", fa: "لینن طبیعی" },
    collection: L("Natural linen", "لینن طبیعی"),
    style: L("Classic & natural", "کلاسیک و طبیعی"),
    fabric: { en: "Natural linen", fa: "لینن طبیعی" },
    opacity: { en: "Semi-filtering", fa: "نیمه روشن‌ده" },
    opacityPct: 55,
    image: img.fabricLinen,
    gallery: [img.fabricLinen, img.fabricSatin, img.curtainHero],
    description: {
      en: "An honest linen with a natural weave, giving a calm, earthy texture that ages beautifully in sunlit rooms.",
      fa: "لینن صریح با بافت طبیعی، طراوت آرام و زمینی که در فضاهای آفتابی زیبا سالخوردگی می‌کند.",
    },
    colors: [
      { en: "Natural", fa: "طبیعی" },
      { en: "Cream", fa: "کرم" },
      { en: "Taupe", fa: "خاکستری مایل" },
    ],
    features: [
      { en: "Natural texture", fa: "بافت طبیعی" },
      { en: "Breathable fabric", fa: "پارچه تنفس‌پذیر" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
  {
    id: "velvet-classic",
    name: { en: "Classic Velvet", fa: "مخمل کلاسیک" },
    collection: L("Classic", "کلاسیک"),
    style: L("Classic & luxurious", "کلاسیک و لوکس"),
    fabric: { en: "Velvet", fa: "مخمل" },
    opacity: { en: "Light-blocking", fa: "غیرقابل رویت نور" },
    opacityPct: 15,
    image: img.fabricVelvet,
    gallery: [img.fabricVelvet, img.fabricSatin, img.curtainHero],
    description: {
      en: "A deep velvet with a luxurious, warm presence; it frames the window and gives a classic, quiet elegance to any room.",
      fa: "مخملی تیره با حضور لوکس و گرم؛ قاب پنجره می‌شود و به هر فضا ظرافت کلاسیک و آرام می‌دهد.",
    },
    colors: [
      { en: "Burgundy", fa: "بورگاندی" },
      { en: "Deep green", fa: "سبز تیره" },
      { en: "Navy", fa: "ناوی" },
    ],
    features: [
      { en: "Blocks light fully", fa: "نور را کاملاً می‌گیرد" },
      { en: "Insulating fabric", fa: "پارچه جلوهگر" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
  {
    id: "blackout-modern",
    name: { en: "Modern Blackout", fa: "بلک‌اوت مدرن" },
    collection: L("Blackout", "بلک‌اوت"),
    style: L("Modern & practical", "مدرن و کاربردی"),
    fabric: { en: "Blackout fabric", fa: "پارچه بلک‌اوت" },
    opacity: { en: "Blocking", fa: "بلک‌اوت" },
    opacityPct: 0,
    image: img.curtainHero,
    gallery: [img.curtainHero, img.fabricVelvet, img.fabricSatin],
    description: {
      en: "A blackout curtain for bedrooms that need full darkness, layered with a clean modern face for daytime beauty.",
      fa: "پرده بلک‌اوت برای اتاق‌هایی که نیاز به تاریکی کامل دارند، با یک رویه مدرن و تمیز برای زیبایی روزانه.",
    },
    colors: [
      { en: "Off-white", fa: "سفید مایل" },
      { en: "Beige", fa: "بادی" },
      { en: "Slate", fa: "سنگ‌سفید" },
    ],
    features: [
      { en: "Full darkness", fa: "تاریکی کامل" },
      { en: "Insulating", fa: "جلوه‌گر" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
  {
    id: "sheer-sunset",
    name: { en: "Sunset Sheer", fa: "حریر غروب" },
    collection: L("Silk & sheer", "حریر و شفاف"),
    style: L("Light & warm", "روشن و گرم"),
    fabric: { en: "Sheer", fa: "حریر" },
    opacity: { en: "Warm light-filtering", fa: "پخش‌کننده گرم نور" },
    opacityPct: 75,
    image: img.fabricSilk,
    gallery: [img.fabricSilk, img.fabricSatin, img.curtainHero],
    description: {
      en: "A warm sheer that catches the evening light, perfect for living rooms and bedrooms with a western window.",
      fa: "حریر گرم که نور غروب را می‌گیرد، مناسب سالن‌ها و اتاق‌هایی با پنجره غربی.",
    },
    colors: [
      { en: "Warm white", fa: "سفید گرم" },
      { en: "Coral", fa: "مرجان" },
      { en: "Sand", fa: "خاکی" },
    ],
    features: [
      { en: "Warm light", fa: "نور گرم" },
      { en: "Soft drape", fa: "افتادگی لطیف" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
  {
    id: "classic-pattern",
    name: { en: "Classic Pattern", fa: "طرح کلاسیک" },
    collection: L("Classic", "کلاسیک"),
    style: L("Classic & patterned", "کلاسیک و طرح‌دار"),
    fabric: { en: "Patterned fabric", fa: "پارچه طرح‌دار" },
    opacity: { en: "Semi-filtering", fa: "نیمه روشن‌ده" },
    opacityPct: 50,
    image: img.fabricLinen,
    gallery: [img.fabricLinen, img.fabricVelvet, img.curtainHero],
    description: {
      en: "A classic patterned fabric with a timeless look, ideal for a living room that wants a sense of tradition and warmth.",
      fa: "پارچه طرح‌دار کلاسیک با ظاهری که در زمان می‌ماند، مناسب سالن‌هایی که حس سنت و گرما می‌خواهند.",
    },
    colors: [
      { en: "Cream & gold", fa: "کرم و طلایی" },
      { en: "Beige & brown", fa: "بادی و قهوه‌ای" },
      { en: "Blue & white", fa: "آبی و سفید" },
    ],
    features: [
      { en: "Timeless pattern", fa: "طرح ابدی" },
      { en: "Rich texture", fa: "بافت غنی" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
  {
    id: "linen-cream",
    name: { en: "Cream Linen", fa: "لینن کرم" },
    collection: L("Natural linen", "لینن طبیعی"),
    style: L("Modern & natural", "مدرن و طبیعی"),
    fabric: { en: "Linen blend", fa: "لینن ترکیبی" },
    opacity: { en: "Light-filtering", fa: "روشن‌ده" },
    opacityPct: 65,
    image: img.fabricLinen,
    gallery: [img.fabricLinen, img.fabricSilk, img.fabricSatin],
    description: {
      en: "A cream linen blend that balances warmth and natural texture, a clean, versatile curtain for modern rooms.",
      fa: "لینن ترکیبی کرم که گرم و بافت طبیعی را متعادل می‌کند، پرده‌ای تمیز و چندکاره برای فضاهای مدرن.",
    },
    colors: [
      { en: "Cream", fa: "کرم" },
      { en: "Warm white", fa: "سفید گرم" },
      { en: "Sage", fa: "سبز مایک" },
    ],
    features: [
      { en: "Warm texture", fa: "بافت گرم" },
      { en: "Versatile color", fa: "رنگ چندکاره" },
      { en: "Custom pleats", fa: "چین سفارشی" },
    ],
  },
];

/** Consultation type options (shared by the modal and forms). */
export const CONSULT_TYPES = [
  L("Architecture consultation", "مشاوره معماری"),
  L("Interior design", "طراحی داخلی"),
  L("Renovation and remodeling", "بازسازی و نوسازی"),
  L("Project design & build", "طراحی و اجرای پروژه"),
  L("Bespoke curtains", "پرده‌های خاص"),
  L("Other", "سایر"),
];

/** The studio's service catalog. */
export const SERVICES = [
  {
    id: "architecture",
    title: { en: "Architecture design", fa: "طراحی معماری" },
    summary: {
      en: "From first sketch to construction drawings: plans and facade that respect the site and your life.",
      fa: "از نخستین اسکیس تا نقشه‌های اجرا: نقشه و نما که سایت و زندگی شما را رعایت می‌کنند.",
    },
    image: img.serviceArchitecture,
    icon: "drafting-compass",
  },
  {
    id: "interior",
    title: { en: "Interior design", fa: "طراحی داخلی" },
    summary: {
      en: "Full interior design from plan to material board, furniture and lighting, delivered to the last detail.",
      fa: "طراحی داخلی کامل از نقشه تا مودبرد، مبلمان و نورپردازی، تا جزئیات نهایی.",
    },
    image: img.serviceInterior,
    icon: "armchair",
  },
  {
    id: "renovation",
    title: { en: "Renovation", fa: "بازسازی" },
    summary: {
      en: "Old and tired spaces, renewed with a coherent design and supervised execution.",
      fa: "فضاهای قدیمی و خسته، با طراحی یکپارچه و اجرای نظارت‌شده بازتولید می‌شوند.",
    },
    image: img.serviceRenovation,
    icon: "hammer",
  },
  {
    id: "build",
    title: { en: "Design & build", fa: "طراحی و اجرا" },
    summary: {
      en: "Design and construction in one team; progress reports keep you informed from foundation to handover.",
      fa: "طراحی و اجرا در یک تیم؛ گزارش پیشرفت تصویری از بنیاد تا تحویل، شما را مطلع می‌کند.",
    },
    image: img.serviceInterior,
    icon: "layers",
  },
  {
    id: "curtains",
    title: { en: "Bespoke curtains", fa: "پرده‌های خاص" },
    summary: {
      en: "Measurement, fabric choice, custom sewing and final installation, in the Danjeh Home curtain boutique.",
      fa: "اندازه‌گیری، انتخاب پارچه، دوخت سفارشی و نصب نهایی در بوتیک پرده دانژه هوم.",
    },
    image: img.serviceCurtain,
    icon: "palette",
  },
  {
    id: "consultation",
    title: { en: "Architectural consultation", fa: "مشاوره معماری" },
    summary: {
      en: "A first consultation to clarify the project path, the right design direction and a first estimate.",
      fa: "یک مشاوره نخستین برای روشن شدن مسیر پروژه، جهت طراحی درست و برآورد اولیه.",
    },
    image: img.serviceInterior,
    icon: "message-circle",
  },
  {
    id: "finishing",
    title: { en: "Finishing & supervision", fa: "اجرای کامل و نظارت" },
    summary: {
      en: "Supervision of the construction and finishing stages so the space is delivered as designed.",
      fa: "نظارت بر مراحل اجرا و اجرای نهایی تا فضا همانطور که طراحی شده تحویل شود.",
    },
    image: img.serviceRenovation,
    icon: "clipboard-check",
  },
];

/** The execution timeline, shown on the home page. */
export const TIMELINE = [
  {
    title: { en: "Listening and concept", fa: "شنیدن و کانسپت" },
    desc: {
      en: "We listen to your lifestyle and goals, and build the concept of the project together.",
      fa: "ما به سبک زندگی و اهداف شما گوش می‌دهیم و کانسپت پروژه را با هم می‌سازیم.",
    },
    image: img.introMain,
  },
  {
    title: { en: "Design and drawings", fa: "طراحی و نقشه‌ها" },
    desc: {
      en: "Plans, facade and 3D design take shape, with a material board and accurate drawings.",
      fa: "نقشه، نما و طراحی سه‌بعدی شکل می‌گیرند، با مودبرد و نقشه‌های دقیق.",
    },
    image: img.serviceInterior,
  },
  {
    title: { en: "Construction and execution", fa: "اجرای معماری" },
    desc: {
      en: "The architectural construction begins under our direct supervision, with progress reports.",
      fa: "اجرای معماری با نظارت مستقیم ما شروع می‌شود، با گزارش پیشرفت کار.",
    },
    image: img.serviceRenovation,
  },
  {
    title: { en: "Interior finishing", fa: "اجرای داخلی" },
    desc: {
      en: "The interior is finished — furniture, lighting, materials — with a final quality review.",
      fa: "در اجرای داخلی، مبلمان، نور و متریال، با بررسی کیفیت نهایی انجام می‌شود.",
    },
    image: img.projectLiving,
  },
  {
    title: { en: "Curtains & final touch", fa: "پرده و ظرافت نهایی" },
    desc: {
      en: "Bespoke curtains are measured, sewn and installed, and the space is handed over clean.",
      fa: "پرده‌های خاص اندازه‌گیری، دوخته و نصب می‌شوند و فضا تمیز تحویل می‌شود.",
    },
    image: img.curtainHero,
  },
  {
    title: { en: "Handover", fa: "تحویل" },
    desc: {
      en: "We hand over the finished project with the keys and a complete documentation set.",
      fa: "پروژه تمام با کلید و یک مجموعه کامل از مدارک تحویل می‌شود.",
    },
    image: img.projectVilla,
  },
];

/** The studio team (sample names; updated with official assets later). */
export const TEAM = [
  {
    name: { en: "Studio Lead", fa: "سرپرست استودیو" },
    role: { en: "Architect", fa: "معمار" },
    bio: {
      en: "Leads the design studio with a decade of experience in residential and commercial architecture.",
      fa: "سرپرست استودیو طراحی با ده سال تجربه معماری مسکونی و تجاری.",
    },
    image: img.team1,
  },
  {
    name: { en: "Interior Designer", fa: "طراح داخلی" },
    role: { en: "Interior design", fa: "طراحی داخلی" },
    bio: {
      en: "Turns plans into warm, liveable interiors with a close eye on materials and light.",
      fa: "نقشه‌ها را به طراحی‌های داخلی گرم و قابل استفاده تبدیل می‌کند با توجه دقیق به متریال و نور.",
    },
    image: img.team2,
  },
  {
    name: { en: "Project Manager", fa: "مدیر پروژه" },
    role: { en: "Execution", fa: "اجرای پروژه" },
    bio: {
      en: "Owns the construction and finishing stages, reporting progress and costs transparently.",
      fa: "مسئول مراحل اجرا و نهایی‌سازی، با گزارش شفاف پیشرفت و هزینه.",
    },
    image: img.team3,
  },
  {
    name: { en: "Curtain & Fabric Lead", fa: "سرپرست بوتیک پرده" },
    role: { en: "Bespoke curtains", fa: "پرده‌های خاص" },
    bio: {
      en: "Leads the bespoke curtain boutique: measurement, fabric choice and final installation.",
      fa: "سرپرست بوتیک پرده‌های خاص: اندازه‌گیری، انتخاب پارچه و نصب نهایی.",
    },
    image: img.team4,
  },
];

/** Instagram showcase (sample posts; links to the studio's profile). */
export const INSTAGRAM_POSTS = [
  { image: img.projectVilla, caption: { en: "Villa delivered — light, garden and calm.", fa: "ویلا تحویل شد — نور، باغ و آرامش." } },
  { image: img.curtainHero, caption: { en: "Bespoke curtains for a living room.", fa: "پرده‌های خاص برای یک سالن." } },
  { image: img.projectLiving, caption: { en: "Interior design with wood and cream.", fa: "طراحی داخلی با چوب و کرم." } },
  { image: img.fabricVelvet, caption: { en: "Velvet fabric samples in the studio.", fa: "نمونه‌های مخمل در استودیو." } },
  { image: img.projectCafe, caption: { en: "A commercial space designed to stay in.", fa: "فضای تجاری که در آن بمانید." } },
  { image: img.introMain, caption: { en: "Design from the first sketch.", fa: "طراحی از نخستین اسکیس." } },
];
