import Image from "next/image";
import Link from "next/link";
import JackSpotlight from "@/components/jack-spotlight";
import PartCard from "@/components/part-card";
import Stars from "@/components/stars";
import VehicleFinder from "@/components/vehicle-finder";
import {
  getBrands,
  getCategories,
  getCategoryCounts,
  getDeals,
  getFeaturedParts,
  getRecentReviews,
  getSiteStats,
  getVehicleCatalog,
  listParts,
} from "@/lib/queries";
import { formatAmount, formatNumber, toFa } from "@/lib/format";

export const dynamic = "force-dynamic";

const PROMISES = [
  {
    icon: "🚚",
    title: "یک‌روزه برای ۹۸٫۶٪ سفارش‌ها",
    body: "۳۸ شعبه و ۱۴۲٬۰۰۰ کد کالا روی قفسه. سفارش تا ساعت ۱۶ ثبت شود، همان شب از انبار خارج می‌شود.",
  },
  {
    icon: "🔎",
    title: "دو بار بررسی تطبیق",
    body: "تیم مهندسی ما هر کاربرد را پیش از انتشار در کاتالوگ، با نقشه‌ی کارخانه‌ای مقایسه و تأیید می‌کند.",
  },
  {
    icon: "🛡️",
    title: "ضمانت تا ۵ سال",
    body: "خطوط عملکردی ۶۰ ماه و خطوط تعاونی ۲۴ ماه ضمانت دارند. مطالبه در ۴۸ ساعت تسویه می‌شود، بدون نیاز به عکس.",
  },
  {
    icon: "↩️",
    title: "مرجوعی ۳۶۵ روزه",
    body: "نصب کردید و مناسب نبود؟ برگردانید. قطعات نصب‌نشده برای همیشه و روی هر سفارشی، رایگان مرجوع می‌شوند.",
  },
];

