# Design

Brief v1 revision 5; hash 5f9f6b8bdb90e0645e5dbbe7b7d4c6f6111bfcfcbb24a02f7be3885366e7baf9.

## Owner constraints

- Not specified; do not invent confirmed decisions.

## Adopted design

## Saved agent design — reuse this direction across routes
Revision: 8e27df2763b85fe1
{"designAuthority":"agent-v1","designThesis":{"audience":"صاحبان کسب‌وکار و افرادی که چک دریافتی و پرداختی دارند و از موبایل استفاده می‌کنند","buyingTask":"در یک نگاه ببیند چه مبلغی باید دریافت یا پرداخت کند، کدام چک نزدیک سررسید یا معوق است و سریع وصول را ثبت کند","visualIdea":"داشبورد عملیاتی آرام با تأکید بر مبلغ و سررسید؛ سبز برای دریافتنی، کهربایی برای پرداختنی و نزدیک سررسید، قرمز برای معوق؛ نوار تب پایین برای موبایل","hierarchy":["جمع دریافتنی و پرداختنی","چک‌های معوق","سررسیدهای نزدیک","ثبت سریع چک"],"imageryStrategy":"بدون عکس؛ آیکون‌ها و تایپوگرافی عددی","rejectedAlternatives":[{"direction":"صفحه فرود تبلیغاتی","reason":"ابزار عملیاتی است و کاربر باید مستقیم به داده برسد"}]},"style":{"name":"Operational finance dashboard","keywords":"calm, dense, trustworthy, mobile-first, RTL","type":"App"},"layout":{"pattern":"dashboard with bottom tab bar on mobile","sections":"totals, overdue, upcoming, quick add"},"palette":{"primary":"#0E5E55","onPrimary":"#ffffff","secondary":"#1F3A5F","onSecondary":"#ffffff","accent":"#B7791F","onAccent":"#2c1c08","background":"#F6F8F7","text":"#10231F","surface":"#eceeec","onSurface":"#1d201f","muted":"#5e6563","border":"#57605e","destructive":"#B42318","onDestructive":"#ffffff","ring":"#0E5E55"},"fonts":{"heading":"Estedad","body":"Vazirmatn"},"personality":{"adjectives":["مطمئن","شفاف","سریع"],"density":"comfortable","corners":"soft","elevation":"flat","motion":"subtle"},"typeScale":{"display":"text-5xl sm:text-6xl font-light leading-[1.3]","h1":"text-4xl sm:text-5xl font-semibold leading-[1.3]","h2":"text-3xl font-semibold leading-[1.35]","h3":"text-xl sm:text-2xl font-medium leading-[1.4]","meta":"text-sm font-medium leading-[1.75]","body":"text-base sm:text-lg font-normal leading-[1.85]","lead":"text-xl font-normal leading-[1.85]","price":"text-2xl font-semibold tabular-nums leading-[1.4]","caption":"text-sm font-normal leading-[1.75]"},"spacingRhythm":{"section":"py-16 md:py-24","stack":"space-y-6","gap":"gap-6"},"motionTokens":{"durFast":"120ms","durBase":"200ms","durSlow":"320ms","easeStandard":"cubic-bezier(0.2, 0, 0, 1)","easeEntrance":"cubic-bezier(0.16, 1, 0.3, 1)","interactions":["hover-lift","press-scale","drawer-slide","toast-in"]},"imageryStrategy":"بدون عکس؛ آیکون‌ها و تایپوگرافی عددی","routeResponsibilities":[]}
Theme application is owned by update_design_decisions. If themePending, retry before writing pages.
Functional contracts remain binding; reference composition and family are optional.

Apply responsive layout, script-compatible typography, logical RTL/LTR properties, readable contrast, keyboard/focus behavior, reduced motion and explicit imagery/copy states. Reference code is not rendered evidence.
