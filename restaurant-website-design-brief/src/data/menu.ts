import type { Locale } from "@/i18n/config";

export type MenuItem = {
  id: number;
  slug: string;
  sectionSlug: string;
  name: string;
  description: string;
  priceCents: number;
  tags: string[];
  signature: boolean;
  available: boolean;
  sortOrder: number;
};

export type MenuSection = {
  slug: string;
  title: string;
  blurb: string;
  sortOrder: number;
  items: MenuItem[];
};

export type MenuBundle = MenuSection[];

export const DIET_FILTER_KEYS = ["all", "vegetarian", "vegan", "gluten-free", "spicy"] as const;
export type DietFilterKey = (typeof DIET_FILTER_KEYS)[number];

/** Short badge text is locale-neutral (V / VG / GF); labels come from `menu.legend.*`. */
export const TAG_META: Record<string, { short: string; tone: "olive" | "sage" | "terracotta" | "clay" | "bark" }> = {
  vegetarian: { short: "V", tone: "olive" },
  vegan: { short: "VG", tone: "olive" },
  "gluten-free": { short: "GF", tone: "sage" },
  spicy: { short: "SP", tone: "terracotta" },
  nut: { short: "N", tone: "clay" },
  raw: { short: "RAW", tone: "bark" },
};

type SeedItem = {
  slug: string;
  section: string;
  name: string;
  nameFa: string;
  description: string;
  descriptionFa: string;
  priceCents: number;
  tags?: string[];
  signature?: boolean;
};

export const SEED_SECTIONS = [
  {
    slug: "hearth",
    title: "From the Hearth",
    titleFa: "از دلِ اجاق",
    blurb: "Small plates finished in the embers — most arrive within minutes of the fire.",
    blurbFa: "بشقاب‌های کوچک که در ذغال تمام می‌شوند — بیشترشان چند دقیقه بعد از آتش می‌رسند.",
    sortOrder: 1,
  },
  {
    slug: "bread",
    title: "Wood-Oven Breads",
    titleFa: "نانِ تنور چوبی",
    blurb: "Baked at dawn in our 900° stone oven and served with cultured butter or our ember oil.",
    blurbFa: "سحرگاه در تنور سنگی ۹۰۰ درجه پخته می‌شود و با کرهٔ تخمیری یا روغن ذغالی سرو می‌شود.",
    sortOrder: 2,
  },
  {
    slug: "pasta",
    title: "Handmade Pasta",
    titleFa: "پاستای خانگی",
    blurb: "Rolled and cut in-house every afternoon. Half-portions available on request.",
    blurbFa: "هر بعدازظهر در آشپزخانهٔ خودمان باز و بریده می‌شود. نصف‌پرس هم موجود است.",
    sortOrder: 3,
  },
  {
    slug: "fire",
    title: "Cooked Over Fire",
    titleFa: "پخته بر آتش",
    blurb: "Whole animals, day-boat fish and hearth-roasted vegetables from the wood grill.",
    blurbFa: "حیوان کامل، ماهی صیدِ روز و سبزیجات برشته از گریل چوبی.",
    sortOrder: 4,
  },
  {
    slug: "garden",
    title: "Garden & Sides",
    titleFa: "باغ و مخلفات",
    blurb: "Produce from Sauvie Island farms, picked the morning we serve it.",
    blurbFa: "محصول مزرعه‌های جزیرهٔ ساوی، صبحِ همان روزی که سرو می‌شود چیده شده.",
    sortOrder: 5,
  },
  {
    slug: "dessert",
    title: "Wood-Oven Desserts",
    titleFa: "دسرهای تنور چوبی",
    blurb: "Order these when you order your mains — the oven does the rest.",
    blurbFa: "این‌ها را همراه غذای اصلی سفارش دهید — بقیه‌اش کار تنور است.",
    sortOrder: 6,
  },
];

