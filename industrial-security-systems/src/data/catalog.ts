/* ------------------------------------------------------------------
   ایمن صنعت — کاتالوگ محصولات، پکیج‌ها و راهکارها
   (visual assets + copy mirrored from the reference landing page)
------------------------------------------------------------------- */

export const us = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const px = (id: number, w = 900, h = 700) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&w=${w}&h=${h}`;

export const IMG = {
  home: us("1600585154340-be6161a56a0c", 1000),
  retail: us("1556740758-90de374c12ad", 1000),
  garden: us("1564013799919-ab600027ffc6", 1000),
  office: us("1497366216548-37526070297c", 1000),
  factory: us("1581091226825-a6a2a5aee158", 1000),
  school: us("1562774053-701939374585", 1000),
  night: us("1519501025264-65ba15a82390", 1200),
  bullet: us("1582139329536-e7284fece509", 700),
  ptz: us("1557597774-9d273605dfa9", 700),
  dome: us("1589935447067-5531094415d1", 700),
  nvr: us("1558494949-ef010cbdcc31", 700),
  caseFactory: us("1565008447742-97f6f38c985c", 800),
  caseTower: us("1519567241046-7f570eee3ce6", 800),
  caseVilla: us("1600596542815-ffad4c1539a9", 800),
  camPole: px(4740157),
  camWall: px(5966513),
  camMono: px(20783671),
  camBuilding: px(12540540),
  camCluster: px(36852946),
  camDual: px(96612),
  camSky: px(25786187),
  camStreet: px(30554249),
  camLamp: px(9229362),
  camBrick: px(5213883),
  switchNet: px(2881224),
  patchPanel: px(5073493),
  switchBlue: px(2881232),
  ports: px(2881228),
  cables: px(13963756),
  rack: px(2881229),
  hddStack: px(32920312),
  hddPair: px(35147264),
  hddUsb: px(4675007),
  memory: px(27742571),
  controlRoom: px(30692441, 1200, 800),
  controlTeam: px(30481728, 1200, 800),
  controlDesk: px(11783119, 1100, 760),
} as const;

/* ---------------------------- categories ---------------------------- */

export type CategoryKey = "bullet" | "dome" | "ptz" | "ip" | "dvr" | "accessory";

export const CATEGORIES: {
  key: CategoryKey;
  index: string;
  fa: string;
  en: string;
  blurb: string;
  count: number;
}[] = [
  { key: "bullet", index: "۰۱", fa: "دوربین‌های بالت", en: "Bullet", blurb: "بدنه استوانه‌ای با سایبان، برد دید بلند", count: 38 },
  { key: "dome", index: "۰۲", fa: "دوربین‌های دام", en: "Dome", blurb: "نظارت داخلی جمع‌وجور و ضد vandalism", count: 44 },
  { key: "ptz", index: "۰۳", fa: "دوربین‌های اسپیددام", en: "PTZ", blurb: "گردان ۳۶۰ درجه با زوم اپتیکال تا ۴۵x", count: 19 },
  { key: "ip", index: "۰۴", fa: "دوربین‌های تحت شبکه", en: "IP Network", blurb: "تمام دیجیتال PoE با هوش مصنوعی", count: 52 },
  { key: "dvr", index: "۰۵", fa: "دستگاه‌های ضبط", en: "DVR & NVR", blurb: "۴ تا ۱۲۸ کانال با خروجی 4K", count: 27 },
  { key: "accessory", index: "۰۶", fa: "تجهیزات و متعلقات", en: "Accessories", blurb: "هارد بنفش، کابل، سوئیچ PoE، پاور", count: 63 },
];

/* ---------------------------- products ---------------------------- */

export type Stock = "in" | "low" | "order";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: CategoryKey;
  form: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  stock: Stock;
  features: string[];
  summary: string;
  specs: { resolution: string; mp: number; lens: string; ir: string; protection: string; audio: string };
  image: string;
  popularity: number;
  bestseller?: boolean;
  warranty: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "prod-hik-4mp",
    name: "دوربین بالت تحت شبکه هایک‌ویژن ۴ مگاپیکسل ColorVu",
    brand: "هایک‌ویژن (Hikvision)",
    category: "ip",
    form: "بالت تحت شبکه",
    price: 6490000,
    oldPrice: 7600000,
    rating: 4.9,
    reviews: 214,
    badge: "۱۵٪ تخفیف",
    stock: "in",
    features: ["ColorVu", "IP67", "PoE"],
    summary: "دید در شب رنگی واقعی با دیافراگم F1.0؛ انتخاب اول راهروها، ورودی ساختمان و محوطه پارکینگ.",
    specs: { resolution: "2560×1440", mp: 4, lens: "۴ میلی‌متر (۸۲°)", ir: "۳۰ متر نور سفید هوشمند", protection: "IP67 / IK10", audio: "میکروفون داخلی" },
    image: IMG.bullet,
    popularity: 98,
    bestseller: true,
    warranty: "۳۶ ماه گارانتی تعویض",
  },
  {
    id: "prod-dahua-ptz",
    name: "دوربین اسپیددام گردان داهوا ۲۵x زوم اپتیکال 4K",
    brand: "داهوا (Dahua)",
    category: "ptz",
    form: "اسپیددام",
    price: 23400000,
    oldPrice: 25800000,
    rating: 4.8,
    reviews: 87,
    badge: "4K PTZ",
    stock: "in",
    features: ["۲۵x Zoom", "Starlight", "AI Track"],
    summary: "گردان ۳۶۰ درجه با ردگیری خودکار سوژه و پیش‌تنظیم موقعیت؛ مناسب محوطه‌های وسیع و سوله.",
    specs: { resolution: "3840×2160", mp: 8, lens: "۴.۸–۱۲۰ میلی‌متر زوم", ir: "۲۰۰ متر IR لیزری", protection: "IP66 / IK10", audio: "ورودی/خروجی صدا" },
    image: IMG.ptz,
    popularity: 91,
    bestseller: true,
    warranty: "۲۴ ماه گارانتی شرکتی",
  },
  {
    id: "prod-unv-dome",
    name: "دوربین دام تحت شبکه یونی‌ویو دید در شب رنگی",
    brand: "یونی‌ویو (Uniview)",
    category: "dome",
    form: "دام داخلی",
    price: 3900000,
    oldPrice: 4350000,
    rating: 4.7,
    reviews: 132,
    badge: "۱۰٪ تخفیف",
    stock: "in",
    features: ["میکروفون‌دار", "IK10", "WDR"],
    summary: "دام جمع‌وجور سقفی با لنز واید ۲.۸ میلی‌متر برای سالن پذیرش، فروشگاه و اتاق جلسه.",
    specs: { resolution: "2560×1440", mp: 5, lens: "۲.۸ میلی‌متر (۱۰۶°)", ir: "۲۰ متر", protection: "IP67 / IK10", audio: "میکروفون داخلی" },
    image: IMG.dome,
    popularity: 86,
    bestseller: true,
    warranty: "۳۶ ماه گارانتی تعویض",
  },
  {
    id: "prod-hik-nvr32",
    name: "دستگاه ضبط ۳۲ کاناله NVR هایک‌ویژن سری 4K",
    brand: "هایک‌ویژن (Hikvision)",
    category: "dvr",
    form: "دستگاه ضبط تحت شبکه",
    price: 18200000,
    oldPrice: 19800000,
    rating: 4.9,
    reviews: 64,
    badge: "32CH NVR",
    stock: "in",
    features: ["۴ هارد", "H.265+", "HDMI 4K"],
    summary: "پشتیبانی تا ۴ هارد ۱۰ ترابایتی، آنالیتیکس تشخیص چهره و خودرو، و پهنای باند ورودی ۳۲۰ مگابیت.",
    specs: { resolution: "خروجی 4K", mp: 0, lens: "—", ir: "—", protection: "رکی ۱.۵U", audio: "DVR Audio-in ×16" },
    image: IMG.nvr,
    popularity: 84,
    bestseller: true,
    warranty: "۱۸ ماه گارانتی دستگاه",
  },
  {
    id: "prod-hik-2mp-turbo",
    name: "دوربین بالت آنالوگ HD هایک‌ویژن ۲ مگاپیکسل Turbo HD",
    brand: "هایک‌ویژن (Hikvision)",
    category: "bullet",
    form: "بالت آنالوگ",
    price: 2350000,
    rating: 4.6,
    reviews: 305,
    badge: "اقتصادی",
    stock: "in",
    features: ["Turbo HD 5.0", "IP66", "EXIR"],
    summary: "ارزان‌ترین گزینه استاندارد برای ارتقای سیستم‌های کابل‌محور قدیمی با همان کابل کواکسیال.",
    specs: { resolution: "1920×1080", mp: 2, lens: "۳.۶ میلی‌متر", ir: "۴۰ متر EXIR", protection: "IP66", audio: "بدون میکروفون" },
    image: IMG.camMono,
    popularity: 78,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-tiandy-5mp-dome",
    name: "دوربین دام ۵ مگاپیکسل تیاندی ضدضربه IK10",
    brand: "تیاندی (Tiandy)",
    category: "dome",
    form: "دام آنالوگ",
    price: 4850000,
    rating: 4.6,
    reviews: 58,
    stock: "low",
    features: ["IVS هوشمند", "IK10", "3D NR"],
    summary: "بدنه فلزی مقاوم با تحلیل تصویر هوشمند؛ مناسب پارکینگ و فضاهای عمومی پرتردد.",
    specs: { resolution: "2880×1620", mp: 5, lens: "۲.۷–۱۳.۵ میلی‌متر موتوردار", ir: "۴۰ متر", protection: "IP67 / IK10", audio: "میکروفون داخلی" },
    image: IMG.camWall,
    popularity: 72,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-dahua-8mp-bullet",
    name: "دوربین بالت ۸ مگاپیکسل 4K داهوا Starlight",
    brand: "داهوا (Dahua)",
    category: "bullet",
    form: "بالت 4K",
    price: 9200000,
    oldPrice: 9900000,
    rating: 4.8,
    reviews: 76,
    badge: "۸MP UHD",
    stock: "in",
    features: ["Starlight+", "AI SMD+", "IP67"],
    summary: "جزئیات پلاک و چهره در فاصله بالا؛ انتخاب موردی ما برای ورودی حیاط و درب اصلی.",
    specs: { resolution: "3840×2160", mp: 8, lens: "۳.۶ میلی‌متر واید", ir: "۸۰ متر", protection: "IP67", audio: "میکروفون داخلی" },
    image: IMG.camBuilding,
    popularity: 88,
    bestseller: true,
    warranty: "۳۶ ماه گارانتی تعویض",
  },
  {
    id: "prod-anpr",
    name: "دوربین پلاک‌خوان ورودی هوشمند ۲ مگاپیکسل ANPR",
    brand: "هایک‌ویژن (Hikvision)",
    category: "ip",
    form: "پلاک‌خوان",
    price: 21500000,
    rating: 4.7,
    reviews: 41,
    badge: "ANPR",
    stock: "order",
    features: ["پلاک‌خوان ۹۸٪", "رله راهبند", "لیست مجاز"],
    summary: "تشخیص خودکار پلاک، کنترل تردد و اتصال به راهبند پارکینگ با دقت بالا در شب.",
    specs: { resolution: "1920×1080", mp: 2, lens: "۶–۲۲ میلی‌متر موتوردار", ir: "۳۰ متر نور تک‌رنگ", protection: "IP67", audio: "بازر ۲ کاناله" },
    image: IMG.camPole,
    popularity: 66,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-eyeball-wifi",
    name: "دوربین چرخشی داخلی Wi\u2011Fi ۳ مگاپیکسل با صدای دوطرفه",
    brand: "ایمو (Imou)",
    category: "ptz",
    form: "دام چرخشی خانگی",
    price: 3150000,
    rating: 4.5,
    reviews: 412,
    badge: "محبوب خانگی",
    stock: "in",
    features: ["Pan/Tilt ۳۶۰°", "Track", "کارت حافظه"],
    summary: "نصب بدون سیم‌کشی، تماس دو طرفه و ردگیری حرکت؛ ایده‌آل اتاق کودک و مغازه کوچک.",
    specs: { resolution: "2304×1296", mp: 3, lens: "۴ میلی‌متر", ir: "۱۰ متر", protection: "داخلی", audio: "اسپیکر + میکروفون" },
    image: IMG.camDual,
    popularity: 82,
    warranty: "۱۲ ماه گارانتی",
  },
  {
    id: "prod-solar-4g",
    name: "دوربین سیم‌کارتی 4G خورشیدی بی‌سیم با باتری داخلی",
    brand: "یونی‌ویو (Uniview)",
    category: "ip",
    form: "بالت 4G",
    price: 12700000,
    rating: 4.6,
    reviews: 63,
    badge: "بدون برق و نت",
    stock: "in",
    features: ["4G/LTE", "پنل خورشیدی", "PIR"],
    summary: "برای باغ، زمین کشاورزی و پروژه‌های بدون زیرساخت؛ انتقال تصویر مستقیم با سیم‌کارت.",
    specs: { resolution: "2560×1440", mp: 4, lens: "۴ میلی‌متر", ir: "۲۵ متر + نور سفید", protection: "IP66", audio: "اسپیکر هشدار" },
    image: IMG.camLamp,
    popularity: 74,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-face",
    name: "دوربین تشخیص چهره ورودی ساختمان ۴ مگاپیکسل",
    brand: "هایک‌ویژن (Hikvision)",
    category: "ip",
    form: "دوربین آنالیتیکس",
    price: 16900000,
    rating: 4.8,
    reviews: 29,
    badge: "تشخیص چهره",
    stock: "order",
    features: ["۳۲ هزار چهره", "دماسنجی", "کنترل درب"],
    summary: "شناسایی چهره در کمتر از ۰.۲ ثانیه با قابلیت اتصال به قفل الکترونیکی و آیفون تصویری.",
    specs: { resolution: "2560×1440", mp: 4, lens: "۲.۸–۱۲ میلی‌متر موتوردار", ir: "۱۵ متر", protection: "IP67", audio: "میکروفون داخلی" },
    image: IMG.camStreet,
    popularity: 61,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-fisheye",
    name: "دوربین سقفی ۳۶۰ درجه فیش‌آی ۵ مگاپیکسل",
    brand: "تیاندی (Tiandy)",
    category: "dome",
    form: "فیش‌آی",
    price: 7600000,
    rating: 4.7,
    reviews: 34,
    stock: "in",
    features: ["۳۶۰°", "De-warp", "نقاط کور صفر"],
    summary: "پوشش کامل یک سالن با یک دوربین؛ نمایش چیدمان مارکت و اتاق جلسه بدون نقطه کور.",
    specs: { resolution: "2880×2880", mp: 5, lens: "۱.۴ میلی‌متر اولترا واید", ir: "۸ متر", protection: "IP66 / IK10", audio: "میکروفون داخلی" },
    image: IMG.camSky,
    popularity: 58,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-thermometric",
    name: "دوربین حرارتی پایش دمای صنعتی خط تولید",
    brand: "داهوا (Dahua)",
    category: "ip",
    form: "دوربین حرارتی",
    price: 62000000,
    rating: 4.9,
    reviews: 12,
    badge: "صنعتی",
    stock: "order",
    features: ["ترمال ۲۵۶×۱۹۲", "آلارم دما", "پیش‌گیری حریق"],
    summary: "پایش نقطه‌ای دمای تابلو برق، کوره و خط تولید با هشدار فوری به سامانه BMS.",
    specs: { resolution: "ترمال ۲۵۶×۱۹۲ + اپتیکال ۴MP", mp: 4, lens: "۹ میلی‌متر", ir: "—", protection: "IP67 / IK10", audio: "بدون" },
    image: IMG.camCluster,
    popularity: 44,
    warranty: "۱۲ ماه گارانتی",
  },
  {
    id: "prod-nvr8",
    name: "دستگاه NVR ۸ کاناله تحت شبکه 4K یونی‌ویو",
    brand: "یونی‌ویو (Uniview)",
    category: "dvr",
    form: "دستگاه ضبط تحت شبکه",
    price: 11400000,
    oldPrice: 12300000,
    rating: 4.7,
    reviews: 71,
    stock: "in",
    features: ["PoE ×8", "AI Human", "H.265"],
    summary: "۸ پورت PoE داخلی، نصب بدون آداپتور جداگانه و انتقال تصویر پایدار روی موبایل.",
    specs: { resolution: "ورودی تا ۸MP", mp: 0, lens: "—", ir: "—", protection: "رومیزی ۱U", audio: "Audio-in ×4" },
    image: IMG.switchNet,
    popularity: 80,
    bestseller: true,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-dvr16",
    name: "دستگاه DVR ۱۶ کاناله آنالوگ HD هایک‌ویژن",
    brand: "هایک‌ویژن (Hikvision)",
    category: "dvr",
    form: "دستگاه ضبط آنالوگ",
    price: 9750000,
    rating: 4.6,
    reviews: 96,
    stock: "in",
    features: ["Turbo HD", "۱۶ کانال", "Cross-line"],
    summary: "گزینه اقتصادی برای پروژه‌های بزرگ با کابل‌کشی کواکسیال موجود و آنالیتیکس پایه.",
    specs: { resolution: "ورودی تا ۵MP", mp: 0, lens: "—", ir: "—", protection: "رومیزی ۱U", audio: "Audio-in ×4" },
    image: IMG.switchBlue,
    popularity: 76,
    warranty: "۲۴ ماه گارانتی",
  },
  {
    id: "prod-hdd-1tb",
    name: "هارد اینترنال ۱ ترابایت بنفش WD Purple نظارتی",
    brand: "وسترن دیجیتال (WD)",
    category: "accessory",
    form: "هارد دیسک",
    price: 5400000,
    rating: 4.9,
    reviews: 388,
    badge: "اصلی با گارانتی",
    stock: "in",
    features: ["AllFrame", "۲۴/۷", "۶۴MB کش"],
    summary: "طراحی‌شده برای ضبط پیوسته ۷×۲۴؛ کمترین ریسک پرش تصویر در سیستم‌های مداربسته.",
    specs: { resolution: "—", mp: 0, lens: "—", ir: "—", protection: "SATA ۳", audio: "—" },
    image: IMG.hddStack,
    popularity: 94,
    bestseller: true,
    warranty: "۳۶ ماه گارانتی تعویض",
  },
  {
    id: "prod-hdd-2tb",
    name: "هارد ۲ ترابایت بنفش وسترن دیجیتال سری ۲۰۲۴",
    brand: "وسترن دیجیتال (WD)",
    category: "accessory",
    form: "هارد دیسک",
    price: 8900000,
    oldPrice: 9400000,
    rating: 4.8,
    reviews: 176,
    stock: "in",
    features: ["۶۴MB کش", "CMR", "۱۸۰TB/سال"],
    summary: "مناسب پکیج‌های ۸ الی ۱۶ دوربین با بازه نگهداری تصویر حدود ۳۰ روز.",
    specs: { resolution: "—", mp: 0, lens: "—", ir: "—", protection: "SATA ۳", audio: "—" },
    image: IMG.hddPair,
    popularity: 89,
    warranty: "۳۶ ماه گارانتی تعویض",
  },
  {
    id: "prod-poe-switch",
    name: "سوئیچ PoE گیگابیت ۸ پورت داهوا با توان ۱۲۰ وات",
    brand: "داهوا (Dahua)",
    category: "accessory",
    form: "سوئیچ شبکه",
    price: 6300000,
    rating: 4.7,
    reviews: 54,
    stock: "in",
    features: ["۸×PoE+", "Extend ۲۵۰m", "VLAN"],
    summary: "تغذیه و داده دوربین‌های IP روی یک کابل، با حالت Extended برای برد ۲۵۰ متری.",
    specs: { resolution: "—", mp: 0, lens: "—", ir: "—", protection: "فلزی", audio: "—" },
    image: IMG.patchPanel,
    popularity: 71,
    warranty: "۱۸ ماه گارانتی",
  },
  {
    id: "prod-cat6",
    name: "کابل شبکه Cat6 تمام مس ۳۰۵ متری (درام)",
    brand: "سیسکو-لکس (نمایندگی)",
    category: "accessory",
    form: "کابل و داکت",
    price: 4100000,
    rating: 4.5,
    reviews: 122,
    stock: "in",
    features: ["۲۳AWG مس", "مس خالص", "LSZH"],
    summary: "استاندارد پروژه‌های ایمن صنعت برای انتقال پایدار تصویر بدون نویز و افت پینگ.",
    specs: { resolution: "—", mp: 0, lens: "—", ir: "—", protection: "۳۰۵ متر", audio: "—" },
    image: IMG.cables,
    popularity: 69,
    warranty: "۶ ماه گارانتی سلامت فیزیکی",
  },
  {
    id: "prod-power-10a",
    name: "منبع تغذیه مرکزی ۱۲ ولت ۱۰ آمپر ۶ خروجی محافظت‌دار",
    brand: "پارس‌توان",
    category: "accessory",
    form: "منبع تغذیه",
    price: 1850000,
    rating: 4.4,
    reviews: 98,
    stock: "low",
    features: ["فیوز جدا", "۱۲V ۱۰A", "کابل‌های BNC+Power"],
    summary: "تغذیه هم‌زمان تا ۶ دوربین با فیوز مستقل برای هر کانال؛ ایمن در برابر اتصال کوتاه.",
    specs: { resolution: "—", mp: 0, lens: "—", ir: "—", protection: "۱۲ ولت ۱۰ آمپر", audio: "—" },
    image: IMG.ports,
    popularity: 63,
    warranty: "۱۸ ماه گارانتی",
  },
  {
    id: "prod-rack-12",
    name: "رک دیواری ۱۲U ایمن صنعت با فن و پریز",
    brand: "ایمن صنعت",
    category: "accessory",
    form: "رک و جانمایی",
    price: 7900000,
    rating: 4.6,
    reviews: 37,
    stock: "in",
    features: ["۱۲U", "قفل‌دار", "پریز ۶ خانه"],
    summary: "محافظت از دستگاه ضبط و تجهیزات شبکه در محیط‌های کارگاهی و اداری.",
    specs: { resolution: "—", mp: 0, lens: "—", ir: "—", protection: "۶۰×۶۰×۶۰", audio: "—" },
    image: IMG.rack,
    popularity: 55,
    warranty: "۲۴ ماه گارانتی",
  },
];

/* ---------------------------- packages ---------------------------- */

export type PackageCat = "home" | "shop" | "office";

export type Package = {
  id: string;
  name: string;
  cat: PackageCat;
  tag: string;
  cameras: string;
  cameraCount: number;
  price: number;
  oldPrice?: number;
  summary: string;
  includes: string[];
  specs: {
    recorder: string;
    channels: string;
    storage: string;
    night: string;
    cabling: string;
    app: string;
    warranty: string;
    coverage: string;
  };
  popular?: boolean;
  savings: number;
  ideal: string[];
};

export const PACKAGES: Package[] = [
  {
    id: "pkg-home",
    name: "پکیج اقتصادی منزل (۲ دوربین)",
    cat: "home",
    tag: "مناسب منزل و آپارتمان",
    cameras: "۲ دوربین",
    cameraCount: 2,
    price: 6900000,
    oldPrice: 7800000,
    summary: "پوشش ورودی ساختمان، پارکینگ و حیاط با کیفیت Full HD",
    includes: [
      "۲ عدد دوربین ۲ مگاپیکسل دید در شب رنگی",
      "دستگاه ضبط ۴ کاناله DVR با انتقال تصویر P2P",
      "هارد ۵۰۰ گیگابایت بنفش وسترن دیجیتال",
      "آداپتور، فیش‌های BNC و ۳۰ متر کابل ترکیبی",
    ],
    specs: {
      recorder: "DVR 4CH Turbo HD",
      channels: "۴ کانال (قابل توسعه)",
      storage: "۵۰۰ گیگ / ≈ ۱۲ روز",
      night: "دید در شب IR ۲۰ متر",
      cabling: "۳۰ متر کابل ترکیبی",
      app: "اندروید و iOS (P2P)",
      warranty: "۳۶ ماه گارانتی تعویض",
      coverage: "تا ۱۰۰ مترمربع",
    },
    savings: 900000,
    ideal: ["آپارتمان و خانه ویلایی", "پارکینگ خصوصی", "مغازه‌های کوچک"],
  },
  {
    id: "pkg-shop",
    name: "پکیج فروشگاهی پیشرفته (۴ دوربین)",
    cat: "shop",
    tag: "مناسب مغازه و فروشگاه",
    cameras: "۴ دوربین",
    cameraCount: 4,
    price: 13500000,
    oldPrice: 15200000,
    summary: "وضوح عالی چهره، میکروفون داخلی برای صندوق و ضبط طولانی",
    includes: [
      "۴ عدد دوربین ۵ مگاپیکسل میکروفون‌دار ColorVu",
      "دستگاه DVR ۴ کاناله هوش مصنوعی (تشخیص انسان)",
      "هارد ۱ ترابایت بنفش اصلی با گارانتی",
      "منبع تغذیه مرکزی صنعتی + ۶۰ متر کابل تمام مس",
    ],
    specs: {
      recorder: "DVR 4CH AI SMD+",
      channels: "۴ کانال + صدا",
      storage: "۱ ترابایت / ≈ ۲۰ روز",
      night: "رنگی ۲۴ ساعته ColorVu",
      cabling: "۶۰ متر کابل تمام مس",
      app: "انتقال تصویر هم‌زمان ۵ کاربر",
      warranty: "۳۶ ماه گارانتی تعویض",
      coverage: "تا ۲۵۰ مترمربع",
    },
    popular: true,
    savings: 1700000,
    ideal: ["فروشگاه و سوپرمارکت", "داروخانه و مطب", "دفتر صندوق"],
  },
  {
    id: "pkg-smallbiz",
    name: "پکیج کسب‌وکار و مطب (۳ دوربین)",
    cat: "shop",
    tag: "مناسب کسب‌وکار کوچک",
    cameras: "۳ دوربین",
    cameraCount: 3,
    price: 10200000,
    summary: "طراحی جمع‌وجور دام داخلی برای سالن انتظار و پذیرش",
    includes: [
      "۳ عدد دوربین دام ۳ مگاپیکسل لنز واید ۲.۸ میلی‌متر",
      "دستگاه ضبط ۴ کاناله با فشرده‌سازی H.265+",
      "هارد ۱ ترابایت نظارتی + پاور و اتصالات کامل",
      "انتقال تصویر بدون قطعی روی اندروید و iOS",
    ],
    specs: {
      recorder: "DVR 4CH H.265+",
      channels: "۴ کانال",
      storage: "۱ ترابایت / ≈ ۲۵ روز",
      night: "IR ۳۰ متر",
      cabling: "۴۵ متر کابل ترکیبی",
      app: "P2P با هشدار حرکت",
      warranty: "۳۶ ماه گارانتی تعویض",
      coverage: "تا ۱۵۰ مترمربع",
    },
    savings: 650000,
    ideal: ["مطب و کلینیک", "دفتر مشاوره", "کافه و رستوران"],
  },
  {
    id: "pkg-garden",
    name: "پکیج حفاظتی باغ و ویلا (۴ دوربین)",
    cat: "home",
    tag: "مناسب باغ و ویلا",
    cameras: "۴ دوربین",
    cameraCount: 4,
    price: 18900000,
    oldPrice: 20500000,
    summary: "بدنه تمام‌فلزی ضدآب IP67 با دید در شب برد بلند ۴۰ متری",
    includes: [
      "۴ عدد دوربین بالت فلزی ۵ مگاپیکسل ضدآب IP67",
      "دستگاه DVR ۴ کاناله + مودم سیم‌کارتی آماده",
      "هارد ۲ ترابایت وسترن بنفش",
      "باکس ضدآب، منبع تغذیه و ۱۰۰ متر کابل مس",
    ],
    specs: {
      recorder: "DVR 4CH + 4G Modem",
      channels: "۴ کانال",
      storage: "۲ ترابایت / ≈ ۳۵ روز",
      night: "دید در شب ۴۰ متر رنگی",
      cabling: "۱۰۰ متر کابل مس + باکس ضدآب",
      app: "مشاهده از هر نقطه با سیم‌کارت",
      warranty: "۳۶ ماه گارانتی تعویض",
      coverage: "محوطه تا ۱۰۰۰ مترمربع",
    },
    savings: 1600000,
    ideal: ["باغ و ویلا", "حیاط و انبار روباز", "محوطه کارگاه"],
  },
  {
    id: "pkg-office",
    name: "پکیج اداری تحت شبکه (۶ دوربین IP)",
    cat: "office",
    tag: "مناسب شرکت و اداره",
    cameras: "۶ دوربین IP",
    cameraCount: 6,
    price: 27800000,
    summary: "سیستم تمام دیجیتال PoE با قابلیت تشخیص چهره و تردد",
    includes: [
      "۶ عدد دوربین تحت شبکه ۴ مگاپیکسل PoE",
      "دستگاه NVR ۸ کاناله 4K با سوئیچ PoE گیگابیتی",
      "هارد ۲ ترابایت بنفش + رک دیواری استاندارد",
      "۱۵۰ متر کابل شبکه Cat6 تمام مس",
    ],
    specs: {
      recorder: "NVR 8CH 4K",
      channels: "۸ کانال IP",
      storage: "۲ ترابایت / ≈ ۳۰ روز",
      night: "ColorVu + IR ۵۰ متر",
      cabling: "PoE با کابل Cat6",
      app: "چند کاربری با سطح دسترسی",
      warranty: "۳۶ ماه گارانتی تعویض",
      coverage: "تا ۶۰۰ مترمربع",
    },
    savings: 2400000,
    ideal: ["شرکت و اداره", "مدرسه و دانشگاه", "مجتمع مسکونی"],
  },
  {
    id: "pkg-factory",
    name: "پکیج صنعتی سنگین (۸ دوربین 4K)",
    cat: "office",
    tag: "مناسب کارخانه و سوله",
    cameras: "۸ دوربین 4K",
    cameraCount: 8,
    price: 46500000,
    oldPrice: 51000000,
    summary: "پوشش سوله‌های بزرگ، مقاوم در برابر شوک، رطوبت و گردوغبار",
    includes: [
      "۸ عدد دوربین صنعتی 4K بدنه ضدضربه IK10 و IP67",
      "دستگاه NVR ۱۶ کاناله دوهارد + سوئیچ PoE صنعتی",
      "هارد ۴ ترابایت Surveillance تخصصی",
      "مشاوره جانمایی و طراحی نقشه رایگان در محل",
    ],
    specs: {
      recorder: "NVR 16CH Dual-HDD",
      channels: "۱۶ کانال IP",
      storage: "۴ ترابایت / ≈ ۴۵ روز",
      night: "Starlight + IR ۸۰ متر",
      cabling: "لوله فلکسی + داکت صنعتی",
      app: "سامانه مرکزی با نقشه",
      warranty: "۳۶ ماه گارانتی تعویض",
      coverage: "تا ۵۰۰۰ مترمربع",
    },
    savings: 4500000,
    ideal: ["کارخانه و سوله", "انبار و لجستیک", "شهرک‌های صنعتی"],
  },
];

/* ---------------------------- solutions ---------------------------- */

export type Solution = {
  id: string;
  pkgCat: PackageCat;
  title: string;
  en: string;
  badge: string;
  image: string;
  intro: string;
  risks: string[];
  kit: { label: string; value: string }[];
  layout: string[];
  budgetFrom: number;
  span: string;
  minH: string;
};

export const SOLUTIONS: Solution[] = [
  {
    id: "home",
    pkgCat: "home",
    title: "دوربین مداربسته برای منزل",
    en: "Home Security",
    badge: "پرفروش‌ترین کاربری",
    image: IMG.home,
    intro: "نظارت بی‌صدا و دقیق بر ورودی‌ها، پارکینگ و حیاط با انتقال تصویر فوری روی موبایل و هشدار ورود غیرمجاز.",
    risks: ["نقطه کور پشت درب پارکینگ", "سرقت بسته پستی و وسایل حیاط", "عدم آگاهی از ورود خدمتکار یا پیمانکار", "قطعی برق و از کار افتادن ضبط"],
    kit: [
      { label: "تعداد پیشنهادی", value: "۲ تا ۴ دوربین" },
      { label: "نوع دوربین", value: "دام داخلی + بالت ColorVu" },
      { label: "ضبط", value: "DVR ۴ کاناله P2P" },
      { label: "هارد", value: "۵۰۰ گیگ تا ۱ ترابایت" },
    ],
    layout: ["درب ورودی واحد", "لابی و آسانسور", "پارکینگ", "حیاط پشتی"],
    budgetFrom: 6900000,
    span: "lg:col-span-7",
    minH: "min-h-[300px] sm:min-h-[340px]",
  },
  {
    id: "shop",
    pkgCat: "shop",
    title: "دوربین مداربسته برای مغازه و فروشگاه",
    en: "Retail & Shop",
    badge: "کنترل صندوق و فروش",
    image: IMG.retail,
    intro: "ثبت شفاف چهره مشتریان، کنترل صندوق با ضبط صدای واضح و پیشگیری از سرقت.",
    risks: ["تخلف در صندوق و مغایرت فاکتور", "سرقت داخلی کالا از قفسه‌ها", "اختلاف با مشتری بدون مدرک تصویری", "شلوغی شب و افت کیفیت تصویر"],
    kit: [
      { label: "تعداد پیشنهادی", value: "۴ تا ۶ دوربین" },
      { label: "نوع دوربین", value: "دام واید + میکروفون‌دار" },
      { label: "ضبط", value: "DVR/NVR با AI SMD+" },
      { label: "هارد", value: "۱ تا ۲ ترابایت بنفش" },
    ],
    layout: ["روی صندوق (زاویه ۴۵°)", "ورودی اصلی", "راهرو قفسه‌ها", "انبار و پشت‌فروشگاه"],
    budgetFrom: 13500000,
    span: "lg:col-span-5",
    minH: "min-h-[300px] sm:min-h-[340px]",
  },
  {
    id: "garden",
    pkgCat: "home",
    title: "دوربین مداربسته برای باغ",
    en: "Garden & Villa",
    badge: "ضدآب IP67 + دید در شب",
    image: IMG.garden,
    intro: "مقاوم در برابر باران، گردوغبار و تاریکی مطلق با پشتیبانی از مودم سیم‌کارتی.",
    risks: ["نبود اینترنت ثابت در محوطه", "آسیب باران، رطوبت و آفتاب مستقیم", "فاصله زیاد تا درب ورودی", "حرکت حیوانات و آلارم کاذب"],
    kit: [
      { label: "تعداد پیشنهادی", value: "۴ تا ۸ دوربین" },
      { label: "نوع دوربین", value: "بالت فلزی IP67 برد بلند" },
      { label: "اتصال", value: "مودم 4G یا فیبر" },
      { label: "برق", value: "تابلو برق + UPS / پنل خورشیدی" },
    ],
    layout: ["درب اصلی", "استخر و حیاط", "سالن میوه و انبار", "فنس اطراف"],
    budgetFrom: 18900000,
    span: "lg:col-span-4",
    minH: "min-h-[280px]",
  },
  {
    id: "office",
    pkgCat: "office",
    title: "دوربین مداربسته برای شرکت",
    en: "Office & Corporate",
    badge: "تحت شبکه IP",
    image: IMG.office,
    intro: "مدیریت یکپارچه تردد پرسنل، امنیت اتاق سرور و نظارت هوشمند بر بخش‌های اداری.",
    risks: ["افشای اطلاعات و ورود به اتاق سرور", "مدیریت چند شعبه با سیستم پراکنده", "نیاز به سطح دسترسی متفاوت مدیران", "بایگانی طولانی تصاویر برای ممیزی"],
    kit: [
      { label: "تعداد پیشنهادی", value: "۶ تا ۱۶ دوربین" },
      { label: "نوع دوربین", value: "IP PoE ۴MP + فیش‌آی" },
      { label: "ضبط", value: "NVR ۱۶ کاناله رک‌مانت" },
      { label: "مزایا", value: "ترکیب با کنترل تردد" },
    ],
    layout: ["پذیرش و لابی", "اتاق سرور", "سالن کار", "محل نگهداری اسناد"],
    budgetFrom: 27800000,
    span: "lg:col-span-4",
    minH: "min-h-[280px]",
  },
  {
    id: "factory",
    pkgCat: "office",
    title: "دوربین مداربسته برای کارخانه",
    en: "Industrial & Factory",
    badge: "صنعتی و پلاک‌خوان",
    image: IMG.factory,
    intro: "پوشش سوله‌های عظیم، کنترل خطوط تولید و دوربین‌های پلاک‌خوان برای ورودی باربری.",
    risks: ["گردوغبار، رطوبت و دمای بالا", "خروجی‌های باربری و تناقض محموله", "حوادث حین کار و نیاز به بازبینی", "پهنای باند و مسافت کابل‌کشی زیاد"],
    kit: [
      { label: "تعداد پیشنهادی", value: "۸ تا ۳۲ دوربین" },
      { label: "نوع دوربین", value: "4K IK10 + PTZ + ANPR" },
      { label: "ضبط", value: "NVR دوهارد با RAID" },
      { label: "زیرساخت", value: "فیبر نوری + سوئیچ صنعتی" },
    ],
    layout: ["درب باربری", "خط تولید", "انبار محصول", "تابلو برق و موتورخانه"],
    budgetFrom: 46500000,
    span: "lg:col-span-4",
    minH: "min-h-[280px]",
  },
  {
    id: "school",
    pkgCat: "office",
    title: "دوربین مداربسته برای مدرسه و دانشگاه",
    en: "Educational Campus",
    badge: "مراکز آموزشی",
    image: IMG.school,
    intro: "حفظ امنیت کامل دانش‌آموزان در راهروها، حیاط و محوطه‌های آموزشی با ضبط طولانی‌مدت و دسترسی مدیران.",
    risks: ["تردد افراد غریبه در ساعات آزاد", "آسیب و درگیری در حیاط", "حفظ حریم و محدود کردن دسترسی تصاویر", "نیاز به نگهداری ۴۵ تا ۹۰ روز فیلم"],
    kit: [
      { label: "تعداد پیشنهادی", value: "۱۲ تا ۳۲ دوربین" },
      { label: "نوع دوربین", value: "دام واید + بالت محوطه" },
      { label: "ضبط", value: "NVR ۳۲ کاناله + هارد ۴TB" },
      { label: "دسترسی", value: "سطح‌بندی مدیر/حراست" },
    ],
    layout: ["حیاط و سردر", "راهروهای طبقات", "سرایت و بوفه", "کارگاه و آزمایشگاه"],
    budgetFrom: 34500000,
    span: "lg:col-span-7",
    minH: "min-h-[270px]",
  },
  {
    id: "budget",
    pkgCat: "home",
    title: "دوربین مداربسته ارزان",
    en: "Budget CCTV",
    badge: "تخفیف تا ۲۰٪",
    image: IMG.controlDesk,
    intro: "راهکارهای اقتصادی و استاندارد با کمترین هزینه ممکن برای فضاهای کوچک، همراه با گارانتی معتبر تعویض.",
    risks: ["بودجه محدود بدون صرفه‌جویی در کیفیت", "فروشگاه‌های یک‌اتاقه و کیوسک", "نیاز به راه‌حل سریع و آماده", "توسعه تدریجی در آینده"],
    kit: [
      { label: "تعداد پیشنهادی", value: "۲ تا ۳ دوربین" },
      { label: "نوع دوربین", value: "آنالوگ HD ۲ تا ۳MP" },
      { label: "ضبط", value: "DVR ۴ کاناله اقتصادی" },
      { label: "هارد", value: "۵۰۰ گیگ نظارتی" },
    ],
    layout: ["اتاق کوچک فروش", "راهرو ورودی", "پله و راه پله"],
    budgetFrom: 4900000,
    span: "lg:col-span-5",
    minH: "min-h-[270px]",
  },
];

/* ---------------------------- shared strips ---------------------------- */

export const BRANDS = ["HIKVISION", "DAHUA", "UNIVIEW", "TIANDY", "WD PURPLE", "SEAGATE", "IMOU", "PARTYLINE"];

export const STATS = [
  { value: 1500, suffix: "+", label: "پروژه موفق اجراشده", sub: "از ۱۳۹۰ تا امروز" },
  { value: 36, suffix: " ماه", label: "گارانتی معتبر تعویض", sub: "پشتیبانی ۲۴/۷" },
  { value: 100, suffix: "٪", label: "تضمین اصالت کالا", sub: "کد اصالت روی همه تجهیزات" },
  { value: 31, suffix: " شهر", label: "تیم نصب سراسری", sub: "حداکثر ۷۲ ساعت تا نصب" },
];

export const FINDER_ENVS = [
  { value: "home", label: "منزل و آپارتمان" },
  { value: "shop", label: "مغازه و فروشگاه" },
  { value: "garden", label: "باغ و ویلا" },
  { value: "office", label: "شرکت و دفتر کار" },
  { value: "factory", label: "کارخانه و انبار صنعتی" },
  { value: "school", label: "مدرسه و دانشگاه" },
];

export const FINDER_AREAS = [
  { value: "small", label: "زیر ۱۰۰ مترمربع" },
  { value: "medium", label: "۱۰۰ تا ۳۰۰ مترمربع" },
  { value: "large", label: "۳۰۰ تا ۱,۰۰۰ مترمربع" },
  { value: "xlarge", label: "بالای ۱,۰۰۰ مترمربع" },
];

export const FINDER_COUNTS = [
  { value: "2", label: "۲ دوربین" },
  { value: "4", label: "۴ دوربین" },
  { value: "8", label: "۸ دوربین" },
  { value: "16", label: "۱۶ دوربین به بالا" },
];

/** Maps a finder environment to the recommended package id. */
export const FINDER_MAP: Record<string, { pkgId: string; cat: PackageCat; note: string }> = {
  home: { pkgId: "pkg-home", cat: "home", note: "اولویت: انتقال تصویر روی موبایل و هشدار حرکت شبانه." },
  shop: { pkgId: "pkg-shop", cat: "shop", note: "اولویت: ضبط صدای صندوق و تشخیص انسان به‌جای حرکت پرده." },
  garden: { pkgId: "pkg-garden", cat: "home", note: "اولویت: بدنه ضدآب IP67، برد IR بلند و مودم سیم‌کارتی." },
  office: { pkgId: "pkg-office", cat: "office", note: "اولویت: بستر PoE، سطح دسترسی مدیران و بایگانی طولانی." },
  factory: { pkgId: "pkg-factory", cat: "office", note: "اولویت: مقاومت IK10، فیبر نوری و پلاک‌خوان باربری." },
  school: { pkgId: "pkg-office", cat: "office", note: "اولویت: پوشش راهروها، حریم تصویر و نگهداری ۴۵ روزه." },
};
