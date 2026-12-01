/**
 * HAVEN REALTY — bilingual listing data (EN / FA).
 * Translatable fields are {en, fa} objects; helpers below resolve them.
 * Image fields are keys declared in joorchin/assets.json (resolve via image()).
 */

export const LOCS = [
  { id: "brickell", en: "Brickell", fa: "بریکل" },
  { id: "miami-beach", en: "Miami Beach", fa: "میامی بیچ" },
  { id: "coconut-grove", en: "Coconut Grove", fa: "کوکونات گروو" },
  { id: "coral-gables", en: "Coral Gables", fa: "کورال گیبلز" },
  { id: "bal-harbour", en: "Bal Harbour", fa: "بال هاربر" },
  { id: "key-biscayne", en: "Key Biscayne", fa: "کی بیسکاین" },
  { id: "venetian-islands", en: "Venetian Islands", fa: "جزایر ونیشن" },
  { id: "miami-shores", en: "Miami Shores", fa: "میامی شورز" },
];

export const TYPES = [
  { id: "penthouse", en: "Penthouse", fa: "پنت‌هاوس" },
  { id: "condominium", en: "Condominium", fa: "کنودومینیوم" },
  { id: "single-family", en: "Single Family Home", fa: "خانه ویلایی" },
  { id: "beach-house", en: "Beach House", fa: "خانه ساحلی" },
  { id: "estate", en: "Estate", fa: "عمارت" },
];

export const locById = (id) => LOCS.find((l) => l.id === id);
export const typeById = (id) => TYPES.find((t) => t.id === id);

export const MAP_BOUNDS = { lngMin: -80.29, lngMax: -79.95, latMin: 25.65, latMax: 25.93, W: 1000, H: 640 };
export function mapXY(lat, lng) {
  const b = MAP_BOUNDS;
  return {
    x: ((lng - b.lngMin) / (b.lngMax - b.lngMin)) * b.W,
    y: ((b.latMax - lat) / (b.latMax - b.latMin)) * b.H,
  };
}

export const NEIGHBORHOODS = [
  {
    id: "brickell", image: "nb-brickell", median: 1450000, lat: 25.757, lng: -80.193,
    en: { name: "Brickell", blurb: "Miami's financial soul — glass towers, bay-view penthouses and the city's most dynamic skyline." },
    fa: { name: "بریکل", blurb: "قلب مالی میامی — برج‌های شیشه‌ای، پنت‌هاوس‌های مشرف به خلیج و پویاترین خط آسمان شهر." },
  },
  {
    id: "miami-beach", image: "nb-miamibeach", median: 3100000, lat: 25.79, lng: -80.13,
    en: { name: "Miami Beach", blurb: "Ocean Drive to La Gorce — historic deco, island estates and sand at the end of every street." },
    fa: { name: "میامی بیچ", blurb: "از اوشن درایو تا لا گورس — دکوی تاریخی، املاک جزیره‌ای و شن‌هایی که به انتهای هر خیابان می‌رسند." },
  },
  {
    id: "coconut-grove", image: "nb-coconutgrove", median: 2850000, lat: 25.716, lng: -80.255,
    en: { name: "Coconut Grove", blurb: "The city's oldest village — sailboat harbors, canopy streets and a bohemian, salt-air calm." },
    fa: { name: "کوکونات گروو", blurb: "کهن‌ترین محله شهر — بندر قایق‌های بادبانی، خیابان‌های سایه‌دار و آرامش بوهمیِ نمک‌هوا." },
  },
  {
    id: "coral-gables", image: "nb-coralgables", median: 2600000, lat: 25.722, lng: -80.268,
    en: { name: "Coral Gables", blurb: "Mediterranean grandeur — coral-rock gates, shaded boulevards and storied country-club estates." },
    fa: { name: "کورال گیبلز", blurb: "شکوه مدیترانه‌ای — دروازه‌های سنگ مرجانی، بلوارهای سایه‌دار و املاک باشگاهیِ داستان‌دار." },
  },
  {
    id: "bal-harbour", image: "nb-balharbour", median: 4750000, lat: 25.888, lng: -80.124,
    en: { name: "Bal Harbour", blurb: "Quiet glamour on the northern shore — couture shopping, oceanfront towers and immaculate sand." },
    fa: { name: "بال هاربر", blurb: "شکوهی آرام بر ساحل شمالی — خرید کوتور، برج‌های مشرف به اقیانوس و شن‌هایی بی‌نقص." },
  },
];

export const AGENT = {
  image: "agent",
  name: "Isabelle Delgado",
  nameFa: "ایزابل دلگادو",
  license: "FL Broker Lic. BK3456789",
  phone: "+13055550140",
  phoneDisplay: "(305) 555-0140",
  email: "hello@havenrealty.miami",
  address: "1300 Brickell Bay Drive, Suite 2200, Miami, FL 33131",
  stats: [
    { v: "$820M+", vf: "+۸۲۰ میلیون دلار", en: "Career Sales", fa: "حجم فروش" },
    { v: "18 yrs", vf: "۱۸ سال", en: "Experience", fa: "سابقه" },
    { v: "340+", vf: "+۳۴۰", en: "Families", fa: "خانواده" },
    { v: "98%", vf: "٪۹۸", en: "Referrals", fa: "معرفی مجدد" },
  ],
};