export const SEED_ITEMS: SeedItem[] = [
  {
    slug: "ember-charred-leeks",
    section: "hearth",
    name: "Ember-Charred Leeks",
    nameFa: "تره‌فرنگی ذغالی",
    description: "Hazelnut romesco, brown butter crumb, chive oil.",
    descriptionFa: "رومسکوی فندق، خردهٔ کرهٔ قهوه‌ای، روغن تره.",
    priceCents: 1450,
    tags: ["vegetarian"],
  },
  {
    slug: "wood-fired-oysters",
    section: "hearth",
    name: "Wood-Fired Oysters",
    nameFa: "صدف تنوری",
    description: "Six Willapa Bay oysters, smoked chili butter, pickled shallot.",
    descriptionFa: "شش صدف خلیج ویلاپا، کرهٔ فلفل دودی، موسیر ترش.",
    priceCents: 2100,
    tags: ["spicy"],
    signature: true,
  },
  {
    slug: "hearth-burrata",
    section: "hearth",
    name: "Hearth Burrata",
    nameFa: "بوراتای اجاق",
    description: "Blistered sungold tomatoes, basil oil, grilled levain.",
    descriptionFa: "گوجه‌های سان‌گلد کبابی، روغن ریحان، نان ترش گریل.",
    priceCents: 1850,
    tags: ["vegetarian"],
  },
  {
    slug: "smoked-beet-carpaccio",
    section: "hearth",
    name: "Smoked Beet Carpaccio",
    nameFa: "کارپاچوی چغندر دودی",
    description: "Whipped goat cheese, candied walnut, sherry gastrique.",
    descriptionFa: "پنیر بز زده‌شده، گردوی شکری، سس شری.",
    priceCents: 1600,
    tags: ["vegetarian", "gluten-free", "nut"],
  },
  {
    slug: "ember-roasted-marrow",
    section: "hearth",
    name: "Roasted Bone Marrow",
    nameFa: "مغز استخوان برشته",
    description: "Parsley salad, ember salt, grilled sourdough.",
    descriptionFa: "سالاد جعفری، نمک ذغالی، نان ترش گریل.",
    priceCents: 1900,
    signature: true,
  },
  {
    slug: "charred-shishito",
    section: "hearth",
    name: "Charred Shishitos",
    nameFa: "فلفل شیثیتوی کبابی",
    description: "Togarashi, lime, flaky salt.",
    descriptionFa: "توگاراشی، لیمو، نمک درشت.",
    priceCents: 1100,
    tags: ["vegan", "gluten-free", "spicy"],
  },
  {
    slug: "hearth-sourdough",
    section: "bread",
    name: "Hearth Sourdough",
    nameFa: "نان ترشِ اجاق",
    description: "Whole loaf, 48-hour ferment, cultured butter, ember oil.",
    descriptionFa: "نان کامل، تخمیر ۴۸ ساعته، کرهٔ تخمیری، روغن ذغالی.",
    priceCents: 1200,
    tags: ["vegetarian"],
    signature: true,
  },
  {
    slug: "flatbread-whipped-ricotta",
    section: "bread",
    name: "Flatbread · Whipped Ricotta",
    nameFa: "نان تخت با ریکوتای زده‌شده",
    description: "Hot honey, thyme, cracked pepper.",
    descriptionFa: "عسل تند، آویشن، فلفل سیاه شکسته.",
    priceCents: 1700,
    tags: ["vegetarian"],
  },
  {
    slug: "flatbread-crimini",
    section: "bread",
    name: "Flatbread · Wild Mushroom",
    nameFa: "نان تخت با قارچ وحشی",
    description: "Crimini, taleggio, rosemary, black garlic.",
    descriptionFa: "قارچ کرمینی، تالگیو، رزماری، سیر سیاه.",
    priceCents: 1900,
    tags: ["vegetarian"],
  },
  {
    slug: "focaccia",
    section: "bread",
    name: "Rosemary Focaccia",
    nameFa: "فوکاچیای رزماری",
    description: "Olive oil, flaky salt — half pan.",
    descriptionFa: "روغن زیتون، نمک درشت — نصف سینی.",
    priceCents: 950,
    tags: ["vegan"],
  },
  {
    slug: "cacio-e-pepe",
    section: "pasta",
    name: "Tonnarelli Cacio e Pepe",
    nameFa: "تونارلی کاچو ئه په‌په",
    description: "Aged pecorino, toasted black pepper, nothing else.",
    descriptionFa: "پکورینوی کهنه، فلفل سیاه بو‌داده، همین و بس.",
    priceCents: 2200,
    tags: ["vegetarian"],
    signature: true,
  },
  {
    slug: "squid-ink-tagliatelle",
    section: "pasta",
    name: "Squid Ink Tagliatelle",
    nameFa: "تاگلیاتل با جوهر ماهی مرکب",
    description: "Dungeness crab, calabrian chili, bottarga, lemon.",
    descriptionFa: "خرچنگ دانجنِس، فلفل کالابریایی، بوتارگا، لیمو.",
    priceCents: 3400,
    tags: ["spicy"],
  },
  {
    slug: "brown-butter-ravioli",
    section: "pasta",
    name: "Brown Butter Ravioli",
    nameFa: "راویولی با کرهٔ قهوه‌ای",
    description: "Delicata squash, sage, amaretti crumb, parmigiano.",
    descriptionFa: "کدو، مریم‌گلی، خردهٔ آمارتی، پارمیجانو.",
    priceCents: 2700,
    tags: ["vegetarian", "nut"],
  },
  {
    slug: "ragu-pappardelle",
    section: "pasta",
    name: "Braised Lamb Pappardelle",
    nameFa: "پاپاردل با برهٔ آرام‌پز",
    description: "Shoulder braised six hours over embers, mint, pecorino.",
    descriptionFa: "شانهٔ بره که شش ساعت روی ذغال پخته، نعنا، پکورینو.",
    priceCents: 3100,
    signature: true,
  },
  {
    slug: "aglio-olio",
    section: "pasta",
    name: "Aglio, Olio & Peperoncino",
    nameFa: "آگلیو اولیو و فلفل",
    description: "Slow-toasted garlic, chili, parsley — add an egg for $3.",
    descriptionFa: "سیر آرام‌بو‌داده، فلفل، جعفری — تخم‌مرغ ۳ دلار.",
    priceCents: 2000,
    tags: ["vegan", "spicy"],
  },
  {
    slug: "dry-aged-ribeye",
    section: "fire",
    name: "Dry-Aged Ribeye",
    nameFa: "ریب‌آی رِستِ خشک",
    description: "45-day aged, ember-roasted bone marrow, charred allium, jus.",
    descriptionFa: "۴۵ روز استراحت، مغز استخوان ذغالی، پیازچهٔ کبابی، سس گوشت.",
    priceCents: 6800,
    tags: ["gluten-free"],
    signature: true,
  },
  {
    slug: "whole-branzino",
    section: "fire",
    name: "Whole Roasted Branzino",
    nameFa: "برانزینوی کامل تنوری",
    description: "Salt-crusted, fennel pollen, preserved lemon, salsa verde.",
    descriptionFa: "پوستهٔ نمک، گردهٔ رازیانه، لیموی ترشی، سالسا ورده.",
    priceCents: 4600,
    tags: ["gluten-free"],
  },
  {
    slug: "half-chicken",
    section: "fire",
    name: "Half Hearth Chicken",
    nameFa: "نیم‌مرغِ اجاق",
    description: "Brined 24 hours, ember jus, charred lemon, chicken fat potatoes.",
    descriptionFa: "۲۴ ساعت در آب‌نمک، سس اجاق، لیموی کبابی، سیب‌زمینی با چربی مرغ.",
    priceCents: 3600,
    tags: ["gluten-free"],
  },
  {
    slug: "pork-chop",
    section: "fire",
    name: "Smoked Pork Chop",
    nameFa: "راستهٔ خوک دودی",
    description: "Applewood smoke, burnt apple mostarda, watercress.",
    descriptionFa: "دود چوب سیب، موستاردای سیب، شاهی آبی.",
    priceCents: 4100,
    tags: ["gluten-free"],
  },
  {
    slug: "cauliflower-steak",
    section: "fire",
    name: "Whole Roasted Cauliflower",
    nameFa: "گل‌کلم کامل برشته",
    description: "Tahini, pomegranate, dukkah, herb salad.",
    descriptionFa: "طحینی، انار، دقه، سالاد سبزی.",
    priceCents: 2800,
    tags: ["vegan", "gluten-free", "nut"],
  },
  {
    slug: "little-gems",
    section: "garden",
    name: "Little Gems",
    nameFa: "کاهوی لیتل جِمز",
    description: "Green goddess, radish, pickled shallot.",
    descriptionFa: "سس الههٔ سبز، تربچه، موسیر ترشی.",
    priceCents: 1300,
    tags: ["vegetarian", "gluten-free"],
  },
  {
    slug: "ember-potatoes",
    section: "garden",
    name: "Ember Potatoes",
    nameFa: "سیب‌زمینی ذغالی",
    description: "Cooked in the coals, rosemary salt, garlic aioli.",
    descriptionFa: "در ذغال پخته، نمک رزماری، مایونز سیر.",
    priceCents: 1200,
    tags: ["vegetarian", "gluten-free"],
    signature: true,
  },
  {
    slug: "heirloom-tomatoes",
    section: "garden",
    name: "Heirloom Tomatoes",
    nameFa: "گوجه‌های ارثی",
    description: "Strawberry balsamic, basil, olive oil, sea salt.",
    descriptionFa: "بالزامیک توت‌فرنگی، ریحان، روغن زیتون، نمک دریا.",
    priceCents: 1400,
    tags: ["vegan", "gluten-free"],
  },
  {
    slug: "charred-broccolini",
    section: "garden",
    name: "Charred Broccolini",
    nameFa: "بروکولینی کبابی",
    description: "Chili, garlic, lemon zest.",
    descriptionFa: "فلفل، سیر، پوست لیمو.",
    priceCents: 1200,
    tags: ["vegan", "gluten-free", "spicy"],
  },
  {
    slug: "beet-salad",
    section: "garden",
    name: "Beet & Farro Salad",
    nameFa: "سالاد چغندر و فارو",
    description: "Pickled mustard seed, feta, mint, cider vinaigrette.",
    descriptionFa: "دانهٔ خردل ترشی، فتا، نعنا، سس سیب.",
    priceCents: 1550,
    tags: ["vegetarian"],
  },
  {
    slug: "olive-oil-cake",
    section: "dessert",
    name: "Olive Oil Cake",
    nameFa: "کیک روغن زیتون",
    description: "Roasted stone fruit, mascarpone, ember honey.",
    descriptionFa: "میوهٔ هسته‌دار برشته، ماسکارپونه، عسل ذغالی.",
    priceCents: 1300,
    tags: ["vegetarian"],
    signature: true,
  },
  {
    slug: "burnt-basque-cheesecake",
    section: "dessert",
    name: "Burnt Basque Cheesecake",
    nameFa: "چیزکیک سوختهٔ باسک",
    description: "Wood-oven caramelised top, macerated berries.",
    descriptionFa: "سطح کاراملی‌شده در تنور چوبی، توت‌های خیسانده.",
    priceCents: 1400,
    tags: ["vegetarian", "gluten-free"],
  },
  {
    slug: "dark-chocolate-tart",
    section: "dessert",
    name: "Dark Chocolate Tart",
    nameFa: "تارت شکلات تلخ",
    description: "Smoked salt, crème fraîche.",
    descriptionFa: "نمک دودی، خامهٔ ترش.",
    priceCents: 1350,
    tags: ["vegetarian"],
  },
  {
    slug: "affogato",
    section: "dessert",
    name: "Affogato al Fuoco",
    nameFa: "آفوگاتو اَل فوئوکو",
    description: "Vanilla gelato, ember-roasted espresso, amaretti.",
    descriptionFa: "بستنی وانیل، اسپرسوی ذغالی، آمارتی.",
    priceCents: 1100,
    tags: ["vegetarian", "nut"],
  },
];

