/**
 * Terra & Thread — static demo catalog.
 *
 * All prices are whole Toman (IRT) integers — display goes through
 * `formatMoney()` from @/lib/money (the platform's single price formatter).
 * Every string exists in EN and FA; components pick with pick(locale, base, fa).
 * Image fields hold keys declared in joorchin/assets.json — resolved only via
 * `image(key)` from @/lib/images, never as direct paths.
 */

export const SHOP = {
  freeShip: 1_500_000,
  standardShip: 90_000,
  expressShip: 290_000,
};

export const COLORS = {
  cream: { name: "Cream", nameFa: "کرم", hex: "#F2E9D6" },
  ecru: { name: "Ecru", nameFa: "اکرو", hex: "#E6DCC2" },
  sand: { name: "Sand", nameFa: "شنی", hex: "#DDCBA4" },
  oat: { name: "Oat", nameFa: "بژ جو", hex: "#CDBB9A" },
  sage: { name: "Sage", nameFa: "سبز سیج", hex: "#9CAF88" },
  clay: { name: "Terracotta", nameFa: "آجری", hex: "#BC6D4E" },
};

export const CATEGORIES = ["Tops", "Bottoms", "Dresses", "Knitwear", "Accessories"];
export const CATEGORY_FA = {
  Tops: "بالاتنه",
  Bottoms: "پایین‌تنه",
  Dresses: "پیراهن",
  Knitwear: "بافت",
  Accessories: "اکسسوری",
};
export const GENDER_FA = { Men: "مردانه", Women: "زنانه", Unisex: "یونیسکس" };
export const BADGE_FA = { Bestseller: "پرفروش", New: "جدید" };
export const ONE_SIZE = "One Size";
export const ONE_SIZE_FA = "فری سایز";
export const SIZES = ["XS", "S", "M", "L", "XL"];

