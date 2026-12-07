/**
 * Categorized schema metadata for the Danjeh Home management dashboard.
 * Keeps every model simple and human-readable for non-technical users.
 */

export const SITE_IMAGE_SLOTS = [
  { key: "hero", fa: "تصویر اصلی بالای صفحه نخست", en: "Home Hero", where: { fa: "صفحه اصلی • بنر تمام‌صفحه بالای سایت", en: "Home page • Full-screen top hero" } },
  { key: "intro-main", fa: "معرفی استودیو — تصویر بزرگ", en: "Studio Intro (Large)", where: { fa: "صفحه اصلی • بخش معرفی استودیو (عکس بزرگ)", en: "Home page • Studio intro (large)" } },
  { key: "intro-small", fa: "معرفی استودیو — تصویر کوچک", en: "Studio Intro (Small)", where: { fa: "صفحه اصلی • بخش معرفی استودیو (عکس کوچک)", en: "Home page • Studio intro (small)" } },
  { key: "studio", fa: "تصویر استودیو", en: "Studio Photo", where: { fa: "صفحه درباره ما و تماس با ما • عکس استودیو", en: "About & Contact • Main studio photo" } },
  { key: "curtain-hero", fa: "بوتیک پرده — تصویر اصلی", en: "Curtains Hero", where: { fa: "صفحه پرده • بنر بالای صفحه", en: "Curtains page • Top hero banner" } },
  { key: "curtain-sheer", fa: "سبک پرده حریر", en: "Curtain Style: Sheer", where: { fa: "صفحه پرده • کارت سبک حریر", en: "Curtains page • Sheer style card" } },
  { key: "curtain-blackout", fa: "سبک پرده بلک‌اوت", en: "Curtain Style: Blackout", where: { fa: "صفحه اصلی و صفحه پرده • نمایشگاه بلک‌اوت", en: "Home & Curtains • Blackout showcase" } },
  { key: "fabric-linen", fa: "سبک پرده مدرن (لینن)", en: "Curtain Style: Modern", where: { fa: "صفحه پرده • کارت سبک مدرن", en: "Curtains page • Modern style card" } },
  { key: "fabric-velvet", fa: "سبک پرده کلاسیک (مخمل)", en: "Curtain Style: Classic", where: { fa: "صفحه پرده • کارت سبک کلاسیک", en: "Curtains page • Classic style card" } },
  { key: "drawing-plan", fa: "نقشه معماری (پلان)", en: "Architectural Plan", where: { fa: "صفحه اصلی و درباره ما • گالری طراحی", en: "Home & About • Design gallery" } },
  { key: "sketch-concept", fa: "اسکیس کانسپت", en: "Concept Sketch", where: { fa: "صفحه درباره ما • گالری استودیو", en: "About page • Studio gallery" } },
  { key: "render-3d", fa: "تصویر سه‌بعدی", en: "3D Render", where: { fa: "صفحه درباره ما • گالری استودیو", en: "About page • Studio gallery" } },
  { key: "construction", fa: "عکس کارگاهی", en: "Site / Construction", where: { fa: "صفحه درباره ما • گالری استودیو", en: "About page • Studio gallery" } },
  { key: "moodboard", fa: "مودبرد متریال", en: "Material Moodboard", where: { fa: "صفحه درباره ما • گالری استودیو", en: "About page • Studio gallery" } },
  { key: "before-room", fa: "تصویر «قبل» بازسازی", en: "Renovation Before", where: { fa: "صفحه درباره ما • گالری استودیو", en: "About page • Studio gallery" } },
];

export const DASHBOARD_CATEGORIES = [
  {
    id: "portfolio",
    label: { fa: "نمونه‌کارها و خدمات", en: "Portfolio & Services" },
    models: ["project", "service", "project_category"],
  },
  {
    id: "curtains",
    label: { fa: "پرده و پارچه", en: "Curtains & Fabrics" },
    models: ["curtain", "curtain_collection", "fabric"],
  },
  {
    id: "studio",
    label: { fa: "استودیو و تصاویر سایت", en: "Studio & Site Media" },
    models: ["site_image", "team_member", "instagram_post"],
  },
  {
    id: "inquiries",
    label: { fa: "درخواست‌های مشتریان", en: "Customer Inquiries" },
    models: ["consult_request"],
  },
];

