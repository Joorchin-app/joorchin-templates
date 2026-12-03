import { Link, useRoute } from "@/lib/router";
import { useEffect } from "react";
import AddToCartPanel from "@/components/add-to-cart-panel";
import PartCard from "@/components/part-card";
import ReviewForm from "@/components/review-form";
import Stars from "@/components/stars";
import { useAsync } from "@/lib/use-async";
import { getFitmentForPart, getPartBySlug, getRelatedParts, getReviewsForPart } from "@/lib/data";
import { discountPercent, formatDate, formatMoney, formatNumber, stockLabel } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/pricing";

const GALLERY_CROPS = ["object-center", "object-left", "object-right", "object-top"];

export default function PartPage() {
  const route = useRoute();
  const segments = route.path.split("/").filter(Boolean);
  const slug = segments[1] ?? "";

  const { data } = useAsync(async () => {
    const part = await getPartBySlug(slug);
    if (!part) return null;
    const [fitment, reviewList, related] = await Promise.all([
      getFitmentForPart(part.id),
      getReviewsForPart(part.id),
      getRelatedParts(part.id, part.categoryId, 4),
    ]);
    return { part, fitment, reviewList, related };
  }, [slug]);

  useEffect(() => {
    if (data?.part) document.title = `${data.part.name} · آپکس‌فورج`;
  }, [data]);

  if (!data) return null;
  if (!data.part) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">خطای ۴۰۴</p>
        <h1 className="display mt-4 text-4xl text-white sm:text-6xl">این قطعه روی این قفسه نیست</h1>
        <p className="mt-4 max-w-md text-sm leading-loose text-zinc-400">
          صفحه‌ای که خواستید در کاتالوگ نیست. ممکن است با نسخه‌ی جدیدتر جایگزین شده باشد — جست‌وجو را
          امتحان کنید یا به ما بگویید چه می‌خواستید تا جایگزین را پیدا کنیم.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/catalog" className="btn-primary px-7 py-4">
            مرور کاتالوگ
          </Link>
          <Link href="/garage" className="btn-dark px-7 py-4">
            🚗 قطعه‌ی خودروی خود را پیدا کنید
          </Link>
          <Link href="/support" className="btn-ghost px-7 py-4">
            پرسش از تیم ما
          </Link>
        </div>
      </div>
    );
  }

  const { part, fitment, reviewList, related } = data;
  const discount = discountPercent(part.priceCents, part.compareAtCents);
  const specs = Object.entries(part.specs ?? {});

  return (
    <div className="pb-20">
      <div className="border-b border-white/10 bg-surface/30">
        <div className="shell py-6">
          <nav className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
            <Link href="/" className="hover:text-white">
              خانه
            </Link>
            <span>/</span>
            <Link href="/catalog" className="hover:text-white">
              کاتالوگ
            </Link>
            <span>/</span>
            <Link href={`/catalog?category=${part.categorySlug}`} className="hover:text-white">
              {part.categoryName}
            </Link>
            <span>/</span>
            <span className="text-zinc-300">{part.name}</span>
          </nav>
        </div>
      </div>

      <div className="shell grid gap-10 py-10 lg:grid-cols-[1.15fr_1fr] lg:py-14">
        {/* تصاویر */}
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface-2 ring-1 ring-white/10">
            <img
              src={part.imageUrl}
              alt={part.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute start-4 top-4 flex gap-2">
              {discount ? <span className="chip bg-accent text-white">٪{discount}- این هفته</span> : null}
              <span className="chip bg-ink/70 text-zinc-200 backdrop-blur">
                {part.categoryIcon} {part.categoryName}
              </span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {GALLERY_CROPS.map((crop) => (
              <div
                key={crop}
                className="relative aspect-square overflow-hidden rounded-xl bg-surface-2 ring-1 ring-white/5"
              >
                <img
                  src={part.imageUrl}
                  alt={`${part.name} — نمای جزئیات`}
                  className={`absolute inset-0 h-full w-full object-cover ${crop}`}
                />
              </div>
            ))}
          </div>

          <div className="card mt-6 p-6">
            <h2 className="display text-lg text-white">درباره‌ی این قطعه</h2>
            <p className="mt-3 text-sm leading-loose text-zinc-400">{part.description}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {(part.features ?? []).map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-zinc-300">
                  <span className="mt-1 text-mint">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* جعبه‌ی خرید */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="kicker">
            <span dir="ltr">{part.brandName}</span> · کد <span dir="ltr">{part.sku}</span>
          </p>
          <h1 className="display mt-2 text-3xl text-white sm:text-4xl">{part.name}</h1>
          <p className="mt-3 text-sm text-zinc-400">{part.subtitle}</p>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Stars rating={part.rating} size="md" showValue />
              <Link href="#reviews" className="link-quiet text-xs">
                {formatNumber(part.reviewCount)} نظر
              </Link>
            </div>
            <span className="chip bg-surface-2 text-zinc-300">{part.position}</span>
          </div>

          <div className="card mt-6 p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                {part.compareAtCents ? (
                  <p className="mono text-sm text-zinc-600 line-through">
                    {formatMoney(part.compareAtCents)}
                  </p>
                ) : null}
                <p className="mono text-4xl font-bold text-white">{formatMoney(part.priceCents)}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  {part.warrantyMonths} ماه ضمانت · بدون احتساب مالیات
                </p>
              </div>
              <div className="text-end">
                <p
                  className={`mono text-xs font-bold ${
                    part.stock === 0 ? "text-accent" : part.stock <= 12 ? "text-amber-glow" : "text-mint"
                  }`}
                >
                  {stockLabel(part.stock)}
                </p>
                <p className="kicker mt-1">تا ساعت ۱۶ امروز ارسال می‌شود</p>
              </div>
            </div>

            <div className="my-6 border-t border-white/5" />

            <AddToCartPanel
              partId={part.id}
              name={part.name}
              priceCents={part.priceCents}
              stock={part.stock}
            />

            <dl className="mt-6 grid grid-cols-2 gap-3 text-xs">
              {[
                {
                  label: "ارسال رایگان",
                  value: `سفارش بالای ${formatMoney(FREE_SHIPPING_THRESHOLD_CENTS)}`,
                },
                { label: "مرجوعی", value: "۳۶۵ روز، نصب‌نشده رایگان" },
                { label: "ارسال", value: "از ۳۸ شعبه، همان روز" },
                { label: "پشتیبانی", value: "کارشناس فنی، ۷ روز هفته" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-surface-2/60 p-3">
                  <dt className="kicker">{item.label}</dt>
                  <dd className="mt-1 leading-relaxed text-zinc-300">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {specs.length > 0 ? (
            <div className="card mt-6 overflow-hidden">
              <h2 className="display border-b border-white/5 px-6 py-4 text-sm text-white">مشخصات فنی</h2>
              <dl className="divide-y divide-white/5">
                {specs.map(([key, value]) => (
                  <div key={key} className="flex items-baseline justify-between gap-4 px-6 py-3">
                    <dt className="text-xs text-zinc-500">{key}</dt>
                    <dd className="mono text-end text-sm text-zinc-200">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>

      {/* تطبیق */}
      {fitment.length === 0 ? (
        <section className="shell">
          <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <p className="eyebrow">تطبیق خودرو</p>
              <h2 className="display mt-1 text-lg text-white">تجهیزات عمومی تعمیرگاه</h2>
              <p className="mt-2 max-w-2xl text-sm leading-loose text-zinc-400">
                این قطعه به یک خودروی خاص محدود نیست. ظرفیت نامی را با سنگین‌ترین محور یا مجموعه‌ای
                که بالا می‌برید مطابقت دهید و حداقل و حداکثر ارتفاع بالارفتن را در مشخصات فنی بالا
                بررسی کنید.
              </p>
            </div>
            {part.categorySlug === "jacks" ? (
              <Link href="/jacks/anatomy" className="btn-dark h-10 text-xs">
                ◈ ساختار یک جک را ببینید
              </Link>
            ) : null}
          </div>
        </section>
      ) : (
        <section className="shell">
          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-6 py-5">
              <div>
                <p className="eyebrow">تطبیق خودرو</p>
                <h2 className="display mt-1 text-lg text-white">
                  کاربردهای تأییدشده ({formatNumber(fitment.length)})
                </h2>
              </div>
              <Link href="/garage" className="btn-dark h-10 text-xs">
                بررسی برای خودروی من
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-white/5 text-start text-[11px] text-zinc-500">
                    <th className="px-6 py-3">سازنده</th>
                    <th className="px-6 py-3">مدل</th>
                    <th className="px-6 py-3">سال‌ها</th>
                    <th className="px-6 py-3">موتور</th>
                    <th className="px-6 py-3">توضیح</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {fitment.map((vehicle) => (
                    <tr key={vehicle.id} className="transition hover:bg-surface-2/40">
                      <td className="px-6 py-3 font-semibold text-white">{vehicle.make}</td>
                      <td className="px-6 py-3 text-zinc-300">{vehicle.model}</td>
                      <td className="mono px-6 py-3 text-zinc-400">
                        {formatNumber(vehicle.yearFrom)} تا {formatNumber(vehicle.yearTo)}
                      </td>
                      <td className="code px-6 py-3 text-zinc-400">{vehicle.engine}</td>
                      <td className="px-6 py-3 text-xs leading-loose text-zinc-500">{vehicle.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* نظرات */}
      <section id="reviews" className="shell mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">خریداران تأییدشده</p>
            <h2 className="display mt-1 text-2xl text-white sm:text-3xl">
              {formatNumber(part.reviewCount)} نظر · میانگین {part.rating} از ۵
            </h2>
          </div>
          <ReviewForm partId={part.id} slug={part.slug} />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {reviewList.length === 0 ? (
            <p className="text-sm text-zinc-500">
              هنوز نظری برای این کد کالا نوشته نشده است. اولین نفر باشید.
            </p>
          ) : (
            reviewList.map((review) => (
              <article key={review.id} className="card p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-3 text-sm font-bold text-zinc-300">
                      {review.author.slice(0, 2)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">{review.author}</p>
                      <p className="kicker">{formatDate(review.createdAt)} · خرید تأییدشده</p>
                    </div>
                  </div>
                  <Stars rating={review.rating} />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">{review.title}</h3>
                <p className="mt-2 text-sm leading-loose text-zinc-400">{review.body}</p>
              </article>
            ))
          )}
        </div>
      </section>

      {/* قطعات مرتبط */}
      {related.length > 0 ? (
        <section className="shell mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">همان گروه</p>
              <h2 className="display mt-1 text-2xl text-white sm:text-3xl">
                معمولاً همراه همین قطعه نصب می‌شوند
              </h2>
            </div>
            <Link href={`/catalog?category=${part.categorySlug}`} className="btn-dark">
              همه‌ی {part.categoryName} ←
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <PartCard key={item.id} part={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
