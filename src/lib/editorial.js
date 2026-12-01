/**
 * tazeh market — editorial content.
 *
 * Ported from the source app's `src/lib/editorial.ts`. Bilingual EN/FA storefront
 * copy for the weekly-plan section, recipe ideas, freshness care guides, the
 * three-step promise, the delivery banner and the FAQ.
 */

export const benefits = [
  {
    icon: "snowflake",
    titleEn: "Always chilled",
    titleFa: "همیشه خنک و تازه",
    textEn:
      "From the counter to your kitchen, every order rides in insulated cooler boxes with gel packs — kept at 0–4°C for peak freshness.",
    textFa:
      "از مغازه تا آشپزخانه، هر سفارش در صندوق‌های عایق‌حرارتی و کیسه‌های سفتی حمل می‌شود و در بازه ۰ تا ۴ درجه سانتی‌گراد نگهداری می‌شود.",
  },
  {
    icon: "clock",
    titleEn: "Same-day delivery",
    titleFa: "تحویل امروز",
    textEn:
      "Order by midday and receive your fish, chicken and meat later the same day — across Dubai, on your chosen slot.",
    textFa:
      "تا قبل از ظهر سفارش دهید و ماهی، مرغ و گوشتتان را در بازه تحویل انتخابی خود، همان روز دریافت کنید.",
  },
  {
    icon: "leaf",
    titleEn: "Traceable quality",
    titleFa: "کیفیت قابل پیگیری",
    textEn:
      "Every batch is sourced from certified farms and fisheries, with clear origin labels and inspection records.",
    textFa:
      "هر دسته از منابع معتبر و مزارع مجاز تأمین می‌شود و نشانه اصلی‌سازی، برگه‌های بازرسی و قطعات قابل پیگیری دارد.",
  },
  {
    icon: "shield",
    titleEn: "100% freshness promise",
    titleFa: "تضمین ۱۰۰٪ تازه‌بود",
    textEn:
      "If anything arrives below standard, we replace it the same day. Your kitchen always gets the best.",
    textFa:
      "اگر هر محصولی با استاندارد لازم به دستتان نرسد، همان روز جایگزینش می‌کنیم. همیشه بهترین را دریافت می‌کنید.",
  },
];

export const freshPlans = [
  {
    id: "balance",
    nameEn: "The Balanced Week",
    nameFa: "هفته متعادل",
    subtitleEn: "Lean protein, plenty of vegetables, no fuss",
    subtitleFa: "پروتئین لاغر، سبزیجات فراوان، بدون دردسر",
    imageKey: "salmon",
    price: 180,
    priceFa: "۱۸۰",
    itemsEn: [
      "Salmon & vegetables pan-fry",
      "Chicken & herb stew",
      "Lean beef stir-fry",
      "Prawn & pasta dinner",
    ],
    itemsFa: [
      "سالمون و سبزیجات در wok",
      "خورش مرغ و سیر",
      "سرخ‌کردن گوشت لاغر با سبزیجات",
      "شام میگو و پاستا",
    ],
    color: "#0f766e",
    colorEn: "Teal",
  },
  {
    id: "high-protein",
    nameEn: "High-Protein Week",
    nameFa: "هفته پروتئین‌زیاد",
    subtitleEn: "Maximum protein, fast and easy",
    subtitleFa: "پروتئین بیشینه، سریع و ساده",
    imageKey: "chicken",
    price: 240,
    priceFa: "۲۴۰",
    itemsEn: [
      "Grilled chicken & rice",
      "Beef & lentil bowl",
      "Salmon & quinoa plate",
      "Prawn & bean high-protein plate",
    ],
    itemsFa: [
      "مرغ گریل و پلو",
      "چانه گوشت و لبلبو",
      "لقب سالمون و کینوآ",
      "مرکب میگو و لوبیا پروتئین‌زیاد",
    ],
    color: "#b45309",
    colorEn: "Amber",
  },
  {
    id: "family",
    nameEn: "Family Favorites",
    nameFa: "محبوبان خانواده",
    subtitleEn: "Hearty comfort food, shareable and easy",
    subtitleFa: "غذاهای سیرکننده، اشتراکی و ساده",
    imageKey: "steak",
    price: 320,
    priceFa: "۳۲۰",
    itemsEn: [
      "Steak & root vegetable dinner",
      "Chicken & rice family meal",
      "Salmon & potato bake",
      "Prawn biryani for the table",
    ],
    itemsFa: [
      "شام استیک و سبزیجات",
      "غذای خانگی مرغ و پلو",
      "یخ‌زدن سالمون و سیب‌زمینی",
      "پیاز و میگو بریانسی برای خانواده",
    ],
    color: "#b91c1c",
    colorEn: "Rust",
  },
];

