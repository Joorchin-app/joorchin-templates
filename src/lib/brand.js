/**
 * هویت برند چکوارا — نام، شعار و مسیر دارایی‌ها در یک نقطه.
 * مسیرها با BASE_URL ساخته می‌شوند تا در پیش‌نمایش زیرمسیر (/app/<id>/) هم درست کار کنند.
 */

const BASE = (import.meta.env?.BASE_URL || "/").replace(/\/?$/, "/");
const asset = (path) => `${BASE}${path}`;

export const BRAND = {
  name: "چکوارا",
  tagline: "انقلاب در مدیریت چک",
  description:
    "چکوارا؛ دفترچهٔ چک هوشمند — ثبت و پیگیری چک‌های دریافتی و پرداختی، یادآوری سررسید و تقویم شمسی.",
};

export const BRAND_ASSETS = {
  mascot: asset("brand/mascot.webp"),
  mascotSmall: asset("brand/mascot-480.webp"),
  logoVertical: asset("brand/logo-vertical.webp"),
  logoVerticalCompact: asset("brand/logo-vertical-compact.webp"),
  logoHorizontal: asset("brand/logo-horizontal.webp"),
  wordmark: asset("brand/wordmark.webp"),
  appIcon: asset("brand/app-icon.webp"),
  ogImage: asset("og-image.jpg"),
  features: {
    security: asset("brand/feature-security.png"),
    smart: asset("brand/feature-smart-management.png"),
    time: asset("brand/feature-time-saving.png"),
    trust: asset("brand/feature-trust.png"),
  },
};

/** چهار ارزش برند — همان چهار نشان برگهٔ هویت. */
export const BRAND_PILLARS = [
  {
    key: "security",
    title: "امنیت بیشتر",
    body: "اطلاعات چک‌ها فقط در حساب خودتان؛ بدون جاافتادن هیچ برگه‌ای.",
    icon: BRAND_ASSETS.features.security,
  },
  {
    key: "smart",
    title: "مدیریت هوشمند",
    body: "وضعیت هر چک با یک کلیک؛ پاس، برگشتی، باطل یا بازگشت به جریان.",
    icon: BRAND_ASSETS.features.smart,
  },
  {
    key: "time",
    title: "صرفه‌جویی در زمان",
    body: "تقویم شمسی سررسیدها و داشبورد جریان نقدی، بدون دفتر و ماشین‌حساب.",
    icon: BRAND_ASSETS.features.time,
  },
  {
    key: "trust",
    title: "اعتماد بیشتر",
    body: "هیچ سررسیدی از قلم نمی‌افتد؛ خوش‌حسابی شما پیش طرف‌حساب‌ها می‌ماند.",
    icon: BRAND_ASSETS.features.trust,
  },
];