export const PROPERTIES = [
  {
    id: "p1",
    en: {
      name: "Azure Sky Penthouse", tag: "Oceanfront",
      description: [
        "Crowning one of the most sought-after addresses on Ocean Drive, this two-story penthouse dissolves the line between residence and horizon. Floor-to-ceiling glass wraps the main level on all four exposures, framing uninterrupted views of the Atlantic, the South Beach shoreline and the Downtown skyline at dusk.",
        "The interior is a study in coastal minimalism — pale European oak underfoot, a sculptural glass dining table, and a kitchen appointed in honed Calacatta with a full suite of Miele appliances. Above, the private level holds the primary suite with dual terraces, a spa-grade marble bath and a sunrise lounge that seems to float above the sea.",
      ],
      amenities: ["Private elevator foyer", "Wraparound ocean-view terrace", "Chef's kitchen · Miele suite", "Calacatta marble finishes", "Full smart-home automation", "Rooftop plunge pool", "Hurricane-impact glass", "Private beach concierge", "Spa, fitness & treatment rooms", "24-hour concierge & valet", "Climate-controlled wine room", "Two dedicated parking spaces"],
    },
    fa: {
      name: "پنت‌هاوس آسمان لاجورد", tag: "مشرف به اقیانوس",
      description: [
        "این پنت‌هاوس دوطبقه که بر یکی از نشانی‌های پرطرفدار اوشن درایو تکیه دارد، مرز میان خانه و افق را از میان برمی‌دارد. شیشه‌های سرتاسری هر چهار جهت طبقه اصلی را در بر گرفته‌اند و چشم‌اندازی بی‌وقفه از اقیانوس اطلس، ساحل ساوث بیچ و خط آسمان مرکز شهر در سپیده‌غروب می‌سازند.",
        "فضای داخلی، درسی در مینیمالیسم ساحلی است — بلوط روشن اروپایی زیر پا، میز ناهارخوری شیشه‌ای مجسمه‌وار و آشپزخانه‌ای با مرمر ساب‌خورده کالاکتا و سری کامل لوازم میله. در طبقه بالا، سوئیت اصلی با دو تراس، حمام مرمری در سطح اسپا و نشیمنی برای تماشای طلوع که گویی بر فراز دریا شناور است، جای گرفته‌اند.",
      ],
      amenities: ["لابی با آسانسور اختصاصی", "تراس دورتادور با چشم‌انداز اقیانوس", "آشپزخانه مجهز · سری کامل میله", "پرداخت‌های مرمر کالاکتا", "خانه هوشمند تمام‌عیار", "استخر روف‌گاردن", "شیشه‌های ضدطوفان", "سرویس اختصاصی ساحل", "اسپا، باشگاه و اتاق‌های درمان", "کنسیرژ و پارکینگ امداد شبانه‌روزی", "اتاق نگهداری شراب با دمای کنترل‌شده", "دو جای پارک اختصاصی"],
    },
    address: "1455 Ocean Drive, Unit PH-4200",
    locationId: "miami-beach", typeId: "penthouse",
    price: 12500000, beds: 4, baths: 5, sqft: 4820,
    year: 2021, hoa: 4850,
    garage: { en: "2 spaces", fa: "۲ جای پارک" },
    floor: { en: "42nd–43rd floor", fa: "طبقه ۴۲ تا ۴۳" },
    lot: null,
    lat: 25.78, lng: -79.99,
    featured: true, isNew: false,
    images: ["p1-1", "p1-2", "p1-3", "p1-4", "p1-5"],
    pano: 0,
  },
  {
    id: "p2",
    en: {
      name: "One Bayfront Tower Residence", tag: "New to Market",
      description: [
        "Perched on the thirty-eighth floor directly over the water, this corner residence captures the full theater of Biscayne Bay — morning light across Virginia Key, sailboats tracing the shipping channel, and the shimmer of Downtown after dark.",
        "A split floor plan places the primary suite on its own wing, while the great room's glass wall slides fully open to a wrap balcony. Finishes include white oak flooring, an imported-stone kitchen with waterfall island, and spa baths in veined porcelain with brushed-brass fixtures.",
      ],
      amenities: ["Direct bay-front orientation", "Wraparound terrace · 640 sq ft", "Imported-stone chef's kitchen", "Waterfall island · bar seating", "Primary suite with bay views", "Spa baths · brushed brass", "Resort pool deck & cabanas", "State-of-the-art fitness center", "Private cinema & lounge", "24-hour security & valet", "EV charging · 2 spaces", "Pet grooming salon"],
    },
    fa: {
      name: "اقامتگاه برج وان بی‌فرانت", tag: "تازه به بازار رسیده",
      description: [
        "این اقامتگاه گوشه‌ای از برج، بر طبقه سی‌وهشتم مستقیماً بر فراز آب نشسته و تمام تئاتر خلیج بیسکاین را در قاب دارد — نور صبحگاهی بر کی ویرجینیا، قایق‌های بادبانی که در مسیر کشتیرانی می‌گذرند و درخشش مرکز شهر پس از تاریکی.",
        "پلان تفکیک‌شده سوئیت اصلی را در بالی مستقل جای داده و دیوار شیشه‌ای نشیمن بزرگ کاملاً به بالکن دورتادور باز می‌شود. کف چوب بلوط سفید، آشپزخانه سنگ وارداتی با جزیره آبشاری و حمام‌های اسپا با سرامیک رگه‌دار و اتصالات برنجی مات، از دیگر پرداخت‌ها هستند.",
      ],
      amenities: ["نمای مستقیم رو به خلیج", "تراس دورتادور · ۶۴۰ فوت مربع", "آشپزخانه مجهز با سنگ وارداتی", "جزیره آبشاری · صندلی بار", "سوئیت اصلی با چشم‌انداز خلیج", "حمام اسپا · برنج مات", "سان‌دک استخر و کابانا", "باشگاه مجهز به روز", "سینما و لانژ خصوصی", "امنیت شبانه‌روزی و پارکینگ امداد", "شارژر خودروی برقی · دو جایگاه", "سالن آراستش حیوانات خانگی"],
    },
    address: "800 Brickell Bay Drive, Unit 3804",
    locationId: "brickell", typeId: "condominium",
    price: 3295000, beds: 3, baths: 3.5, sqft: 2640,
    year: 2019, hoa: 1680,
    garage: { en: "2 spaces", fa: "۲ جای پارک" },
    floor: { en: "38th floor", fa: "طبقه ۳۸" },
    lot: null,
    lat: 25.755, lng: -80.187,
    featured: true, isNew: true,
    images: ["p2-1", "p2-2", "p2-3", "p2-4", "p2-5"],
    pano: 0,
  },
  {
    id: "p3",
    en: {
      name: "Villa Elena", tag: "Historic Landmark",
      description: [
        "One of Coral Gables' storied Granada Grant estates, Villa Elena pairs 1926 Mediterranean revival architecture with a museum-quality restoration completed in 2020. Pecky-cypress ceilings, original wrought-iron railings and hand-laid terracotta speak to the city's founding era, while every system — from climate to kitchen — has been quietly rebuilt to modern standard.",
        "The grounds are the private spectacle: a lit north-south tennis court, a lagoon-style pool with coral fountains, and mature live oaks arranged beneath a canopy older than the city itself. A guest wing, staff quarters and a four-car motor court complete the composition.",
      ],
      amenities: ["Historic 1926 Mediterranean revival", "Museum-grade 2020 restoration", "Lagoon pool & coral fountains", "Lit north-south tennis court", "Mature oak canopy · 0.92 acre", "Pecky-cypress ceilings", "Guest wing & staff quarters", "Formal dining for fourteen", "Summer kitchen & loggia", "Four-car motor court", "Whole-home generator", "Wine cellar & tasting room"],
    },
    fa: {
      name: "ویلا النا", tag: "بنای تاریخی",
      description: [
        "ویلا النا یکی از املاک مشهور گرانادا گرانت در کورال گیبلز است که معماری احیای مدیترانه‌ای ۱۹۲۶ را با بازسازی‌ای در سطح موزه‌ای (۲۰۲۰) در کنار هم نشسته است. سقف‌های سرو معرق، نرده‌های آهنگری اصیل و کاشی‌های تراکوتای دست‌چین از عصر بنیان شهر می‌گویند؛ در حالی که همه سامانه‌ها — از سرمایش تا آشپزخانه — بی‌صدا به استاندارد امروز بازسازی شده‌اند.",
        "زمین‌های ملک خود تماشایی‌ترین بخشند: زمین تنیس روشن‌شده در محور شمالی–جنوبی، استخر لاگونی با فواره‌های مرجانی و بلوط‌های کهن‌سال زیر سایه‌بانی کهن‌تر از خود شهر. باله مهمان، اقامتگاه خدمه و حیاط خودروی چهار دستگاهی، این ترکیب را کامل می‌کنند.",
      ],
      amenities: ["احیای مدیترانه‌ای تاریخی ۱۹۲۶", "بازسازی موزه‌ای ۲۰۲۰", "استخر لاگونی و فواره‌های مرجانی", "زمین تنیس روشن‌شده شمالی–جنوبی", "بلوط کهن‌سال · زمین ۰٫۹۲ جریبی", "سقف‌های سرو معرق", "باله مهمان و اقامتگاه خدمه", "پذیرایی رسمی ۱۴ نفره", "آشپزخانه تابستانی و لوجیا", "حیاط خودروی چهار دستگاهی", "ژنراتور سراسری", "زیرزمین شراب و اتاق مزه‌یابی"],
    },
    address: "1421 Granada Boulevard",
    locationId: "coral-gables", typeId: "estate",
    price: 8950000, beds: 6, baths: 7, sqft: 8100,
    year: 1926, hoa: null,
    garage: { en: "3-car garage", fa: "گاراژ ۳ خودرو" },
    floor: null,
    lot: { en: "0.92 acre", fa: "۰٫۹۲ جریب" },
    lat: 25.722, lng: -80.268,
    featured: true, isNew: false,
    images: ["p3-1", "p3-2", "p3-3", "p3-4", "p3-5"],
    pano: 0,
  },
  {
    id: "p4",
    en: {
      name: "The Shoreline House", tag: "Beachfront",
      description: [
        "Set directly on the sand at the quiet southern end of Crandon Boulevard, this newly built shoreline residence reads like a piece of coastal sculpture — soft-stucco curves, deep terraces and glass that slides away entirely on the ocean side.",
        "Inside, a limewashed palette of shell and sand tones carries from the entry gallery to the ocean-room living space. The primary suite occupies its own floor with a private sunrise terrace, while the pool deck steps down through dunes of sea oats to a stretch of private beach. Island living adds a rare serenity: no through-traffic, village schools, and the Miami skyline glittering across the bay.",
      ],
      amenities: ["Direct private beach access", "Infinity-edge pool & sun shelf", "Curved architect-designed facade", "Limewashed coastal interiors", "Primary floor with sunrise terrace", "Outdoor shower & dune boardwalk", "Summer kitchen & fire lounge", "Hurricane-rated construction", "Whole-home water filtration", "Smart glass & automation", "Golf & tennis club eligibility", "Two-car garage · golf cart bay"],
    },
    fa: {
      name: "خانه ساحلی شورلاین", tag: "مشرف به ساحل",
      description: [
        "این خانه تازه‌ساخت، مستقیماً بر شن‌های انتهای آرام کرانندون بلوار نشسته و همچنان یک پیکره مجسمه‌وار ساحلی می‌نماید — انحناهای سیمان نرم، تراس‌های عمیق و شیشه‌هایی که در سمت اقیانوس کاملاً کنار می‌روند.",
        "در داخل، پالت آهک‌پوش با تُن‌های صدف و شن از گالری ورودی تا نشیمن روبه‌دریا جاری است. سوئیت اصلی یک طبقه کامل را با تراس خصوصی طلوع در اختیار دارد و دک استخر از دل تپه‌های جو دریایی به نوار ساحل اختصاصی می‌رسد. زندگی جزیره‌ای آرامشی کمیاب می‌بخشد: بدون ترافیک عبوری، با مدارس محله و خط آسمان میامی که آن‌سوی خلیج می‌درخشد.",
      ],
      amenities: ["دسترسی مستقیم به ساحل اختصاصی", "استخر بی‌مرز و سکوی آفتاب", "نمای منحنی طراحی معماران", "فضای داخلی ساحلی با آهک‌پوش", "طبقه اصلی با تراس طلوع", "دوش فضای باز و مسیر چوبی تپه‌های شنی", "آشپزخانه تابستانی و لانژ آتش", "ساخت مقاوم در برابر طوفان", "تصفیه آب سراسری", "شیشه هوشمند و اتوماسیون", "واجد شرایط باشگاه گلف و تنیس", "گاراژ ۲ خودرو · جای گلف‌کار"],
    },
    address: "780 Crandon Boulevard",
    locationId: "key-biscayne", typeId: "beach-house",
    price: 14900000, beds: 5, baths: 6, sqft: 5600,
    year: 2023, hoa: null,
    garage: { en: "2-car garage", fa: "گاراژ ۲ خودرو" },
    floor: { en: "2 stories", fa: "دو طبقه" },
    lot: { en: "0.74 acre", fa: "۰٫۷۴ جریب" },
    lat: 25.69, lng: -80.155,
    featured: true, isNew: false,
    images: ["p4-1", "p4-2", "p4-3", "p4-4", "p4-5"],
    pano: 0,
  },
  {
    id: "p5",
    en: {
      name: "Casa Alhambra", tag: "New Construction",
      description: [
        "On one of the Gables' most prestigious streets, Casa Alhambra reinterprets Andalusian tradition with contemporary restraint — a hand-troweled stucco facade, arched loggias and a courtyard entry cooled by a fountain of travertine.",
        "The main floor flows from a gallery hall to a double-height great room and a kitchen built for gathering, with a twelve-foot island in honed marble. Upstairs, five suites include a primary with terrace views toward the golf course. Outside, a resort pool, covered loggia with summer kitchen and a fenced lawn complete a home designed for both entertaining and quiet Sunday afternoons.",
      ],
      amenities: ["Courtyard entry with fountain", "Double-height great room", "Honed-marble chef's island", "Primary terrace · golf course views", "Five en-suite bedrooms", "Resort pool & sun shelf", "Covered loggia · summer kitchen", "Formal dining & library", "Elevator-ready stacked plan", "Three-car garage", "Impact windows throughout", "Gated community proximity"],
    },
    fa: {
      name: "کاسا الحمبرا", tag: "ساخت جدید",
      description: [
        "کاسا الحمبرا در یکی از پرافتخارترین خیابان‌های گیبلز، سنت اندلسی را با رستاخیز امروز بازتفسیر می‌کند — نمای سیمان دست‌مالی، لوجیاهای قوسی و ورودی حیاط مرکزی که فواره تراورتنش از آن خنکی می‌سازد.",
        "طبقه اصلی از تالار گالری به نشیمن دوطبقه و آشپزخانه‌ای برای دورهم‌نشینی می‌رسد؛ با جزیره دوازده‌فوتی مرمر ساب‌خورده. در بالا، پنج سوئیت جای دارند که سوئیت اصلی با تراس رو به زمین گلف از همه چشم‌گیرتر است. استخر محلی، لوجیا سایه‌دار با آشپزخانه تابستانی و چمن محصور، خانه‌ای را کامل می‌کنند که هم برای میزبانی و هم برای عصرهای یکشنبه‌ی آرام طراحی شده است.",
      ],
      amenities: ["ورودی حیاط مرکزی با فواره", "نشیمن بزرگ دوطبقه", "جزیره آشپزخانه مرمر ساب‌خورده", "تراس اصلی · چشم‌انداز زمین گلف", "پنج اتاق خواب مستقل با حمام", "استخر محلی و سکوی آفتاب", "لوجیا سایه‌دار · آشپزخانه تابستانی", "پذیرایی رسمی و کتابخانه", "پلان آماده نصب آسانسور", "گاراژ ۳ خودرو", "پنجره ضربه‌خیر در سراسر بنا", "نزدیکی به مجتمع دروازه‌دار"],
    },
    address: "902 Alhambra Circle",
    locationId: "coral-gables", typeId: "estate",
    price: 6450000, beds: 5, baths: 6, sqft: 6750,
    year: 2018, hoa: null,
    garage: { en: "3-car garage", fa: "گاراژ ۳ خودرو" },
    floor: { en: "2 stories", fa: "دو طبقه" },
    lot: { en: "0.61 acre", fa: "۰٫۶۱ جریب" },
    lat: 25.72, lng: -80.242,
    featured: false, isNew: false,
    images: ["p5-1", "p5-2", "p5-3", "p5-4", "p5-5"],
    pano: 0,
  },
  {
    id: "p6",
    en: {
      name: "La Gorce Island Retreat", tag: "Waterfront · Dock",
      description: [
        "La Gorce Island is one of Miami Beach's most guarded enclaves — a single guard-gated loop of estates around a golf-course core. Number 54 sits on the western reach with an unbroken sunset view across Indian Creek and a deep-water dock awaiting a yacht of up to eighty feet.",
        "The residence itself balances polish and ease: a great room opened to the water line, a kitchen in quiet whites with a marble waterfall island, and a primary suite with a private terrace where the evening arrives by boat light. The pool deck, steps from the seawall, is ringed in mature palms for total privacy.",
      ],
      amenities: ["Guard-gated island security", "80-ft deep-water dock permit", "Western sunset waterfront", "Heated pool & palm garden", "Marble waterfall island kitchen", "Primary terrace over the water", "Four en-suite bedrooms", "Impact glass · generator", "Outdoor kitchen & lounge", "Private boat slip adjacent", "Golf-course community", "Smart lighting & shading"],
    },
    fa: {
      name: "ویلای آرامش لا گورس", tag: "مشرف به آب · اسکله",
      description: [
        "جزیره لا گورس یکی از محافظت‌شده‌ترین گوشه‌های میامی بیچ است — حلقه‌ای دروازه‌دار از املاک گرد زمین گلف. شماره ۵۴ بر ضلع غربی نشسته با چشم‌انداز بی‌وقفه غروب بر ایندین کریک و اسکله آب عمیق که جای یوختی تا هشتاد فوت را دارد.",
        "خانه خود میان پُروِها و آسودگی توازنی می‌سازد: نشیمنی گشوده تا خط آب، آشپزخانه‌ای در سپیدی‌های آرام با جزیره مرمری آبشاری و سوئیت اصلی با تراس خصوصی که شب با نور قایق‌ها به آن می‌رسد. دک استخر، چند قدمی دیوار ساحلی، با حلقه‌ای از نخل‌های کهن‌سال کاملاً خصوصی شده است.",
      ],
      amenities: ["امنیت جزیره با دروازه نگهبانی", "مجوز اسکله آب عمیق ۸۰ فوت", "ساحل غربی با چشم‌انداز غروب", "استخر گرم و باغ نخل", "آشپزخانه با جزیره مرمری آبشاری", "تراس اصلی مشرف به آب", "چهار اتاق خواب مستقل با حمام", "شیشه ضربه‌خیر · ژنراتور", "آشپزخانه و نشیمن فضای باز", "اسلیپ قایق خصوصی مجاور", "محله زمین گلف", "روشنایی و سایه‌بان هوشمند"],
    },
    address: "54 La Gorce Circle",
    locationId: "miami-beach", typeId: "single-family",
    price: 9800000, beds: 4, baths: 5, sqft: 4300,
    year: 2016, hoa: null,
    garage: { en: "2-car garage", fa: "گاراژ ۲ خودرو" },
    floor: { en: "2 stories", fa: "دو طبقه" },
    lot: { en: "0.58 acre", fa: "۰٫۵۸ جریب" },
    lat: 25.825, lng: -80.145,
    featured: true, isNew: false,
    images: ["p6-1", "p6-2", "p6-3", "p6-4", "p6-5"],
    pano: 0,
  },
  {
    id: "p7",
    en: {
      name: "The Solstice Residence", tag: "New to Market",
      description: [
        "A crisp, turn-key residence in Brickell's newest glass tower, designed for the way the neighborhood actually lives — dinner downstairs, the bay walk across the street, Downtown in ten minutes. The open plan is finished in warm minimalism: oak floors, a stone-clad kitchen wall, and a wide balcony tracking the sunset down Biscayne Bay.",
        "Building amenities rival a boutique hotel: a two-story fitness club, cold plunge and sauna, a residents' lounge with terrace, and a 29th-floor sky pool whose edge dissolves into the bay.",
      ],
      amenities: ["Two-story fitness club & spa", "Cold plunge · sauna · steam", "Sky pool on the 29th floor", "Residents' lounge & terrace", "Concierge & package suite", "Oak floors · stone kitchen", "Wide sunset balcony", "EV parking space", "Co-working business center", "Pet-friendly community", "Steps to Brickell Bay Walk", "Bicycle storage & repair"],
    },
    fa: {
      name: "اقامتگاه سولستیس", tag: "تازه به بازار رسیده",
      description: [
        "اقامتگاهی تمیز و آماده سکونت در تازه‌ترین برج شیشه‌ای بریکل، برای سبک واقعی این محله طراحی شده — شام در همان پایین، بی‌واک خلیج آن‌سوی خیابان و ده دقیقه تا مرکز شهر. پلان باز با مینیمالیسمی گرم پرداخت شده: کف بلوط، دیوار آشپزخانه سنگی و بالکنی پهن که غروب را در امتداد خلیج بیسکاین دنبال می‌کند.",
        "امکانات ساختمان با هتلی بوتیک رقابت می‌کند: باشگاه دوطبقه، استخر سرد و سونا، لانژ ساکنان با تراس و استخر آسمانی طبقه ۲۹ که لبه‌اش در خلیج گم می‌شود.",
      ],
      amenities: ["باشگاه و اسپای دوطبقه", "استخر سرد · سونا · بخار", "استخر آسمانی طبقه ۲۹", "لانژ و تراس ساکنان", "کنسیرژ و سوئیت بسته‌ها", "کف بلوط · آشپزخانه سنگی", "بالکن پهن رو به غروب", "جای پارک با شارژر برقی", "مرکز کار اشتراکی", "محله دوستدار حیوانات خانگی", "چند قدمی تا بی‌واک بریکل", "نگهداری و تعمیر دوچرخه"],
    },
    address: "1250 Brickell Bay Drive, Unit 2902",
    locationId: "brickell", typeId: "condominium",
    price: 1895000, beds: 2, baths: 2, sqft: 1580,
    year: 2022, hoa: 1120,
    garage: { en: "1 space", fa: "۱ جای پارک" },
    floor: { en: "29th floor", fa: "طبقه ۲۹" },
    lot: null,
    lat: 25.738, lng: -80.185,
    featured: false, isNew: true,
    images: ["p7-1", "p7-2", "p7-3", "p7-4", "p7-5"],
    pano: 0,
  },
  {
    id: "p8",
    en: {
      name: "Bal Harbour Sky Residence", tag: "Oceanfront",
      description: [
        "Directly above the sand where Collins Avenue turns quiet, this full-floor sky residence looks east to the Atlantic and west to the mangrove shoreline of the Intercoastal. Bal Harbour is Miami's most polished address — couture shopping, white-glove service and a beach that never feels crowded.",
        "The residence spans 3,240 square feet of wraparound glass with a 900-square-foot terrace. Interiors are delivered fully furnished in a serene tropical-modern palette; residents enjoy a private restaurant, beach service with cabanas, and a wellness floor with ocean-view treatment rooms.",
      ],
      amenities: ["Full-floor oceanfront residence", "900 sq ft wraparound terrace", "Private restaurant & bar", "Beach service with cabanas", "Ocean-view spa & wellness floor", "Infinity pool & hot garden", "Concierge, valet & doormen", "Furnished · turn-key", "Two parking spaces · EV", "Wine room & tasting lounge", "Pet spa & grooming", "Housekeeping on request"],
    },
    fa: {
      name: "اقامتگاه آسمانی بال هاربر", tag: "مشرف به اقیانوس",
      description: [
        "این اقامتگاه یک‌طبقه‌کامل، مستقیماً بر فراز شن‌هایی که کالینز اونیو در آن‌ها به آرامش می‌رسد، نشسته — به خاور، رو به اقیانوس اطلس، و به باختر، رو به خط ساحلی حراوان اینترکوستال. بال هاربر نشانی‌ترین و آراسته‌ترین نشانی میامی است — خرید کوتور، خدماتی سفیددستکش و ساحلی که هیچ‌گاه شلوغ نمی‌شود.",
        "ملک در ۳٬۲۴۰ فوت مربع شیشه دورتادور با تراسی ۹۰۰ فوت مربعی گسترده است. فضای داخلی کاملاً مبله و در پالتی آرام از مدرنِ گرمسیری تحویل می‌شود؛ ساکنان از رستوران خصوصی، سرویس ساحل با کابانا و طبقه تندرستی با اتاق‌های درمان مشرف به اقیانوس بهره‌مندند.",
      ],
      amenities: ["ملک یک‌طبقه‌کامل مشرف به اقیانوس", "تراس دورتادور ۹۰۰ فوت مربعی", "رستوران و بار خصوصی", "سرویس ساحل با کابانا", "اسپا و طبقه تندرستی با چشم‌انداز اقیانوس", "استخر بی‌مرز و باغ آبتنی", "کنسیرژ، پارکینگ امداد و سرایدار", "مبله · آماده سکونت", "دو جای پارک · شارژر برقی", "اتاق شراب و لانژ مزه‌یابی", "اسپا و آراستش حیوانات خانگی", "خدمات نظافت درخواستی"],
    },
    address: "9701 Collins Avenue, Unit 1201",
    locationId: "bal-harbour", typeId: "penthouse",
    price: 7250000, beds: 3, baths: 4, sqft: 3240,
    year: 2020, hoa: 3450,
    garage: { en: "2 spaces", fa: "۲ جای پارک" },
    floor: { en: "12th floor", fa: "طبقه ۱۲" },
    lot: null,
    lat: 25.888, lng: -80.124,
    featured: true, isNew: false,
    images: ["p8-1", "p8-2", "p8-3", "p8-4", "p8-5"],
    pano: 0,
  },
  {
    id: "p9",
    en: {
      name: "The Grove Bay Cottage", tag: "Bayfront",
      description: [
        "On Bayshore Drive, where Coconut Grove meets the water, this West Indian–inspired cottage captures the village spirit — deep verandas, jalousied sunlight and a garden path leading to a private stretch of bay shoreline with two sailboat moorings.",
        "The plan is relaxed and generous: a family kitchen open to the porch, a study lined in pecky cypress, and a primary suite with a sleeping porch made for the bay breeze. Regatta season passes literally at the dock; dinner at the marina is a five-minute stroll.",
      ],
      amenities: ["Private bay shoreline & moorings", "Deep verandas · West Indian style", "Pecky-cypress study", "Sleeping porch on the bay", "Walk to Dinner Key marina", "Mature tropical garden", "Outdoor shower & boat wash", "Impact windows · generator", "Two-car garage · bike room", "Top-rated village schools", "Regatta-front seating", "Quiet cul-de-sac street"],
    },
    fa: {
      name: "کلبه ساحل گروو", tag: "مشرف به خلیج",
      description: [
        "در بی‌شور درایو، جایی که کوکونات گروو به آب می‌رسد، این کلبه الهام‌گرفته از سبک هند غربی روح محله را در خود دارد — ایوان‌های عمیق، آفتاب پالایش‌شده از جالوزی و مسیر باغی که به نوار خصوصی ساحل خلیج با دو لنگرگاه قایق بادبانی می‌رسد.",
        "پلان خانه راحت و سخاوتمندانه است: آشپزخانه خانوادگی گشوده به ایوان، اتاق مطالعه با پوشش سرو معرق و سوئیت اصلی با ایوان‌خوابی که برای نسیم خلیج ساخته شده. فصل رگاتا دقیقاً کنار اسکله می‌گذرد و شام در مارینا پنج دقیقه پیاده است.",
      ],
      amenities: ["ساحل اختصاصی خلیج و لنگرگاه", "ایوان‌های عمیق به سبک هند غربی", "اتاق مطالعه سرو معرق", "ایوان‌خواب رو به خلیج", "پیاده تا مارینا دینر کی", "باغ گرمسیری کهن‌سال", "دوش فضای باز و محل شست‌وشوی قایق", "پنجره ضربه‌خیر · ژنراتور", "گاراژ ۲ خودرو · اتاق دوچرخه", "مدارس ممتاز محله", "جایگاه روبه‌روی رگاتا", "خیابان بن‌بست آرام"],
    },
    address: "3488 Bayshore Drive",
    locationId: "coconut-grove", typeId: "beach-house",
    price: 5975000, beds: 4, baths: 4, sqft: 3650,
    year: 2015, hoa: null,
    garage: { en: "2-car garage", fa: "گاراژ ۲ خودرو" },
    floor: { en: "2 stories", fa: "دو طبقه" },
    lot: { en: "0.42 acre", fa: "۰٫۴۲ جریب" },
    lat: 25.706, lng: -80.258,
    featured: false, isNew: false,
    images: ["p9-1", "p9-2", "p9-3", "p9-4", "p9-5", "p9-6"],
    pano: 0,
  },
  {
    id: "p10",
    en: {
      name: "Miami Shores Bay Modern", tag: "Bayfront",
      description: [
        "Miami Shores is the village on the bay that Miami forgot to overprice — and 388 NE 96th Street is its proof of concept. This 2021 bayfront modern opens its entire main level to a seawall horizon: Downtown sits center stage, framed like a work of art between twin live oaks.",
        "Four suites, a media room and a chef's kitchen with a concealed pantry keep daily life effortless, while the dock with lift and the heated salt pool make weekends feel like a private club. Ten minutes to the Design District, twenty to the airport.",
      ],
      amenities: ["Unobstructed Downtown views", "Dock with boat lift", "Heated salt-water pool", "Chef's kitchen · hidden pantry", "Four en-suite bedrooms", "Media & game room", "Twin live oaks · 0.35 acre", "2021 construction · impact glass", "Whole-home automation", "Solar array & battery backup", "EV charger in garage", "Village feel · A-rated schools"],
    },
    fa: {
      name: "ویلای مدرن ساحل میامی شورز", tag: "مشرف به خلیج",
      description: [
        "میامی شورز روستایی بر حاشیه خلیج است که میامی فرصت گران‌کردنش را از دست داد — و شماره ۳۸۸ خیابان نودوششم شمال‌شرقی اثبات همین ادعاست. این مدرنِ ساحل‌نشینِ ۲۰۲۱ تمام طبقه اصلی را تا افق دیوار ساحلی می‌گشاید: مرکز شهر بر صحنه اصلی، قاب‌شده همچنان یک اثر هنری میان دو بلوط هم‌تاج.",
        "چهار سوئیت، اتاق رسانه و آشپزخانه مجهز با پنت‌ری پنهان زندگی روزمره را بی‌دغدغه می‌کنند و اسکله با بالابر و استخر آب شور گرم، آخر هفته‌ها را شبیه یک باشگاه خصوصی می‌کند. ده دقیقه تا دیزاین دیستریکت، بیست دقیقه تا فرودگاه.",
      ],
      amenities: ["چشم‌انداز بی‌مانع مرکز شهر", "اسکله با بالابر قایق", "استخر آب شور گرم‌شونده", "آشپزخانه مجهز · پنت‌ری پنهان", "چهار اتاق خواب مستقل با حمام", "اتاق رسانه و بازی", "دو بلوط هم‌تاج · زمین ۰٫۳۵ جریبی", "ساخت ۲۰۲۱ · شیشه ضربه‌خیر", "اتوماسیون سراسری", "پنل خورشیدی و باتری پشتیبان", "شارژر برقی در گاراژ", "حس محله · مدارس درجه A"],
    },
    address: "388 Northeast 96th Street",
    locationId: "miami-shores", typeId: "single-family",
    price: 3695000, beds: 4, baths: 4, sqft: 3900,
    year: 2021, hoa: null,
    garage: { en: "2-car garage", fa: "گاراژ ۲ خودرو" },
    floor: { en: "2 stories", fa: "دو طبقه" },
    lot: { en: "0.35 acre", fa: "۰٫۳۵ جریب" },
    lat: 25.862, lng: -80.19,
    featured: false, isNew: false,
    images: ["p10-1", "p10-2", "p10-3", "p10-4", "p10-5", "p10-6"],
    pano: 0,
  },
  {
    id: "p11",
    en: {
      name: "Venetian Isles Waterfront Villa", tag: "Waterfront · Dock",
      description: [
        "The Venetian Islands are Miami's most recognizable ribbon of waterfront addresses — a causeway of white streets connecting Miami Beach to the mainland mid-bay. Number 245 West Dilido commands the widest water view on the block: open bay to the southeast, Downtown glowing to the southwest.",
        "Rebuilt in 2019 in a quiet modern vernacular, the villa layers coral-stone texture against glass walls and a floating staircase. The primary suite's balcony catches both sunrise over the bay and the midnight skyline; the dock below holds a sixty-foot tender with ease.",
      ],
      amenities: ["Wide southeast bay exposure", "60-ft dock with jet ski lift", "Coral-stone & glass composition", "Floating staircase · gallery hall", "Primary balcony · dual views", "Chef's kitchen · butler's pantry", "Heated pool & bocce court", "Guest suite with kitchenette", "Impact glass · smart home", "Two-car garage · side court", "Walkable island loop", "Minutes to South Beach"],
    },
    fa: {
      name: "ویلای ساحل‌نشین جزایر ونیشن", tag: "مشرف به آب · اسکله",
      description: [
        "جزایر ونیشن شناخته‌شده‌ترین روبان نشانی‌های کنارآبی میامی‌اند — گذری از خیابان‌های سفید که میامی بیچ را در میانه خلیج به خشکی می‌پیوندد. شماره ۲۴۵ وست دیلیدو پهن‌ترین چشم‌انداز آب کوچه را در اختیار دارد: خلیج گشوده به سمت جنوب‌شرق و مرکز شهر درخشان به سمت جنوب‌غرب.",
        "ویلا در ۲۰۱۹ با گویشویی آرام از مدرنیته بازسازی شد و بافت سنگ مرجانی را بر دیوارهای شیشه‌ای و پله معلق نشسته است. بالکن سوئیت اصلی هم طلوع بر خلیج را در قاب دارد و هم خط آسمان نیمه‌شب را؛ اسکله زیر آن، قایق ۶۰ فوتی را به‌آسانی جای می‌دهد.",
      ],
      amenities: ["چشم‌انداز پهن جنوب‌شرقی به خلیج", "اسکله ۶۰ فوت با بالابر جت‌اسکی", "ترکیب سنگ مرجانی و شیشه", "پله معلق · تالار گالری", "بالکن اصلی · دو چشم‌انداز", "آشپزخانه مجهز · پنت‌ری خدمه", "استخر گرم و زمین بوچه", "سوئیت مهمان با آشپزخانه کوچک", "شیشه ضربه‌خیر · خانه هوشمند", "گاراژ ۲ خودرو · حیاط کناری", "حلقه پیاده‌روی جزیره", "چند دقیقه تا ساوث بیچ"],
    },
    address: "245 West Dilido Drive",
    locationId: "venetian-islands", typeId: "single-family",
    price: 7900000, beds: 5, baths: 5, sqft: 5150,
    year: 2019, hoa: null,
    garage: { en: "2-car garage", fa: "گاراژ ۲ خودرو" },
    floor: { en: "2 stories", fa: "دو طبقه" },
    lot: { en: "0.50 acre", fa: "۰٫۵۰ جریب" },
    lat: 25.795, lng: -80.16,
    featured: false, isNew: false,
    images: ["p11-1", "p11-2", "p11-3", "p11-4", "p11-5"],
    pano: 0,
  },
  {
    id: "p12",
    en: {
      name: "Pine Tree Drive Estate", tag: "Waterfront · Dock",
      description: [
        "Pine Tree Drive is the quiet, tree-lined counterpoint to Ocean Drive — estates sheltered behind Indian Creek's green corridor. This 2017 build presents a modern white facade over 0.66 acres, with a motor court framed by royal palms and a loggia that steps down to an eighty-foot pool.",
        "Inside, rooms are scaled for both giving and gathering: a formal dining room seating fourteen, a screening lounge, and a kitchen with twin marble islands. The waterfront side offers a seawall dock, sunset orientation and complete privacy behind mature ficus.",
      ],
      amenities: ["80-ft heated pool & spa", "Seawall dock · sunset water", "Motor court · royal palms", "Twin-island marble kitchen", "Formal dining for fourteen", "Screening lounge", "Five suites · primary floor", "0.66 acre · mature ficus", "Summer kitchen & pavilion", "Generator · impact glass", "Gated entry · camera system", "Near Bal Harbour Shops"],
    },
    fa: {
      name: "عمارت پاینت‌تری درایو", tag: "مشرف به آب · اسکله",
      description: [
        "پاینت‌تری درایو همتای آرام و درخت‌کاری‌شده اوشن درایو است — املاکی پناه‌گرفته پشت کریدور سبز ایندین کریک. این بنای ۲۰۱۷ نمای مدرن سفید بر زمینی ۰٫۶۶ جریبی دارد؛ با حیاط خودروی قاب‌شده در نخل‌های سلطنتی و لوجیایی که پله‌پله تا استخر هشتاد فوت می‌رسد.",
        "در داخل، اتاق‌ها هم برای میزبانی مقیاس گرفته‌اند و هم برای دورهمی: پذیرایی رسمی چهارده نفره، لانژ سینمایی و آشپزخانه‌ای با دو جزیره مرمری. ضلع آبی ملک اسکله دیوار ساحلی، جهت‌گیری غروب و حریم خصوصی کامل پشت فیکه‌های کهن‌سال را پیشنهاد می‌کند.",
      ],
      amenities: ["استخر و اسپای ۸۰ فوتی گرم‌شونده", "اسکله دیوار ساحلی · آبِ غروب", "حیاط خودرو · نخل‌های سلطنتی", "آشپزخانه با دو جزیره مرمری", "پذیرایی رسمی ۱۴ نفره", "لانژ سینمایی", "پنج سوئیت · طبقه اصلی", "زمین ۰٫۶۶ جریبی · فیکه‌های کهن‌سال", "آشپزخانه تابستانی و پاویون", "ژنراتور · شیشه ضربه‌خیر", "ورودی دروازه‌دار · دوربین مداربسته", "نزدیک بال‌هاربر شاپس"],
    },
    address: "5501 Pine Tree Drive",
    locationId: "miami-beach", typeId: "single-family",
    price: 10750000, beds: 5, baths: 6, sqft: 6200,
    year: 2017, hoa: null,
    garage: { en: "3-car garage", fa: "گاراژ ۳ خودرو" },
    floor: { en: "2 stories", fa: "دو طبقه" },
    lot: { en: "0.66 acre", fa: "۰٫۶۶ جریب" },
    lat: 25.815, lng: -80.135,
    featured: true, isNew: false,
    images: ["p12-1", "p12-2", "p12-3", "p12-4", "p12-5"],
    pano: 0,
  },
];

export const AREA = { office: "1300 Brickell Bay Drive, Suite 2200, Miami, FL 33131", hours: { en: "Mon – Sat · 9:00 AM – 7:00 PM", fa: "شنبه تا پنجشنبه · ۹:۰۰ تا ۱۹:۰۰" } };
