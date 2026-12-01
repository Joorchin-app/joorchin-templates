import type { ImageKey } from "./images";

export type LocalizedCopy = { en: string; fa: string };
export type Recipe = {
  id: string;
  title: LocalizedCopy;
  description: LocalizedCopy;
  imageKey: ImageKey;
  productId: string;
  minutes: number;
  servings: number;
  ingredients: LocalizedCopy[];
  steps: LocalizedCopy[];
  allergen: LocalizedCopy;
};

export const freshPlans = [
  {
    id: "weeknight",
    label: { en: "Weeknight", fa: "روزهای هفته" },
    title: { en: "The easy-evening trio", fa: "سه انتخاب برای شب‌های آسان" },
    description: { en: "Salmon, chicken, and prawns. Three delicious starting points for the way you like to cook.", fa: "سالمون، مرغ و میگو؛ سه شروع خوشمزه برای غذاهایی که دوست دارید بپزید." },
    productIds: ["atlantic-salmon", "chicken-breast", "king-prawns"],
  },
  {
    id: "family",
    label: { en: "Family", fa: "خانوادگی" },
    title: { en: "More good food to share", fa: "خوشمزگی بیشتر برای دورهمی" },
    description: { en: "Generous family packs of salmon, chicken, and prawns. Plan a few lovely meals, your way.", fa: "بسته‌های خانوادگی سالمون، مرغ و میگو؛ برای چند وعده خوشمزه به سبک خودتان." },
    productIds: ["salmon-family", "chicken-family", "prawns-family"],
  },
  {
    id: "weekend",
    label: { en: "Weekend", fa: "آخر هفته" },
    title: { en: "Made for a good gathering", fa: "برای یک دورهمی خوشمزه" },
    description: { en: "A ribeye sharing box, fresh chicken, and king prawns. Set the table and make an occasion of it.", fa: "بسته ریب‌آی، مرغ تازه و میگوی شاهی؛ سفره را بچینید و یک دورهمی به‌یادماندنی بسازید." },
    productIds: ["ribeye-weekend", "chicken-family", "king-prawns"],
  },
] as const;