export const MODEL_META = {
  project: {
    label: { fa: "پروژه‌ها", en: "Projects" },
    singular: { fa: "پروژه", en: "Project" },
    desc: { fa: "پروژه‌های معماری و طراحی داخلی که در صفحه نمونه‌کارها نمایش داده می‌شوند.", en: "Architecture and interior projects shown in the portfolio." },
    titleField: "title",
    subtitleField: "category",
    imageField: "image",
    slugSource: "title",
    fields: [
      { key: "title", label: { fa: "عنوان پروژه", en: "Project Title" }, type: "bilingual", required: true },
      { key: "slug", label: { fa: "شناسه آدرس (Slug)", en: "URL Slug" }, type: "slug", required: true },
      { key: "category", label: { fa: "دسته‌بندی", en: "Category" }, type: "bilingual" },
      { key: "location", label: { fa: "موقعیت", en: "Location" }, type: "bilingual" },
      { key: "status", label: { fa: "وضعیت اجرا", en: "Status" }, type: "bilingual" },
      { key: "area", label: { fa: "متراژ", en: "Area" }, type: "bilingual" },
      { key: "year", label: { fa: "سال", en: "Year" }, type: "text" },
      { key: "image", label: { fa: "تصویر اصلی", en: "Cover Image" }, type: "image" },
      { key: "heroImage", label: { fa: "تصویر بنر صفحه پروژه", en: "Hero Banner Image" }, type: "image" },
      { key: "gallery", label: { fa: "گالری تصاویر", en: "Gallery Images" }, type: "imageList" },
      { key: "beforeImage", label: { fa: "تصویر قبل از اجرا (اختیاری)", en: "Before Image (Optional)" }, type: "image" },
      { key: "afterImage", label: { fa: "تصویر بعد از اجرا (اختیاری)", en: "After Image (Optional)" }, type: "image" },
      { key: "overview", label: { fa: "معرفی کوتاه", en: "Overview" }, type: "bilingualArea" },
      { key: "concept", label: { fa: "کانسپت طراحی", en: "Design Concept" }, type: "bilingualArea" },
      { key: "featured", label: { fa: "نمایش در صفحه اصلی", en: "Featured on Home" }, type: "boolean" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  service: {
    label: { fa: "خدمات", en: "Services" },
    singular: { fa: "خدمت", en: "Service" },
    desc: { fa: "خدمات طراحی معماری، داخلی، بازسازی و پرده.", en: "Studio services displayed on the Services page." },
    titleField: "title",
    subtitleField: "summary",
    imageField: "image",
    slugSource: "title",
    fields: [
      { key: "title", label: { fa: "عنوان خدمت", en: "Service Title" }, type: "bilingual", required: true },
      { key: "slug", label: { fa: "شناسه آدرس (Slug)", en: "URL Slug" }, type: "slug", required: true },
      { key: "summary", label: { fa: "توضیح کوتاه", en: "Summary" }, type: "bilingualArea" },
      { key: "image", label: { fa: "تصویر", en: "Image" }, type: "image" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  project_category: {
    label: { fa: "دسته‌بندی پروژه‌ها", en: "Project Categories" },
    singular: { fa: "دسته‌بندی", en: "Category" },
    desc: { fa: "فیلترهای دسته‌بندی بالای صفحه نمونه‌کارها.", en: "Category filter tabs on the Projects page." },
    titleField: "label",
    slugSource: "label",
    fields: [
      { key: "label", label: { fa: "عنوان دسته", en: "Category Label" }, type: "bilingual", required: true },
      { key: "slug", label: { fa: "شناسه (Slug)", en: "Slug" }, type: "slug", required: true },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  curtain: {
    label: { fa: "پرده‌ها", en: "Curtains" },
    singular: { fa: "پرده", en: "Curtain" },
    desc: { fa: "مدل‌های پرده در صفحه بوتیک پرده.", en: "Curtain models in the Curtains boutique." },
    titleField: "name",
    subtitleField: "collection",
    imageField: "image",
    slugSource: "name",
    fields: [
      { key: "name", label: { fa: "نام مدل پرده", en: "Curtain Name" }, type: "bilingual", required: true },
      { key: "slug", label: { fa: "شناسه آدرس (Slug)", en: "URL Slug" }, type: "slug", required: true },
      { key: "collection", label: { fa: "کالکشن", en: "Collection" }, type: "bilingual" },
      { key: "style", label: { fa: "سبک دوخت", en: "Style" }, type: "bilingual" },
      { key: "fabric", label: { fa: "جنس پارچه", en: "Fabric" }, type: "bilingual" },
      { key: "opacity", label: { fa: "میزان عبور نور (متن)", en: "Opacity Label" }, type: "bilingual" },
      { key: "opacityPct", label: { fa: "درصد پوشانندگی (۰ تا ۱۰۰)", en: "Opacity %" }, type: "number" },
      { key: "image", label: { fa: "تصویر اصلی", en: "Cover Image" }, type: "image" },
      { key: "gallery", label: { fa: "گالری تصاویر", en: "Gallery Images" }, type: "imageList" },
      { key: "description", label: { fa: "توضیحات", en: "Description" }, type: "bilingualArea" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  curtain_collection: {
    label: { fa: "کالکشن‌های پرده", en: "Curtain Collections" },
    singular: { fa: "کالکشن", en: "Collection" },
    desc: { fa: "دسته‌بندی کالکشن‌های بوتیک پرده.", en: "Collection tabs in the Curtains boutique." },
    titleField: "label",
    imageField: "image",
    slugSource: "label",
    fields: [
      { key: "label", label: { fa: "نام کالکشن", en: "Collection Label" }, type: "bilingual", required: true },
      { key: "slug", label: { fa: "شناسه (Slug)", en: "Slug" }, type: "slug", required: true },
      { key: "description", label: { fa: "توضیحات", en: "Description" }, type: "bilingualArea" },
      { key: "image", label: { fa: "تصویر", en: "Image" }, type: "image" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  fabric: {
    label: { fa: "پارچه‌ها", en: "Fabrics" },
    singular: { fa: "پارچه", en: "Fabric" },
    desc: { fa: "کالکشن پارچه‌های پرده.", en: "Fabric swatches and textures." },
    titleField: "name",
    subtitleField: "texture",
    imageField: "image",
    slugSource: "name",
    fields: [
      { key: "name", label: { fa: "نام پارچه", en: "Fabric Name" }, type: "bilingual", required: true },
      { key: "slug", label: { fa: "شناسه (Slug)", en: "Slug" }, type: "slug", required: true },
      { key: "texture", label: { fa: "بافت / جنس", en: "Texture" }, type: "bilingual" },
      { key: "image", label: { fa: "تصویر", en: "Image" }, type: "image" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  site_image: {
    label: { fa: "تصاویر سایت", en: "Site Images" },
    singular: { fa: "تصویر سایت", en: "Site Image" },
    desc: { fa: "تصاویر اصلی صفحات سایت (بنر، استودیو، مراحل کار و...).", en: "Manage hero, studio, and section images across the website." },
    titleField: "key",
    imageField: "image",
    fields: [
      {
        key: "key",
        label: { fa: "جایگاه تصویر در سایت", en: "Image Slot" },
        type: "select",
        required: true,
        options: SITE_IMAGE_SLOTS.map((s) => ({ value: s.key, label: { fa: `${s.fa} (${s.key})`, en: `${s.en} (${s.key})` } })),
      },
      { key: "image", label: { fa: "تصویر", en: "Image" }, type: "image", required: true },
    ],
  },
  team_member: {
    label: { fa: "اعضای تیم", en: "Team Members" },
    singular: { fa: "عضو تیم", en: "Team Member" },
    desc: { fa: "معرفی معماران و طراحان در صفحه درباره ما.", en: "Team profiles displayed on the About page." },
    titleField: "name",
    subtitleField: "role",
    imageField: "image",
    fields: [
      { key: "name", label: { fa: "نام و نام خانوادگی", en: "Name" }, type: "bilingual", required: true },
      { key: "role", label: { fa: "سمت", en: "Role" }, type: "bilingual" },
      { key: "bio", label: { fa: "معرفی کوتاه", en: "Bio" }, type: "bilingualArea" },
      { key: "image", label: { fa: "عکس پرسنلی", en: "Photo" }, type: "image" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  timeline_step: {
    label: { fa: "مراحل طراحی و اجرا", en: "Process Timeline" },
    singular: { fa: "مرحله", en: "Step" },
    desc: { fa: "مراحل کار استودیو از ایده تا تحویل.", en: "Studio workflow steps from concept to handover." },
    titleField: "title",
    subtitleField: "desc",
    imageField: "image",
    fields: [
      { key: "title", label: { fa: "عنوان مرحله", en: "Step Title" }, type: "bilingual", required: true },
      { key: "desc", label: { fa: "توضیحات", en: "Description" }, type: "bilingualArea" },
      { key: "image", label: { fa: "تصویر", en: "Image" }, type: "image" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  instagram_post: {
    label: { fa: "اینستاگرام", en: "Instagram Posts" },
    singular: { fa: "پست", en: "Post" },
    desc: { fa: "گالری پست‌های اینستاگرام در صفحه اصلی.", en: "Instagram gallery shown on the Home page." },
    titleField: "caption",
    imageField: "image",
    fields: [
      { key: "image", label: { fa: "تصویر پست", en: "Post Image" }, type: "image", required: true },
      { key: "caption", label: { fa: "کپشن", en: "Caption" }, type: "bilingualArea" },
      { key: "url", label: { fa: "لینک پست", en: "Post URL" }, type: "text" },
      { key: "sortOrder", label: { fa: "ترتیب نمایش", en: "Sort Order" }, type: "number" },
      { key: "published", label: { fa: "منتشر شده", en: "Published" }, type: "boolean", defaultValue: true },
    ],
  },
  consult_request: {
    label: { fa: "درخواست‌های مشتریان", en: "Customer Inquiries" },
    singular: { fa: "درخواست", en: "Inquiry" },
    desc: { fa: "پیام‌ها، درخواست‌های مشاوره و اندازه‌گیری ثبت‌شده از سایت.", en: "Consultation and measurement requests submitted by visitors." },
    readOnly: true,
    titleField: "name",
    subtitleField: "kind",
    fields: [],
  },
};

export function slugify(input) {
  const base = String(input || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `item-${Date.now().toString(36)}`;
}

export function slotLabel(key, locale) {
  const found = SITE_IMAGE_SLOTS.find((s) => s.key === key);
  if (!found) return key;
  return locale === "fa" ? found.fa : found.en;
}