export const PRODUCTS = [
  {
    id: "everyday-crew-tee",
    name: "Everyday Crew Tee",
    nameFa: "تی‌شرت یقه‌گرد روزمره",
    price: 480_000,
    category: "Tops",
    gender: "Unisex",
    colors: ["cream", "sage", "clay"],
    sizes: SIZES,
    imageKey: "p-tee-1",
    gallery: ["p-tee-1", "p-tee-2", "p-tee-3"],
    badge: "Bestseller",
    rating: 4.8,
    reviewCount: 214,
    newest: false,
    blurb: "The tee that started it all. Mid-weight organic jersey, bio-washed until it feels like an old favourite on day one, cut with a slightly boxy body that skims instead of clings. Wear it to bed, to brunch, under everything.",
    blurbFa: "همان تی‌شرتی که همه‌چیز با آن شروع شد. جرسی نیمه‌سنگین از پنبه ارگانیک که با شست‌وشوی بیولوژیک از روز اول حس یک تی‌شرت قدیمی را می‌دهد؛ قد و اندازه‌ای کمی آزاد که آویزان است، نه چسبیده. برای خواب، برای کافه، برای زیر همه‌چیز.",
    details: [
      "220 gsm mid-weight organic cotton jersey",
      "GOTS & OEKO-TEX certified, bio-washed for softness",
      "Ribbed collar that keeps its shape wash after wash",
      "Cut boxy — take your usual size, or size down for a classic fit",
    ],
    detailsFa: [
      "جرسی نیمه‌سنگین ۲۲۰ گرمی از پنبه ارگانیک",
      "دارای گواهی GOTS و OEKO-TEX، با شست‌وشوی بیولوژیک برای نرمی بیشتر",
      "یقه بافت که فرم خود را شست‌وشو به شست‌وشو حفظ می‌کند",
      "قد و اندازه آزاد — سایز همیشگی‌تان را بگیرید یا برای فرم کلاسیک یک سایز کوچک‌تر",
    ],
    care: [
      "Machine wash cold with like colours",
      "Line dry in the shade — it dries fast",
      "Iron low · never bleach",
      "Torn a hole? Send it back for free mending within 2 years",
    ],
    careFa: [
      "با آب سرد و رنگ‌های هم‌خانواده بشویید",
      "در سایه روی خط آویزان کنید — سریع خشک می‌شود",
      "اتوی ملایم · هرگز سفیدکننده نزنید",
      "سوراخ شد؟ تا دو سال برای تعمیر رایگان برایمان بفرستید",
    ],
  },
  {
    id: "weekend-hoodie",
    name: "Weekend Hoodie",
    nameFa: "هودی آخر هفته",
    price: 890_000,
    category: "Tops",
    gender: "Men",
    colors: ["sage", "oat", "clay"],
    sizes: SIZES,
    imageKey: "p-hoodie",
    gallery: ["p-hoodie"],
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 186,
    newest: false,
    blurb: "Your weekend, upgraded. Brushed-back fleece that stays soft through a hundred washes, a double-lined hood that actually stands up, and cuffs that don't give up by October.",
    blurbFa: "آخر هفته‌ات را ارتقا بده. پرز درونی نرم که بعد از صد بار شست‌وشو هم نرم می‌ماند، کلاه دولایه که واقعاً سرپا می‌ماند و مچ‌هایی که تا پاییز ول نمی‌کنند.",
    details: [
      "400 gsm brushed-back organic fleece",
      "Double-lined hood with flat drawcords",
      "Kangaroo pocket with a hidden phone sleeve",
      "Relaxed unisex cut — size down for a snug fit",
    ],
    detailsFa: [
      "فلیس برس‌خورده ۴۰۰ گرمی ارگانیک",
      "کلاه دولایه با بند تخت",
      "جیب کانگورویی با جیب مخفی گوشی",
      "فرم آزاد یونیسکس — برای نشستن تنگ‌تر یک سایز کوچک‌تر",
    ],
    care: [
      "Machine wash cold, inside out",
      "Tumble dry low or hang dry",
      "Iron low on the reverse if needed",
    ],
    careFa: [
      "با آب سرد و از رو بشویید",
      "خشک‌کن ملایم یا آویزان کردن",
      "در صورت نیاز از رو با اتوی ملایم",
    ],
  },
  {
    id: "easy-wide-leg-pant",
    name: "Easy Wide-Leg Pant",
    nameFa: "شلوار دم‌پاگشاد راحت",
    price: 760_000,
    category: "Bottoms",
    gender: "Women",
    colors: ["sand", "sage", "ecru"],
    sizes: SIZES,
    imageKey: "p-pants",
    gallery: ["p-pants"],
    badge: "Bestseller",
    rating: 4.7,
    reviewCount: 132,
    newest: false,
    blurb: "The pant equivalent of a deep breath. High-rise and wide through the leg, with a hidden elastic back so they're as easy as they look — and pockets deep enough for a paperback.",
    blurbFa: "معادل یک نفس عمیق، اما به شکل شلوار. فاق بلند و دم‌پا گشاد با کش مخفی پشت کمر — به‌آسانی که به نظر می‌رسد؛ با جیب‌هایی به عمق یک کتاب جیبی.",
    details: [
      "Structured organic cotton poplin with a soft drape",
      "High-rise waist with hidden elastic back",
      "Deep side pockets + one back pocket",
      'Inseam 69 cm with a 5 cm hem allowance',
    ],
    detailsFa: [
      "پاپلین ساختارمند پنبه ارگانیک با افت نرم",
      "فاق بلند با کش مخفی در پشت کمر",
      "جیب‌های عمیق کنار + یک جیب پشت",
      "قد داخلی ۶۹ سانت با ۵ سانت اجازه لبه‌زنی",
    ],
    care: [
      "Machine wash cold",
      "Hang dry for the crispest drape",
      "Iron medium on the reverse",
    ],
    careFa: [
      "با آب سرد بشویید",
      "برای فرم تمیزتر آویزان خشک کنید",
      "از رو با اتوی متوسط",
    ],
  },
  {
    id: "sage-midi-dress",
    name: "Sage Midi Dress",
    nameFa: "پیراهن میدی سبز سیج",
    price: 980_000,
    category: "Dresses",
    gender: "Women",
    colors: ["sage", "cream"],
    sizes: SIZES,
    imageKey: "p-dress",
    gallery: ["p-dress"],
    badge: "New",
    rating: 4.6,
    reviewCount: 58,
    newest: true,
    blurb: "A one-and-done dress in breathable organic poplin. Throw it on with sneakers for the market, sandals for dinner. Pockets, obviously.",
    blurbFa: "یک پیراهن تک‌تکه از پاپلین خنک ارگانیک. با کتانی به بازار بروید، با صندل به شام. جیب دارد، البته که دارد.",
    details: [
      "Airy organic cotton poplin, 110 gsm",
      "Short sleeves, side slits, side pockets",
      "Midi length — 114 cm on size M",
      "Removable tie belt included",
    ],
    detailsFa: [
      "پاپلین سبک ۱۱۰ گرمی پنبه ارگانیک",
      "آستین کوتاه، شکاف کناری، جیب کنار",
      "قد میدی — ۱۱۴ سانت در سایز M",
      "کمربند گره‌ای جداشدنی همراه دارد",
    ],
    care: [
      "Machine wash cold, gentle cycle",
      "Line dry",
      "Steam rather than iron for best results",
    ],
    careFa: [
      "با آب سرد و برنامه لطیف بشویید",
      "روی خط خشک کنید",
      "برای نتیجه بهتر به‌جای اتو از بخار استفاده کنید",
    ],
  },
  {
    id: "chunky-knit-sweater",
    name: "Chunky Knit Sweater",
    nameFa: "پلیور بافت درشت",
    price: 1_150_000,
    category: "Knitwear",
    gender: "Women",
    colors: ["clay", "oat", "sage"],
    sizes: SIZES,
    imageKey: "p-sweater",
    gallery: ["p-sweater"],
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 167,
    newest: false,
    blurb: "A weighted blanket you can wear outside. Chunky 7-gauge organic knit in warm terracotta, with dropped shoulders and a relaxed body that layers over anything.",
    blurbFa: "پتویی وزن‌دار که می‌شود بیرون از خانه هم پوشید. بافت درشت ۷ گیج ارگانیک در آجری گرم، با شانه افتاده و بدنی آزاد که روی همه‌چیز می‌نشیند.",
    details: [
      "Chunky 7-gauge organic cotton knit",
      "Dropped shoulders, ribbed hem & cuffs",
      "Pre-washed so it won't shrink",
      "Knit at a family-run mill in Portugal",
    ],
    detailsFa: [
      "بافت درشت ۷ گیج پنبه ارگانیک",
      "شانه افتاده، لبه و مچ بافت‌ریز",
      "پیش‌شسته شده تا آب نمی‌رود",
      "بافت در کارگاه خانوادگی پرتغال",
    ],
    care: [
      "Hand wash cool or wool cycle",
      "Dry flat, away from direct sun",
      "De-pill gently with a cashmere comb",
    ],
    careFa: [
      "با دست با آب خنک یا برنامه پشم بشویید",
      "تخت خشک کنید، دور از آفتاب مستقیم",
      "کرک‌ها را با شانه پشم به‌آرامی بگیرید",
    ],
  },
  {
    id: "market-tote",
    name: "Market Tote",
    nameFa: "کیف دستی بازار",
    price: 420_000,
    category: "Accessories",
    gender: "Unisex",
    colors: ["ecru"],
    sizes: [ONE_SIZE],
    imageKey: "p-tote",
    gallery: ["p-tote"],
    badge: "Bestseller",
    rating: 4.9,
    reviewCount: 341,
    newest: false,
    blurb: "Carries groceries, library books and a change of clothes for the weekend. 16 oz organic canvas with a reinforced base — this one outlives trends.",
    blurbFa: "سبد خرید، کتاب‌های کتابخانه و لباس تعویض آخر هفته را یکجا حمل می‌کند. کانواس ۱۶ اونس ارگانیک با کف تقویت‌شده — این یکی از ترندها قدیمی‌تر می‌شود.",
    details: [
      "16 oz organic cotton canvas",
      "Reinforced base & cross-stitched handles",
      "Interior zip pocket for keys & phone",
      "Machine washable — air dry",
    ],
    detailsFa: [
      "کانواس ۱۶ اونس پنبه ارگانیک",
      "کف تقویت‌شده و دسته‌های دوخت ضربدری",
      "جیب زیپ‌دار داخلی برای کلید و گوشی",
      "قابل شست‌وشو در ماشین — خشک کردن در هوا",
    ],
    care: [
      "Machine wash cold, gentle",
      "Air dry flat",
      "Spot-clean stains with gentle soap",
    ],
    careFa: [
      "با آب سرد و برنامه لطیف بشویید",
      "تخت و در هوا خشک کنید",
      "لکه‌ها را با صابون ملایم موضعی پاک کنید",
    ],
  },
  {
    id: "ribbed-beanie",
    name: "Ribbed Beanie",
    nameFa: "بینی بافت",
    price: 290_000,
    category: "Accessories",
    gender: "Unisex",
    colors: ["clay", "sage"],
    sizes: [ONE_SIZE],
    imageKey: "p-beanie",
    gallery: ["p-beanie"],
    badge: "New",
    rating: 4.7,
    reviewCount: 76,
    newest: true,
    blurb: "Soft ribbed organic cotton that never itches. Folded cuff for a snug fit, tag-free so nothing scratches your forehead.",
    blurbFa: "بافت راه‌راه نرم از پنبه ارگانیک که هرگز نمی‌خارد. لبه برگشته برای نشستن محکم، بدون برچسب تا هیچ‌چیز پیشانی‌تان را نخراشد.",
    details: [
      "Ribbed 100% organic cotton knit",
      "Folded cuff, one size fits most",
      "Tag-free for zero itch",
      "Knit in the same Portugal mill as our sweaters",
    ],
    detailsFa: [
      "بافت راه‌راه ۱۰۰٪ پنبه ارگانیک",
      "لبه برگشته، فری سایز برای اکثر سرها",
      "بدون برچسب، بدون خارش",
      "بافت در همان کارگاه پرتغالی پلیورها",
    ],
    care: [
      "Hand wash cool",
      "Dry flat, reshape while damp",
      "Keep away from velcro — it snags",
    ],
    careFa: [
      "با دست با آب خنک بشویید",
      "تخت خشک کنید و در حالت نمدار فرم دهید",
      "از ولکرو دور نگه دارید — کرک می‌اندازد",
    ],
  },
];

