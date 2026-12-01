# Roadmap

Brief v1 revision 5; hash 5f9f6b8bdb90e0645e5dbbe7b7d4c6f6111bfcfcbb24a02f7be3885366e7baf9.

Build the designed visible homepage first after the existing design prerequisite; expand the agreed visitor/staff journeys, then verify. Backend setup only blocks the homepage when it needs that dependency.

1. Set logoUrl, heroUrl and faviconUrl to https://api.joorchin.site/assets/9cbad503-44aa-4218-a82e-b1ee223d1c8e (owner attachment). Keep packaged icon-192 only as onError fallbackUrl. Keep name and description. (src/config/site.js)
   Evidence: source written; journey acceptance unverified. Exit check: logoUrl و heroUrl و faviconUrl به نشانی تصویر ارسالی اشاره می‌کنند,آیکن بسته‌بندی‌شده فقط برای خطای بارگذاری است

2. Ensure header logo uses siteConfig.logoUrl with onError fallback to siteConfig.fallbackUrl; nav only existing routes. (src/components/layout/Layout.jsx)
   Evidence: source written; journey acceptance unverified. Exit check: لوگوی سربرگ از siteConfig.logoUrl است,در خطای بارگذاری نماد جایگزین نمایش داده می‌شود

3. استایل پایه‌ی سایت (src/styles/site.css)
   Evidence: source written; journey acceptance unverified.

4. صفحه اصلی داشبورد چک‌ها (src/pages/Home.jsx)
   Evidence: source written; journey acceptance unverified. Exit check: بدون ورود پیام ورود به /auth/login نمایش داده می‌شود,۴۰۱ به /auth/login هدایت و ۴۰۳ پیام عدم دسترسی نشان می‌دهد,تصویر hero از siteConfig.heroUrl است

5. ورود مشتری با کد یکبارمصرف (src/pages/Auth/Login.jsx)
   Evidence: source written; journey acceptance unverified. Exit check: حالت بارگذاری و کد نامعتبر دارد,ورود مدیر جایگزین ورود مشتری نمی‌شود

6. telegram_configure telegram:cheque-due-rule (telegram:cheque-due-rule)
   Evidence: pending; journey acceptance unverified. Exit check: رویداد ثبت چک از فهرست واقعی رویدادها انتخاب شده است,قالب فقط از record.title تأییدشده استفاده می‌کند

7. فهرست چک‌ها (src/pages/cheques/index.jsx)
   Evidence: source written; journey acceptance unverified. Exit check: حالت‌های بارگذاری، خالی، خطا، ۴۰۱ و ۴۰۳

8. ثبت چک جدید (src/pages/cheques/new.jsx)
   Evidence: source written; journey acceptance unverified.

9. جزئیات و ویرایش چک (src/pages/cheques/[id].jsx)
   Evidence: source written; journey acceptance unverified.

10. تنظیمات یادآوری پیامک و تلگرام (src/pages/settings.jsx)
   Evidence: source written; journey acceptance unverified. Exit check: پیامک و تلگرام جدا قابل روشن/خاموش‌اند,بدون ربات متصل پیام صادقانه نمایش داده می‌شود

11. Owner-scoped. title text; direction enum receivable(دریافتنی)/payable(پرداختنی); amount number in rials; dueDate ISO date; status enum pending/cashed/bounced/cancelled default pending; counterparty text; note text. Persian label/description/example and enumLabels on every field. Omit server fields. (model:Cheque)
   Evidence: pending; journey acceptance unverified.

12. One row per user, owner-scoped. Persian label/description/example. (model:ReminderPreference)
   Evidence: pending; journey acceptance unverified.

13. grep
   Evidence: pending; journey acceptance unverified. Exit check: سربرگ و صفحهٔ اصلی تصویر مالک را از تنظیمات مشترک می‌خوانند,فاوآیکن از همان تصویر برند استفاده می‌کند,گزارش مرورگر برای خانه، ورود، چک‌ها، ثبت چک و تنظیمات پاسخ ۲۰۰ و بدون مشکل دسترس‌پذیری دارد

Source-written is not checks-passed or rendered acceptance. Validation: clean. Runtime: clean. Human review: unverified.