export const recipes: Recipe[] = [
  {
    id: "lemon-dill-salmon",
    title: { en: "Lemon & dill salmon", fa: "سالمون با لیمو و شوید" },
    description: { en: "Bright lemon, a little dill, and beautifully tender salmon. Simple never tasted so good.", fa: "عطر لیمو، کمی شوید و سالمون لطیف؛ یک غذای ساده و واقعاً خوشمزه." },
    imageKey: "salmonRecipe",
    productId: "atlantic-salmon",
    minutes: 25,
    servings: 2,
    ingredients: [
      { en: "500 g Atlantic salmon fillet, cut into 2 portions", fa: "۵۰۰ گرم فیله سالمون، در دو برش" },
      { en: "1 lemon, half sliced and half for serving", fa: "۱ لیمو؛ نصف برش‌خورده و نصف برای سرو" },
      { en: "1 tbsp olive oil", fa: "۱ قاشق غذاخوری روغن زیتون" },
      { en: "2 tbsp fresh dill, roughly chopped", fa: "۲ قاشق غذاخوری شوید تازه خردشده" },
      { en: "200 g asparagus or your favorite vegetables", fa: "۲۰۰ گرم مارچوبه یا سبزیجات دلخواه" },
      { en: "Salt and black pepper, to taste", fa: "نمک و فلفل سیاه به مقدار دلخواه" },
    ],
    steps: [
      { en: "Heat the oven to 200°C. Line a baking tray and place the salmon skin-side down. Keep raw fish separate from ready-to-eat ingredients.", fa: "فر را روی ۲۰۰ درجه گرم کنید. سینی را کاغذ بیندازید و سالمون را از سمت پوست روی آن بگذارید. ماهی خام را از مواد آماده‌مصرف جدا نگه دارید." },
      { en: "Brush the salmon and vegetables with olive oil, season, and top the salmon with lemon slices. Arrange the vegetables alongside.", fa: "سالمون و سبزیجات را با روغن زیتون و ادویه مزه‌دار کنید. برش‌های لیمو را روی ماهی و سبزیجات را کنار آن بچینید." },
      { en: "Bake for about 12–15 minutes, depending on thickness. Use a food thermometer to check that the thickest part of the fish reaches 63°C; cooking time alone is not a safety check.", fa: "بسته به ضخامت، حدود ۱۲ تا ۱۵ دقیقه بپزید. با دماسنج غذایی بررسی کنید که ضخیم‌ترین قسمت ماهی به ۶۳ درجه رسیده باشد؛ زمان پخت به‌تنهایی معیار ایمنی نیست." },
      { en: "Scatter over the dill, add a squeeze of the remaining lemon, and serve straight away with the vegetables.", fa: "شوید را روی ماهی بریزید، کمی آب‌لیموی تازه اضافه کنید و همراه سبزیجات سرو کنید." },
    ],
    allergen: { en: "Contains fish. Check all other ingredient labels for your dietary needs.", fa: "حاوی ماهی است. برچسب سایر مواد را متناسب با نیاز غذایی خود بررسی کنید." },
  },
  {
    id: "saffron-chicken-bowls",
    title: { en: "Saffron chicken bowls", fa: "کاسه مرغ زعفرانی" },
    description: { en: "Golden chicken, fluffy basmati, and a fresh little salad. A comforting taste of home.", fa: "مرغ طلایی، برنج باسماتی و سالاد تازه؛ طعم دلنشین یک غذای خانگی." },
    imageKey: "chickenRecipe",
    productId: "chicken-breast",
    minutes: 40,
    servings: 2,
    ingredients: [
      { en: "500 g boneless chicken breast", fa: "۵۰۰ گرم سینه مرغ بدون استخوان" },
      { en: "150 g dry basmati rice", fa: "۱۵۰ گرم برنج باسماتی خشک" },
      { en: "2 tbsp plain yogurt", fa: "۲ قاشق غذاخوری ماست ساده" },
      { en: "A pinch of saffron, bloomed in 2 tbsp warm water", fa: "کمی زعفران، دم‌کرده در ۲ قاشق آب گرم" },
      { en: "1 tbsp olive oil, salt, pepper, and a pinch of cumin", fa: "۱ قاشق روغن زیتون، نمک، فلفل و کمی زیره" },
      { en: "1 small cucumber, 1 tomato, parsley, and lemon to serve", fa: "۱ خیار کوچک، ۱ گوجه، جعفری و لیمو برای سرو" },
    ],
    steps: [
      { en: "Rinse and cook the rice according to its packet instructions. Meanwhile, mix the yogurt, saffron water, olive oil, cumin, salt, and pepper.", fa: "برنج را بشویید و طبق دستور روی بسته بپزید. ماست، زعفران، روغن زیتون، زیره، نمک و فلفل را مخلوط کنید." },
      { en: "Coat the chicken with the mixture and keep it refrigerated while you chop the cucumber, tomato, and parsley using a separate clean board. Do not wash raw chicken.", fa: "مرغ را با مخلوط مزه‌دار کنید و در یخچال بگذارید. خیار، گوجه و جعفری را روی تخته‌ای تمیز و جدا خرد کنید. مرغ خام را نشویید." },
      { en: "Warm a non-stick pan over medium heat. Cook the chicken, turning regularly, for around 16–20 minutes depending on thickness. Check the thickest part reaches 74°C with a food thermometer.", fa: "تابه نچسب را روی حرارت متوسط گرم کنید. مرغ را با پشت‌ورو کردن منظم، بسته به ضخامت حدود ۱۶ تا ۲۰ دقیقه بپزید. با دماسنج بررسی کنید که مرکز ضخیم‌ترین قسمت به ۷۴ درجه رسیده باشد." },
      { en: "Rest briefly, then slice on a clean board. Divide the rice between bowls, add the chicken and salad, and finish with lemon. Serve immediately.", fa: "کمی استراحت دهید و روی تخته‌ای تمیز برش بزنید. برنج، مرغ و سالاد را در کاسه‌ها بکشید، لیمو اضافه کنید و بلافاصله سرو کنید." },
    ],
    allergen: { en: "Contains milk (yogurt). Check all other ingredient labels for your dietary needs.", fa: "حاوی شیر (ماست) است. برچسب سایر مواد را متناسب با نیاز غذایی خود بررسی کنید." },
  },
  {
    id: "rosemary-steak-potatoes",
    title: { en: "Rosemary steak & potatoes", fa: "استیک رزماری و سیب‌زمینی" },
    description: { en: "A golden sear, fragrant rosemary, and crisp little potatoes. Your weekend table, sorted.", fa: "استیک طلایی با عطر رزماری و سیب‌زمینی برشته؛ یک میز آخر هفته عالی." },
    imageKey: "steakRecipe",
    productId: "ribeye-steak",
    minutes: 40,
    servings: 2,
    ingredients: [
      { en: "400 g ribeye steak", fa: "۴۰۰ گرم استیک ریب‌آی" },
      { en: "400 g potatoes, cut into small cubes", fa: "۴۰۰ گرم سیب‌زمینی، خردشده به مکعب‌های کوچک" },
      { en: "1 tbsp olive oil, plus a little for the pan", fa: "۱ قاشق روغن زیتون و کمی روغن برای تابه" },
      { en: "15 g butter", fa: "۱۵ گرم کره" },
      { en: "1 rosemary sprig and 2 garlic cloves", fa: "۱ شاخه رزماری و ۲ حبه سیر" },
      { en: "Salt and freshly ground black pepper", fa: "نمک و فلفل سیاه تازه" },
    ],
    steps: [
      { en: "Heat the oven to 220°C. Toss the potato cubes with olive oil, salt, and pepper. Spread on a tray and roast for 25–30 minutes, turning once, until golden and tender.", fa: "فر را روی ۲۲۰ درجه گرم کنید. سیب‌زمینی را با روغن زیتون، نمک و فلفل مخلوط کنید و در سینی پخش کنید. حدود ۲۵ تا ۳۰ دقیقه بپزید و یک‌بار پشت‌ورو کنید تا طلایی و نرم شود." },
      { en: "Pat the steak dry with kitchen paper and season. Heat a little oil in a heavy pan over medium-high heat. Keep a clean plate and clean utensils ready for the cooked meat.", fa: "استیک را با دستمال آشپزخانه خشک و مزه‌دار کنید. کمی روغن در تابه‌ای سنگین روی حرارت متوسط رو به بالا گرم کنید. برای گوشت پخته، بشقاب و ابزار تمیز آماده داشته باشید." },
      { en: "Sear the steak on both sides, turning as needed. Add the butter, rosemary, and garlic near the end and spoon over the juices. Use a thermometer: the center of a whole beef steak should reach at least 63°C.", fa: "دو طرف استیک را سرخ کنید و به‌اندازه نیاز پشت‌ورو کنید. در پایان کره، رزماری و سیر را اضافه کنید و آب تابه را روی استیک بریزید. با دماسنج بررسی کنید؛ مرکز استیک یک‌تکه گوساله باید حداقل به ۶۳ درجه برسد." },
      { en: "Transfer to the clean plate and rest for at least 3 minutes before slicing. Serve with the roasted potatoes and pan juices.", fa: "استیک را به بشقاب تمیز منتقل کنید و پیش از برش حداقل ۳ دقیقه استراحت دهید. همراه سیب‌زمینی برشته و آب تابه سرو کنید." },
    ],
    allergen: { en: "Contains milk (butter). Check all other ingredient labels for your dietary needs.", fa: "حاوی شیر (کره) است. برچسب سایر مواد را متناسب با نیاز غذایی خود بررسی کنید." },
  },
];