export const REVIEWS = [
  { name: "Maya R.", stars: 5, date: "Oct 2026", dateFa: "اکتبر ۲۰۲۶", title: "Softest tee I own", titleFa: "نرم‌ترین تی‌شرتی که دارم", text: "Bought one, came back within a month for three more. It hasn't pilled or lost its shape after a dozen washes — genuinely the softest cotton I've felt at this price.", textFa: "یکبار خریدم، ظرف یک ماه سه‌تای دیگر هم گرفتم. بعد از دوجین بار شست‌وشو نه کرک داده نه فرمش عوض شده — واقعاً نرم‌ترین پنبه‌ای که در این قیمت حس کرده‌ام." },
  { name: "Daniel K.", stars: 5, date: "Nov 2026", dateFa: "نوامبر ۲۰۲۶", title: "Worth every cent", titleFa: "ارزش هر خرجش را دارد", text: "You can feel the quality difference versus fast fashion immediately. The fit is relaxed but intentional, and the stitching is immaculate.", textFa: "تفاوت کیفیت با مد سریع را همان اول حس می‌کنید. فرم آزاد اما حساب‌شده است و دوخت بی‌نقص." },
  { name: "Priya S.", stars: 4, date: "Sep 2026", dateFa: "سپتامبر ۲۰۲۶", title: "Great — sizing runs roomy", titleFa: "عالی — سایزش کمی گشاد است", text: "Lovely fabric and a beautiful earthy colour. I sized down one and it's perfect. Check the size chart before ordering and you'll be delighted.", textFa: "پارچه‌ی دلنشین با رنگ خاکی خیلی قشنگ. من یک سایز کوچک‌تر گرفتم و کاملاً میدی است. قبل از سفارش جدول سایز را ببینید تا راضی باشید." },
  { name: "Jonas M.", stars: 5, date: "Nov 2026", dateFa: "نوامبر ۲۰۲۶", title: "My new uniform", titleFa: "لباس فرم جدیدم", text: "I wear this probably four days a week. The colour has barely faded and it still looks crisp. This is what buying less but better feels like.", textFa: "هفته‌ای حدود چهار روز تنم است. رنگش به‌سختی محو شده و هنوز تمیز و مرتب است. این است آن حسِ «کمتر ولی بهتر» خریدن." },
  { name: "Elif A.", stars: 5, date: "Aug 2026", dateFa: "آگوست ۲۰۲۶", title: "Finally, an honest brand", titleFa: "بالاخره یک برند صادق", text: "Plastic-free packaging, real factory transparency, and the quality backs it up. Nothing about this feels like greenwashing.", textFa: "بسته‌بندی بدون پلاستیک، شفافیت واقعی کارخانه، و کیفیتی که حرفش را تایید می‌کند. هیچ‌جایش سبزشویی حس نمی‌شود." },
  { name: "Charlotte W.", stars: 4, date: "Oct 2026", dateFa: "اکتبر ۲۰۲۶", title: "Beautiful, slightly long", titleFa: "خوشگل، ولی کمی بلند", text: "Gorgeous terracotta shade that goes with everything. I'm 5'2\" so I hemmed it — took ten minutes and now it's perfect.", textFa: "رنگ آجری فوق‌العاده‌ای دارد که با همه‌چیز ست می‌شود. قد من ۱۶۰ سانتی‌متر است، کمی کوتاهش کردم — ده دقیقه کار بود و حالا بی‌نقص است." },
  { name: "Tom H.", stars: 5, date: "Nov 2026", dateFa: "نوامبر ۲۰۲۶", title: "Piece of the year", titleFa: "خرید سال", text: "Thick without ever getting sweaty, and the sage colour works with my whole wardrobe. Already ordered a second one as a gift.", textFa: "ضخیم است ولی هیچ‌وقت گرمت نمی‌کند، و رنگ سبز سیج با کل کمد من جور است. دومی را هم برای هدیه سفارش دادم." },
  { name: "Amina D.", stars: 5, date: "Jul 2026", dateFa: "جولای ۲۰۲۶", title: "Delivery & quality ⭐", titleFa: "ارسال و کیفیت ⭐", text: "Arrived in under a week, carbon-neutral, in a paper mailer I've since reused. The knit is unreal for the price — substantial, soft, no itch.", textFa: "کمتر از یک هفته رسید، کربن‌خنثی، در پاکت کاغذی که دوباره استفاده کردم. برای این قیمت بافت باورنکردنی است — پرحجم، نرم، بدون خارش." },
];

export function productById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

/** Pick the FA variant when the locale is fa and a translation exists. */
export function pick(locale, base, fa) {
  return locale === "fa" && fa != null && fa !== "" ? fa : base;
}

export function pickList(locale, list, faList) {
  return locale === "fa" && Array.isArray(faList) && faList.length === list.length ? faList : list;
}

/** 4 related products: same category first, then same audience. */
export function relatedTo(product) {
  return PRODUCTS
    .filter((x) => x.id !== product.id)
    .map((x) => ({ x, score: (x.category === product.category ? 2 : 0) + (x.gender === product.gender ? 1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((entry) => entry.x);
}