export default async function HomePage() {
  const [categories, counts, brands, stats, featured, deals, reviews, vehicles, jacks] =
    await Promise.all([
      getCategories(),
      getCategoryCounts(),
      getBrands(),
      getSiteStats(),
      getFeaturedParts(8),
      getDeals(3),
      getRecentReviews(3),
      getVehicleCatalog(),
      listParts({ category: "jacks", sort: "rating", perPage: 4 }),
    ]);

  const vehicleOptions = Array.from(vehicles.makes.values()).flat();
  // جک‌ها بخش ویژه‌ی خودشان را دارند، پس از شبکه‌ی «سیستم‌ها» حذف می‌شوند.
  const systemCategories = categories.filter((category) => category.slug !== "jacks");

  return (
    <>
      {/* ------------------------------------------------------------ هیرو */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="قطعات خودرو در فضای تاریک استودیو"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/90 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
          <div className="absolute inset-0 grid-lines opacity-40" />
        </div>

        <div className="shell relative py-16 lg:py-24">
          <div className="max-w-3xl animate-fade-up">
            <Link
              href="/jacks"
              className="chip group bg-accent/15 text-accent ring-1 ring-accent/30 transition hover:bg-accent hover:text-white"
            >
              <span className="rounded-full bg-accent px-2 py-0.5 text-[9px] text-white group-hover:bg-white group-hover:text-accent">
                جدید
              </span>
              خط ApexForge Lift · جک‌های ۳ تا ۵۰ تن
              <span aria-hidden>←</span>
            </Link>
            <h1 className="display mt-6 text-4xl text-white sm:text-6xl lg:text-7xl">
              قطعه‌ی درست.
              <br />
              <span className="text-accent">بار اول، همان بار.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-loose text-zinc-300 sm:text-lg">
              {formatNumber(stats.parts)} قطعه‌ی موجود در {stats.brands} خط تولیدی و{" "}
              {stats.vehicles} پلتفرم خودرو — از سرویس روزمره تا ساخت کامل مسابقه‌ای. تطبیق پیش از
              پرداخت بررسی می‌شود و همان شب روی ماشین بار قرار می‌گیرد.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalog" className="btn-primary px-7 py-4">
                مرور کاتالوگ
              </Link>
              <Link href="/jacks" className="btn-dark px-7 py-4">
                🏗️ جک‌های تعمیرگاهی
              </Link>
              <Link href="/garage" className="btn-dark px-7 py-4">
                🚗 قطعه‌ی خودروی خود را پیدا کنید
              </Link>
            </div>
          </div>

          <div className="panel mt-12 max-w-4xl p-5 lg:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">جست‌وجوگر خودرو</p>
                <p className="display text-lg text-white">
                  خودروی خود را بگویید، ۱۴۲٬۰۰۰ قطعه را به انتخاب‌های شما محدود می‌کنیم
                </p>
              </div>
              <span className="kicker hidden sm:block">
                {formatNumber(stats.vehicles)} پلتفرم · ۲۰۱۳ تا ۲۰۲۴
              </span>
            </div>
            <VehicleFinder vehicles={vehicleOptions} />
          </div>

          <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "قطعه‌ی موجود", value: formatNumber(stats.parts) },
              { label: "میانگین امتیاز", value: `${toFa(stats.avgRating)} از ۵` },
              { label: "نظر تأییدشده", value: formatNumber(stats.reviews) },
              { label: "شعبه", value: toFa(38) },
            ].map((item) => (
              <div key={item.label} className="card p-4">
                <dt className="kicker">{item.label}</dt>
                <dd className="display mt-1 text-2xl text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------ نوار برند */}
      <section className="border-b border-white/10 bg-surface/40 py-6">
        <div className="shell flex items-center gap-6 overflow-hidden">
          <span className="kicker hidden shrink-0 lg:block">خطوط سازنده‌ای که عرضه می‌کنیم</span>
          <div className="relative flex-1 overflow-hidden fade-mask-b">
            <div className="flex w-max animate-marquee gap-10">
              {[...brands, ...brands].map((brand, index) => (
                <span
                  key={`${brand.id}-${index}`}
                  className="code shrink-0 text-base text-zinc-500 transition hover:text-white"
                >
                  {brand.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------- بخش ویژه‌ی جک‌ها */}
      <JackSpotlight parts={jacks.items} total={jacks.total} />

      {/* ---------------------------------------------------------- دسته‌ها */}
      <section className="shell py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">خرید بر اساس سیستم</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl">هشت گروه اصلی</h2>
            <p className="mt-3 max-w-xl text-sm leading-loose text-zinc-400">
              هر گروه توسط کارشناس محصولی پشتیبانی می‌شود که خودش آن سیستم را بازسازی کرده است. اگر
              کاتالوگ می‌گوید مناسب است، مناسب است.
            </p>
          </div>
          <Link href="/catalog" className="btn-dark">
            دیدن همه‌ی {formatNumber(stats.parts)} قطعه ←
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {systemCategories.map((category) => (
            <Link
              key={category.id}
              href={`/catalog?category=${category.slug}`}
              className="group relative overflow-hidden rounded-2xl ring-1 ring-white/5 transition duration-300 hover:-translate-y-1 hover:ring-white/20"
            >
              <div className="relative aspect-[5/4]">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="display text-base text-white">{category.name}</span>
                  <span className="mono text-[10px] text-accent-soft">
                    {formatNumber(counts.get(category.slug) ?? 0)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{category.tagline}</p>
              </div>
              <span className="absolute start-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-ink/70 text-base backdrop-blur">
                {category.icon}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- برگزیده‌ها */}
      <section className="border-y border-white/10 bg-surface/30 py-16 lg:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">انتخاب کارشناسان</p>
              <h2 className="display mt-2 text-3xl text-white sm:text-4xl">میز کار این هفته</h2>
              <p className="mt-3 max-w-xl text-sm leading-loose text-zinc-400">
                قطعاتی که خود تیم ما مدام نصب می‌کند — بالاترین رضایت تأییدشده در هزاران نصب.
              </p>
            </div>
            <Link href="/catalog?sort=rating" className="btn-dark">
              مرتب‌سازی کاتالوگ بر اساس امتیاز ←
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((part) => (
              <PartCard key={part.id} part={part} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ نوار تخفیف */}
      <section className="relative overflow-hidden py-16 lg:py-20">
        <div className="absolute inset-0 radial-glow opacity-70" />
        <div className="shell relative grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div>
            <span className="chip bg-amber-glow/15 text-amber-glow ring-1 ring-amber-glow/30">
              فروش مازاد انبار
            </span>
            <h2 className="display mt-5 text-3xl text-white sm:text-5xl">
              تا ۲۸٪ تخفیف
              <br />
              روی خطوط منتخب
            </h2>
            <p className="mt-4 max-w-md text-sm leading-loose text-zinc-300">
              هزینه‌ی فضای انبار از حاشیه‌ی سود بیشتر است. هر هفته خطوطی با گردش کم اما کیفیت کامل
              را با تخفیف واقعی عرضه می‌کنیم — بدون قیمت «قبلاً» ساختگی و بدون ترفند بسته‌بندی.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-zinc-400">
              {[
                "همان ضمانتِ کالای با قیمت کامل",
                "همان بازه‌ی مرجوعی ۳۶۵ روزه",
                "محدود به موجودی انبار",
              ].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <span className="text-mint">✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <Link href="/deals" className="btn-primary mt-8 px-7 py-4">
              دیدن همه‌ی تخفیف‌ها
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {deals.map((part) => (
              <PartCard key={part.id} part={part} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ تعهدات ما */}
      <section className="border-y border-white/10 bg-surface/30 py-16 lg:py-20">
        <div className="shell">
          <div className="text-center">
            <p className="eyebrow">چرا تعمیرگاه‌ها به ما می‌آیند</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
              ساخته‌شده برای کسانی که بر اساس ساعت کار می‌کنند
            </h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((promise) => (
              <div key={promise.title} className="card p-6 transition hover:ring-white/15">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-3 text-xl">
                  {promise.icon}
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{promise.title}</h3>
                <p className="mt-2 text-sm leading-loose text-zinc-400">{promise.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ شبکه‌ی توزیع */}
      <section className="shell py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/10">
            <Image
              src="/images/facility.jpg"
              alt="مرکز توزیع آپکس‌فورج"
              fill
              sizes="(max-width: 1024px) 90vw, 620px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="kicker">رینو، نوادا — مرکز DC-01</p>
                <p className="display text-lg text-white">۴۶٬۰۰۰ متر مربع فضای قفسه‌بندی</p>
              </div>
              <span className="chip bg-mint/15 text-mint">موجودی لحظه‌ای</span>
            </div>
          </div>

          <div>
            <p className="eyebrow">شبکه‌ی توزیع</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
              ۳۸ شعبه، ۴ مرکز مرتب‌سازی، یک دفتر موجودی
            </h2>
            <p className="mt-4 text-sm leading-loose text-zinc-400">
              موجودی بین همه‌ی شعبه‌ها مشترک است و برای هر شعبه جدا نگه‌داری نمی‌شود. وقتی سایت
              می‌گوید «موجود است»، یعنی قطعه فیزیکی روی قفسه است و موتور مسیریابی می‌داند کدام
              سکو به شما نزدیک‌تر است.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "کد کالای انبارشده", value: "۱۴۲٬۰۰۰" },
                { label: "خودروهای پوشش‌داده", value: `${stats.vehicles} پلتفرم` },
                { label: "سفارش ارسالی در روز", value: "۱۱٬۴۰۰" },
                { label: "دقت برداشت", value: "۹۹٫۹۴٪" },
              ].map((item) => (
                <div key={item.label} className="card p-5">
                  <dt className="kicker">{item.label}</dt>
                  <dd className="display mt-1.5 text-2xl text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="btn-dark mt-8">
              درون آپکس‌فورج ←
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ نظرات */}
      <section className="border-t border-white/10 bg-surface/30 py-16 lg:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">خریداران تأییدشده</p>
              <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
                {formatNumber(stats.reviews)} نظر و در حال افزایش
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Stars rating={stats.avgRating} size="md" showValue />
              <span className="kicker">میانگین کل خطوط</span>
            </div>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {reviews.map((review) => (
              <figure key={review.id} className="card p-6">
                <Stars rating={review.rating} />
                <blockquote className="mt-3 text-sm leading-loose text-zinc-300">
                  <p className="font-semibold text-white">{review.title}</p>
                  <p className="mt-2 line-clamp-4">{review.body}</p>
                </blockquote>
                <figcaption className="mt-4 border-t border-white/5 pt-4 text-xs text-zinc-500">
                  <span className="text-zinc-300">{review.author}</span> روی{" "}
                  <Link href={`/parts/${review.partSlug}`} className="link-quiet">
                    {review.partName}
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- CTA */}
      <section className="shell py-16 lg:py-20">
        <div className="panel relative overflow-hidden p-8 lg:p-12">
          <div className="absolute inset-0 grid-lines opacity-30" />
          <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">شعبه‌ی تعاونی</p>
              <h2 className="display mt-3 text-3xl text-white sm:text-4xl">
                تعمیرگاه دارید؟ حساب ۳۰ روزه باز کنید.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-loose text-zinc-400">
                شرایط پرداخت نتی-۳۰، قیمت پله‌ای از نخستین سفارش، کارشناس حساب اختصاصی و صورتحساب
                یکپارچه‌ی قابل استناد مالیاتی. تأیید معمولاً یک روز کاری طول می‌کشد.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/support#trade" className="btn-primary px-7 py-4">
                  درخواست حساب تعاونی
                </Link>
                <a href="tel:+18005550199" className="btn-dark px-7 py-4">
                  تماس: 1-800-555-0199
                </a>
              </div>
            </div>
            <div className="card bg-surface-2/60 p-6">
              <p className="label">نمونه‌ی ارزش سفارش</p>
              <div className="space-y-2 text-sm">
                {[
                  { label: "مشتری عادی", cents: 128400 },
                  { label: "پله‌ی تعاونی ۱", cents: 107400 },
                  { label: "پله‌ی تعاونی ۳", cents: 94600 },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="text-zinc-400">{row.label}</span>
                    <span className="mono font-bold text-white">{formatAmount(row.cents)}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-loose text-zinc-500">
                سبد نمونه از قطعات ترمز، فیلتر و سیستم جرقه. پله‌های تعاونی پس از تأیید حساب،
                به‌طور خودکار در پرداخت اعمال می‌شوند.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