export const careGuides = [
  {
    id: "arrival",
    label: { en: "On arrival", fa: "هنگام دریافت" },
    title: { en: "A quick check. Then straight to the fridge.", fa: "یک بررسی کوتاه، بعد مستقیم به یخچال." },
    tips: [
      { en: "Check the seal, the chilled condition, and the use-by label when your order arrives.", fa: "هنگام دریافت، سلامت پلمب، سرد بودن محصول و تاریخ مصرف را بررسی کنید." },
      { en: "Refrigerate promptly. Don't leave fresh fish, chicken, or meat waiting on the counter.", fa: "محصولات را سریع در یخچال بگذارید. ماهی، مرغ و گوشت تازه را روی کابینت رها نکنید." },
      { en: "Something doesn't look right? Keep the product chilled and contact us on the delivery day with your order reference.", fa: "مشکلی می‌بینید؟ محصول را سرد نگه دارید و همان روز تحویل با کد سفارش با ما تماس بگیرید." },
    ],
  },
  {
    id: "fridge",
    label: { en: "In the fridge", fa: "در یخچال" },
    title: { en: "Keep it cool. Keep the goodness in.", fa: "خنک نگه دارید؛ تازگی را حفظ کنید." },
    tips: [
      { en: "Keep your fridge at 0–4°C and use a fridge thermometer rather than guessing.", fa: "دمای یخچال را بین ۰ تا ۴ درجه نگه دارید و به‌جای حدس زدن، از دماسنج یخچال استفاده کنید." },
      { en: "Store raw products in sealed containers on the bottom shelf, away from ready-to-eat food.", fa: "مواد خام را در ظرف دربسته در طبقه پایین، دور از غذاهای آماده‌مصرف نگهداری کنید." },
      { en: "Follow the pack's use-by date and storage instructions. If freezing is suitable, freeze before that date and label the pack.", fa: "تاریخ مصرف و شرایط نگهداری روی بسته را رعایت کنید. در صورت مناسب بودن انجماد، پیش از آن تاریخ فریز و بسته را تاریخ‌گذاری کنید." },
    ],
  },
  {
    id: "kitchen",
    label: { en: "In the kitchen", fa: "در آشپزخانه" },
    title: { en: "A little care makes every meal better.", fa: "کمی دقت، هر وعده را بهتر می‌کند." },
    tips: [
      { en: "Wash hands and surfaces, and use separate boards and utensils for raw and cooked food. Do not wash raw chicken.", fa: "دست‌ها و سطوح را بشویید و برای مواد خام و پخته، تخته و ابزار جدا به‌کار ببرید. مرغ خام را نشویید." },
      { en: "Use a food thermometer: chicken 74°C; fish 63°C; whole beef steaks 63°C followed by at least 3 minutes of rest.", fa: "از دماسنج استفاده کنید: مرغ ۷۴ درجه، ماهی ۶۳ درجه و استیک یک‌تکه گوساله ۶۳ درجه با حداقل ۳ دقیقه استراحت." },
      { en: "Refrigerate leftovers promptly in shallow containers. Cooking times and color alone don't confirm a safe internal temperature.", fa: "باقی‌مانده غذا را سریع در ظرف کم‌عمق در یخچال بگذارید. زمان پخت و رنگ غذا به‌تنهایی دمای ایمن داخلی را تأیید نمی‌کنند." },
    ],
  },
] as const;