export const careGuides = [
  {
    icon: "snowflake",
    titleEn: "The 0–4°C rule",
    titleFa: "قانون ۰ تا ۴ درجه",
    textEn:
      "Keep raw fish, chicken and meat at 0–4°C at all times. Below 4°C you stop bacteria, keep texture, and protect flavor.",
    textFa:
      "ماهی، مرغ و گوشتخام را همیشه در بازه ۰ تا ۴ درجه سانتی‌گراد نگه دارید. در این بازه، باکتری‌ها متوقف می‌شوند و بافت و طعم محفوظ می‌ماند.",
  },
  {
    icon: "clock",
    titleEn: "Two-day window",
    titleFa: "دو روز فرصت",
    textEn:
      "Fresh cuts stay at their best for up to two days when stored correctly in the coldest part of the fridge.",
    textFa:
      "برش‌های تازه تا دو روز در بهترین حالت می‌مانند، اگر در سردترین بخش یخچال و به‌صورت صحیح نگهداری شوند.",
  },
  {
    icon: "leaf",
    titleEn: "Clean, seal, label",
    titleFa: "پاک‌سازی،بستن،برچسب",
    textEn:
      "Wrap each item, label it with the date, and store raw proteins on a separate shelf to avoid any cross-contamination.",
    textFa:
      "هر محصول را بپیچید، با تاریخ برچسب بزنید و پروتئین‌های خام را در طبقه جداگانه‌ای نگه دارید تا از انتقال میکروب جلوگیری کنید.",
  },
];