export const SEED_REVIEWS = [
  {
    author: "Marguerite D.",
    authorFa: "مارگریت د.",
    meta: "Anniversary dinner · Regular since 2018",
    metaFa: "شام سالگرد · مشتری ثابت از ۲۰۱۸",
    rating: 5,
    body: "We have eaten here maybe forty times and the ribeye has never once been off. The room smells like woodsmoke and bread, the servers remember your name, and the wine list is priced like they actually want you to drink it.",
    bodyFa:
      "شاید چهل بار اینجا غذا خورده‌ایم و ریب‌آی حتی یک بار هم بد نبوده. سالن بوی دود چوب و نان می‌دهد، میزبان‌ها اسمتان را به یاد می‌آورند و قیمت فهرست شراب طوری است که واقعاً می‌خواهند شراب بنوشید.",
    source: "Google",
    sortOrder: 1,
  },
  {
    author: "Tobias R.",
    authorFa: "توبیاس ر.",
    meta: "Party of six, Saturday",
    metaFa: "میز شش‌نفره، شنبه",
    rating: 5,
    body: "Booked for my father's 70th and they sat us by the hearth without being asked. The whole branzino came out crackling, they deboned it tableside, and the burnt Basque cheesecake silenced a table of six loud people.",
    bodyFa:
      "برای هفتادسالگی پدرم رزرو کردم و بدون اینکه بگوییم ما را کنار اجاق نشاندند. برانزینوی کامل ترک‌خوران آمد، کنار میز استخوان‌هایش را جدا کردند و چیزکیک سوخته، شش آدم پرسروصدا را ساکت کرد.",
    source: "Google",
    sortOrder: 2,
  },
  {
    author: "Priya N.",
    authorFa: "پریا ن.",
    meta: "Gluten-free diner",
    metaFa: "مهمان بدون گلوتن",
    rating: 5,
    body: "Finally a fire kitchen that treats gluten-free like a menu and not an apology. Half the menu is already GF, the kitchen changed gloves without a fuss, and the ember potatoes are the best thing I ate all year.",
    bodyFa:
      "بالاخره آشپزخانه‌ای با آتش که بدون گلوتن را مثل یک منو می‌بیند نه یک عذرخواهی. نصف منو از قبل GF است، آشپزخانه بدون هیچ بهانه‌ای دستکش را عوض کرد و سیب‌زمینی ذغالی بهترین چیزی بود که امسال خوردم.",
    source: "Yelp",
    sortOrder: 3,
  },
  {
    author: "Cormac & Elise",
    authorFa: "کورمک و الیس",
    meta: "Visiting from Dublin",
    metaFa: "مهمان از دوبلین",
    rating: 5,
    body: "Walked in on a Tuesday with no booking and got two seats at the hearth counter. Watching the chef work that fire is the whole show. The cacio e pepe alone justified the flight.",
    bodyFa:
      "سه‌شنبه بدون رزرو رفتیم و دو صندلی کنار کانتر اجاق گرفتیم. تماشای کار سرآشپز با آتش، خودش تمام نمایش است. کاچو ئه په‌په به‌تنهایی ارزش سفر را داشت.",
    source: "Tripadvisor",
    sortOrder: 4,
  },
  {
    author: "Dana Whitfield",
    authorFa: "دانا ویتفیلد",
    meta: "Portland Monthly reader poll",
    metaFa: "نظرسنجی خوانندگان پورتلند مانتلی",
    rating: 5,
    body: "The most confident cooking in the city. Nothing on the plate needs explaining — smoke, salt, acid, and whatever the farms sent that morning.",
    bodyFa:
      "با‌اعتمادترین آشپزی شهر. هیچ چیز روی بشقاب نیاز به توضیح ندارد — دود، نمک، اسید و هر چه مزرعه‌ها آن صبح فرستاده‌اند.",
    source: "Press",
    sortOrder: 5,
  },
  {
    author: "Jonah P.",
    authorFa: "جونا پ.",
    meta: "Weeknight regular",
    metaFa: "مشتری شب‌های وسط هفته",
    rating: 4,
    body: "Go early or go late. Peak hours on a Friday the room is loud and the flatbread takes a while — but you are here to sit by a fire, so order the focaccia and settle in.",
    bodyFa:
      "زود بروید یا دیر. در ساعات شلوغ جمعه سالن پرسروصداست و نان تخت کمی طول می‌کشد — اما شما آمده‌اید کنار آتش بنشینید، پس فوکاچیا سفارش دهید و راحت باشید.",
    source: "Google",
    sortOrder: 6,
  },
];

/** Localized view of an item, using the Persian column with an English fallback. */
export const localizeItem = (
  item: { name: string; nameFa: string; description: string; descriptionFa: string },
  locale: Locale,
) => {
  if (locale === "fa") {
    return {
      name: item.nameFa || item.name,
      description: item.descriptionFa || item.description,
    };
  }
  return { name: item.name, description: item.description };
};