export const recipes = [
  {
    id: "lemon-dill-salmon",
    nameEn: "Lemon & Dill Salmon",
    nameFa: "سالمون لیمو و درسته",
    descriptionEn:
      "Pan-seared salmon with a bright lemon-dill butter. Simple, impressive, and ready in under 20 minutes.",
    descriptionFa:
      "سالمون سرخ‌شده در ماهی‌تابه با butter لیمو و درسته. ساده، شیک و آماده در کمتر از ۲۰ دقیقه.",
    timeEn: "20 minutes",
    timeFa: "۲۰ دقیقه",
    servesEn: "2 people",
    servesFa: "۲ نفر",
    difficultyEn: "Easy",
    difficultyFa: "آسان",
    imageKey: "salmonRecipe",
    ingredientsEn: [
      "2 salmon fillets (about 500 g)",
      "1 lemon, sliced",
      "2 tbsp dill, chopped",
      "30 g butter",
      "1 tbsp olive oil",
      "Sea salt & black pepper",
    ],
    ingredientsFa: [
      "۲ فیله سالمون (حدود ۵۰۰ گرم)",
      "۱ عدد لیمو، حلقه‌شده",
      "۲ قاشق غذاخوری درسته برش‌شده",
      "۳۰ گرم butter",
      "۱ قاشق غذاخوری روغن زیتون",
      "نمک و فلفل سیاه",
    ],
    stepsEn: [
      "Pat the salmon fillets dry and season generously with salt and pepper.",
      "Heat the oil and butter in a pan over medium-high heat until the butter sizzles.",
      "Place the fillets skin-side down and sear for about 4 minutes until crispy.",
      "Flip, add the lemon slices and dill, and cook another 3–4 minutes to your liking.",
      "Rest for a minute, then serve with the pan butter spooned over.",
    ],
    stepsFa: [
      "فیله‌ها را خشک کنید و با نمک و فلفل بپوشید.",
      "روغن و butter را در ماهی‌تابه تا صدای خش‌خش بریزید.",
      "فیله را با پوست رو به پایین بگذارید و حدود ۴ دقیقه سرخ کنید.",
      "برگردانید، لیمو و درسته بیفزایید و ۳ تا ۴ دقیقه دیگر بپزید.",
      "بعد از یک دقیقه استراحت، با butter ماهي‌تابه روی آن را بکشید و سرو کنید.",
    ],
    allergens: ["fish", "gluten-free"],
  },
  {
    id: "saffron-chicken-bowls",
    nameEn: "Saffron Chicken Bowls",
    nameFa: "کاسه‌های مرغ زعفران",
    descriptionEn:
      "Saffron-fragrant chicken over fluffy rice with a bright herb salad. A comforting one-bowl dinner for the family.",
    descriptionFa:
      "مرغ با بوی زعفران روی برنج پف‌داری و یک سالاد معطر. یک شام راحت در یک کاسه برای خانواده.",
    timeEn: "40 minutes",
    timeFa: "۴۰ دقیقه",
    servesEn: "4 people",
    servesFa: "۴ نفر",
    difficultyEn: "Easy",
    difficultyFa: "آسان",
    imageKey: "chickenRecipe",
    ingredientsEn: [
      "4 chicken breast fillets",
      "2 cups basmati rice",
      "1 tsp saffron, soaked in warm water",
      "1 onion, finely sliced",
      "2 tbsp olive oil",
      "Salt & black pepper",
    ],
    ingredientsFa: [
      "۴ فیله سینه مرغ",
      "۲ پیمانه برنج عنبر",
      "۱ قاشق چای‌خوری زعفران حل‌شده در آب گرم",
      "۱ عدد پیاز، برش‌ریز",
      "۲ قاشق غذاخوری روغن زیتون",
      "نمک و فلفل سیاه",
    ],
    stepsEn: [
      "Soak the saffron in a little warm water and set aside to bloom.",
      "Brown the chicken fillets in a pan, then set aside.",
      "Cook the sliced onion in the same pan until soft and golden.",
      "Stir in the rice, saffron water and 2 cups of water; cover and cook until the rice is tender.",
      "Slice the chicken, serve over the saffron rice, and finish with fresh herbs.",
    ],
    stepsFa: [
      "زعفران را در کمی آب گرم بکشید و در کنار قرار دهید.",
      "فیله مرغ را در ماهی‌تابه ببرید، برشته کنید و در کنار بگذارید.",
      "پیاز را در همان ماهی‌تابه تا نرم و طلایی بپزید.",
      "برنج، آب زعفران و ۲ پیمانه آب بیفزایید؛ بپوشید و بپزید تا برنج بpresa شود.",
      "مرغ را ببرید، روی برنج زعفران بگذارید و با سبزیجات معطر سرو کنید.",
    ],
    allergens: ["gluten"],
  },
  {
    id: "rosemary-steak",
    nameEn: "Rosemary & Garlic Steak",
    nameFa: "استیک سیر و رزماری",
    descriptionEn:
      "A beautifully crusted ribeye finished with rosemary and garlic butter. Maximum flavor, minimal effort.",
    descriptionFa:
      "رب‌آی با پوسته ترد، جمع‌آوری با butter سیر و رزماری. طعمِ بیشینه، تلاشِ کمینه.",
    timeEn: "15 minutes",
    timeFa: "۱۵ دقیقه",
    servesEn: "2 people",
    servesFa: "۲ نفر",
    difficultyEn: "Medium",
    difficultyFa: "متوسط",
    imageKey: "steakRecipe",
    ingredientsEn: [
      "2 ribeye steaks (about 400 g each)",
      "3 garlic cloves, minced",
      "2 tbsp rosemary, finely chopped",
      "40 g butter",
      "1 tbsp olive oil",
      "Sea salt & cracked pepper",
    ],
    ingredientsFa: [
      "۲ قطعه ریب‌آی (حدود ۴۰۰ گرم هر کدام)",
      "۳ حبه سیر، آسیاب‌شده",
      "۲ قاشق غذاخوری رزماری برش‌ریز",
      "۴۰ گرم butter",
      "۱ قاشق غذاخوری روغن زیتون",
      "نمک و فلفل آسیاب‌شده",
    ],
    stepsEn: [
      "Bring the steaks to room temperature and season generously.",
      "Heat the oil in a heavy pan over high heat until very hot.",
      "Sear the steaks for about 3 minutes per side for a crusty exterior.",
      "Lower the heat, add butter, garlic and rosemary, and baste the steaks for 2 minutes.",
      "Rest for 3 minutes, then serve.",
    ],
    stepsFa: [
      "استیک‌ها را در دمای محیط قرار دهید و با نمک و فلفل بپوشید.",
      "روغن را در ماهی‌تابه سنگین روی حرارت بالا تا بسیار گرم کنید.",
      "استیک را حدود ۳ دقیقه از هر سمت سرخ کنید تا پوسته ترد شود.",
      "حرارت را کاهش دهید، butter، سیر و رزماری بیفزایید و  ۲ دقیقه روی استیک بکشید.",
      "برای ۳ دقیقه استراحت دهید، سپس سرو کنید.",
    ],
    allergens: ["meat", "gluten-free"],
  },
];

export const faqs = [
  {
    id: "delivery",
    questionEn: "How fast is delivery?",
    questionFa: "تحویل چقدر طول می‌کشد؟",
    answerEn:
      "Order by 12:00 noon and we deliver same-day across Dubai in your chosen two-hour slot, from 9:00 to 21:00.",
    answerFa:
      "تا قبل از ساعت ۱۲ ظهر سفارش دهید و در بازه دو ساعته انتخابی خود، از ۹ تا ۲۱، همان روز در سراسر دبی تحویل می‌دهیم.",
  },
  {
    id: "freshness",
    questionEn: "How do you keep products fresh?",
    questionFa: "محصولات را چگونه تازه نگه می‌دارید؟",
    answerEn:
      "Every order travels in insulated cooler boxes with gel packs, kept at 0–4°C from the counter to your doorstep.",
    answerFa:
      "هر سفارش در صندوق‌های عایق‌حرارتی و کیسه‌های سفتی و در بازه ۰ تا ۴ درجه سانتی‌گراد، از مغازه تا در خانه دست‌چین می‌شود.",
  },
  {
    id: "payment",
    questionEn: "What payment methods do you accept?",
    questionFa: "چه روش‌پرداختی می‌پذیرید؟",
    answerEn:
      "You can pay on delivery — cash or card. Pre-payment will be available soon through the secure platform checkout.",
    answerFa:
      "می‌توانید با交接 در محل، نقد یا کارت بپردازید. پرداخت پیش‌نقدی از طریق درگاه امن پلتفرم در آینده ارائه می‌شود.",
  },
  {
    id: "areas",
    questionEn: "Which areas do you deliver to?",
    questionFa: "در چه مناطقی تحویل می‌دهید؟",
    answerEn:
      "We deliver across Dubai's main neighborhoods — Marina, Downtown, Jumeirah, Business Bay, JVC, Al Barsha, Dubai Hills and Palm Jumeirah. Delivery fee is AED 15, free over AED 200.",
    answerFa:
      "در محله‌های اصلی دبی تحویل می‌دهیم: مارینا، داون‌تاون، جمیرا، بیزنஸ‌بی، جvc، البرشا، دبی‌هیلز و پالم‌جمیرا. هزینه تحویل ۱۵ درهم است و برای خریدهای بیش از ۲۰۰ درهم رایگان است.",
  },
];

export const promiseSteps = [
  {
    titleEn: "Choose your products",
    titleFa: "محصولات را انتخاب کنید",
    textEn:
      "Pick your fish, chicken and meat from a carefully curated, always-fresh selection.",
    textFa:
      "ماهی، مرغ و گوشت خود را از انتخاب‌های دقت‌شده و همیشه‌تازه خود نمایید.",
  },
  {
    titleEn: "We chill and deliver",
    titleFa: "خنک می‌کنیم و تحویل می‌دهیم",
    textEn:
      "We pack everything chilled at 0–4°C and hand it to you in your chosen slot, same day.",
    textFa:
      "همه را در بازه ۰ تا ۴ درجه سانتی‌گراد می‌پیچیم و در بازه انتخابی شما، همان روز تحویل می‌دهیم.",
  },
  {
    titleEn: "Cook with confidence",
    titleFa: "با اطمینان بپزید",
    textEn:
      "Every product is fresh and traceable — so you can cook with confidence, every single time.",
    textFa:
      "هر محصول تازه و قابل پیگیری است؛ بنابراین هر بار با اطمینان آماده و پخته کنید.",
  },
];
