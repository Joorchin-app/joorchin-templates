import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ErrorState, SectionLabel } from "@/components/States";
import { faInt, faNum } from "@/lib/format";
import { getContent, getSettings, listCategories, listProducts } from "@/lib/store";
import type { Category, ContentMap, Product } from "@/lib/types";

export const dynamic = "force-dynamic";
export const revalidate = false;

function parseItems<T>(raw: unknown): T[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw) as T[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function Stamp({ text }: { text: string }) {
  return (
    <svg
      viewBox="0 0 132 132"
      className="animate-stamp h-28 w-28 md:h-36 md:w-36"
      aria-hidden="true"
    >
      <defs>
        <path
          id="lotka-stamp"
          d="M66,66 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0"
          fill="none"
        />
      </defs>
      <circle cx="66" cy="66" r="63" fill="var(--color-ice)" opacity="0.92" />
      <circle cx="66" cy="66" r="57" fill="none" stroke="var(--color-deep)" strokeWidth="0.8" />
      <text
        fill="var(--color-deep)"
        fontSize="11.5"
        fontFamily="Estedad, sans-serif"
        fontWeight="700"
        letterSpacing="1"
      >
        <textPath href="#lotka-stamp" startOffset="0">
          {text}
        </textPath>
      </text>
      <circle cx="66" cy="66" r="26" fill="var(--color-deep)" />
      <text
        x="66"
        y="71"
        textAnchor="middle"
        fill="var(--color-ice)"
        fontSize="15"
        fontFamily="Estedad, sans-serif"
        fontWeight="700"
      >
        تازه
      </text>
    </svg>
  );
}

function Ticker({ text }: { text: string }) {
  const repeated = Array.from({ length: 6 }, () => text).join("  ★  ");
  return (
    <div className="overflow-hidden border-y border-deep/30 bg-deep py-3 text-ice">
      <div className="animate-ticker flex w-max gap-8 whitespace-nowrap font-heading text-sm tracking-widest">
        <span>{repeated}</span>
        <span aria-hidden="true">{repeated}</span>
      </div>
    </div>
  );
}

export default async function HomePage() {
  let content: ContentMap = {};
  let categories: Category[] = [];
  let products: Product[] = [];
  let settings: Record<string, unknown> = {};
  let failure = "";

  try {
    [content, categories, products, settings] = await Promise.all([
      getContent(),
      listCategories(true),
      listProducts({ limit: 40 }, true),
      getSettings(),
    ]);
  } catch (err) {
    failure = err instanceof Error ? err.message : "ارتباط با پایگاه‌داده برقرار نشد.";
  }

  if (failure) {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl px-5 py-24">
          <ErrorState
            title="محتوای سایت بارگذاری نشد"
            message={failure}
          />
        </main>
        <SiteFooter />
      </>
    );
  }

  const hero = content.hero;
  const about = content.about;
  const delivery = content.delivery;
  const kitchen = content.kitchen;
  const gallery = content.gallery;
  const testimonials = parseItems<{ name: string; role: string; text: string }>(
    content.testimonials?.meta.items,
  );
  const faqs = parseItems<{ q: string; a: string }>(content.faq?.meta.items);
  const general = (settings.general ?? {}) as Record<string, string | number>;
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const grid = featured.length > 0 ? featured : products.slice(0, 8);
  const stats = [
    { value: about?.meta.stat1 ?? "۲۰ سال", label: about?.meta.stat1Label ?? "در لاهیجان" },
    { value: about?.meta.stat2 ?? "۶ صبح", label: about?.meta.stat2Label ?? "روی یخ" },
    { value: about?.meta.stat3 ?? "۱۸", label: about?.meta.stat3Label ?? "آخرین ساعت سفارش" },
  ];

  return (
    <>
      <SiteHeader />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pt-10 pb-16 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-6 lg:pt-16 lg:pb-24">
            <div className="relative z-10">
              <Reveal>
                <p className="flex items-center gap-3">
                  <span className="h-px w-10 bg-clay" />
                  <span className="eyebrow text-clay">{hero?.subtitle ?? "صید و کشتار امروز"}</span>
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="mt-5 text-[clamp(2.6rem,8vw,5.4rem)] font-bold leading-[1.02] tracking-tight">
                  <span className="block text-ink">{hero?.title ?? "تازه از دل خزر"}</span>
                  <span className="mt-2 block text-deep">
                    {hero?.meta.ctaSecondary ?? "تا درِ خانه"}
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
                  {hero?.body}
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href={hero?.link ?? "/products"}
                    className="group flex items-center gap-2 rounded-full bg-deep px-7 py-3.5 text-[0.95rem] font-bold text-ice transition hover:bg-ink"
                  >
                    {hero?.meta.ctaPrimary ?? "دیدن محصولات"}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-x-1"
                    >
                      <path
                        d="M19 12H5M11 6l-6 6 6 6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-full border border-deep px-7 py-3.5 text-[0.95rem] font-bold text-deep transition hover:bg-deep hover:text-ice"
                  >
                    {hero?.meta.ctaSecondary ?? "تماس با پشتیبانی"}
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
                  <div>
                    <dt className="eyebrow">محصول امروز</dt>
                    <dd className="num mt-1 font-heading text-2xl font-bold text-ink">
                      {faNum(products.length)}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">دسته‌بندی</dt>
                    <dd className="num mt-1 font-heading text-2xl font-bold text-ink">
                      {faNum(categories.length)}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">ارسال</dt>
                    <dd className="mt-1 font-heading text-2xl font-bold text-ink">
                      {Number(general.freeDeliveryOver ?? 0) > 0
                        ? "رایگان"
                        : "روی یخ"}
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-ice-deep shadow-[0_30px_70px_-40px_rgba(20,32,28,0.65)]">
                <div className="aspect-[4/5] w-full sm:aspect-[16/11] lg:aspect-[4/5]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hero?.image || "/images/hero.jpg"}
                    alt="صید امروز دریای خزر روی یخ"
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <p
                  className="absolute bottom-4 right-4 font-heading text-[0.78rem] tracking-widest text-ice/95"
                  style={{ writingMode: "vertical-rl" }}
                >
                  {hero?.meta.place ?? "لاهیجان · دریای خزر"}
                </p>
              </div>

              <div className="absolute -top-6 -right-4 lg:-left-10 lg:right-auto">
                <Stamp text={hero?.meta.badge ?? "تازه هر روز ★ لوتکا ★"} />
              </div>
            </div>
          </div>
        </section>

        {hero?.meta.note ? (
          <div className="mx-auto max-w-6xl px-5">
            <p className="rounded-2xl border border-line bg-paper px-5 py-4 text-center text-sm text-ink-soft">
              {hero.meta.note}
            </p>
          </div>
        ) : null}

        {/* ── Ticker ───────────────────────────────────────── */}
        <div className="mt-10">
          <Ticker text={hero?.meta.badge ?? "تازه هر روز ★ لوتکا"} />
        </div>

        {/* ── Categories ───────────────────────────────────── */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel index="۰۱">پیشخوانِ امروز</SectionLabel>
              <h2 className="mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
                پنج دسته، همه روی یخ
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-bold text-deep transition hover:text-ink hover:underline underline-offset-4"
            >
              همهٔ {faNum(products.length)} محصول ←
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((cat, i) => (
              <Reveal key={cat.slug} delay={i * 0.05}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="group relative block overflow-hidden rounded-xl bg-ice-deep"
                >
                  <div className="aspect-[3/4] w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div
                    className="absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-90"
                    style={{
                      background: `linear-gradient(to top, ${cat.hue} 8%, ${cat.hue}00 62%)`,
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <h3 className="font-heading text-lg font-bold">{cat.name}</h3>
                    <p className="mt-1 line-clamp-2 text-[0.78rem] leading-relaxed text-white/85">
                      {cat.tagline}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Featured products ────────────────────────────── */}
        <section className="border-y border-line bg-paper/70">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionLabel index="۰۲">انتخابِ امروز</SectionLabel>
                <h2 className="mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
                  چیزهایی که زودتر تمام می‌شوند
                </h2>
              </div>
              <Link
                href="/products"
                className="text-sm font-bold text-deep transition hover:text-ink hover:underline underline-offset-4"
              >
                فهرست کامل ←
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {grid.map((product, i) => (
                <Reveal key={product.slug} delay={(i % 4) * 0.05}>
                  <ProductCard
                    product={product}
                    category={categories.find((c) => c.slug === product.categorySlug)}
                    priority={i < 4}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── About ────────────────────────────────────────── */}
        <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal>
              <div className="overflow-hidden rounded-[1.5rem] bg-ice-deep">
                <div className="aspect-[4/3] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={about?.image || "/images/gallery-shop.jpg"}
                    alt="پیشخوان لوتکا در لاهیجان"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <SectionLabel index="۰۳">دربارهٔ لوتکا</SectionLabel>
              <h2 className="mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
                {about?.title ?? "یک پیشخوان، پنج دسته، یک قول"}
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">{about?.body}</p>

              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="num font-heading text-2xl font-bold text-deep">{s.value}</dt>
                    <dd className="mt-1 text-[0.8rem] text-ink-soft">{s.label}</dd>
                  </div>
                ))}
              </dl>

              <Link
                href="/faq"
                className="mt-8 inline-block text-sm font-bold text-deep underline decoration-clay decoration-2 underline-offset-4 transition hover:text-ink"
              >
                پرسش‌های پرتکرار ←
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── Delivery band ────────────────────────────────── */}
        <section className="relative overflow-hidden bg-ink text-ice">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={delivery?.image || "/images/gallery-courier.jpg"}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/40" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-5 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow text-clay">{delivery?.subtitle ?? "تا درِ خانه، با یخ"}</p>
              <h2 className="mt-4 max-w-xl text-[clamp(1.8rem,4.4vw,3rem)] font-bold leading-tight">
                {delivery?.title ?? "بگذارید تازه‌اش را بفرستیم"}
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed text-ice/80">{delivery?.body}</p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="text-sm text-ice/70">{delivery?.meta.note}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={delivery?.link ?? "/products"}
                  className="rounded-full bg-ice px-7 py-3.5 text-[0.95rem] font-bold text-ink transition hover:bg-white"
                >
                  {delivery?.meta.cta ?? "سفارش بدهید"}
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-ice/40 px-7 py-3.5 text-[0.95rem] font-bold text-ice transition hover:border-ice"
                >
                  هماهنگی تلفنی
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────────────── */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 md:py-24">
          <SectionLabel index="۰۴">سه قدم هر سفارش</SectionLabel>
          <h2 className="mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
            {gallery?.title ?? "از پیشخوان تا درِ خانه"}
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">{gallery?.body}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n, i) => {
              const src = gallery?.meta[`image${n}`];
              const caption = gallery?.meta[`image${n}Caption`];
              if (!src) return null;
              return (
                <Reveal key={n} delay={i * 0.08}>
                  <figure className="group overflow-hidden rounded-xl bg-ice-deep">
                    <div className="aspect-[4/3] w-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={caption ?? ""}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="flex items-baseline gap-2 px-4 py-3 text-sm">
                      <span className="num font-heading font-bold text-clay">{faNum(i + 1)}</span>
                      <span className="text-ink-soft">{caption}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ── Testimonials ─────────────────────────────────── */}
        {testimonials.length > 0 ? (
          <section className="border-y border-line bg-paper/70">
            <div className="mx-auto w-full max-w-6xl px-5 py-16 md:py-20">
              <SectionLabel index="۰۵">مشتری‌ها</SectionLabel>
              <h2 className="mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
                {content.testimonials?.title ?? "مشتری‌ها چه می‌گویند"}
              </h2>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {testimonials.map((t, i) => (
                  <Reveal key={t.name} delay={i * 0.07}>
                    <blockquote className="flex h-full flex-col rounded-xl border border-line bg-ice/70 p-6">
                      <span
                        aria-hidden="true"
                        className="font-heading text-4xl leading-none text-clay"
                      >
                        «
                      </span>
                      <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink">
                        {t.text}
                      </p>
                      <footer className="mt-5 border-t border-line pt-4">
                        <p className="font-heading text-sm font-bold">{t.name}</p>
                        <p className="text-[0.78rem] text-ink-soft">{t.role}</p>
                      </footer>
                    </blockquote>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {/* ── FAQ preview ──────────────────────────────────── */}
        {faqs.length > 0 ? (
          <section className="mx-auto w-full max-w-3xl px-5 py-16 md:py-20">
            <SectionLabel index="۰۶">پیش از سفارش</SectionLabel>
            <h2 className="mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold">
              {content.faq?.title ?? "پرسش‌های پرتکرار"}
            </h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {faqs.slice(0, 3).map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="font-heading font-bold">{f.q}</dt>
                  <dd className="mt-2 text-[0.93rem] leading-relaxed text-ink-soft">{f.a}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/faq"
              className="mt-6 inline-block text-sm font-bold text-deep underline decoration-clay decoration-2 underline-offset-4"
            >
              همهٔ پرسش‌ها ←
            </Link>
          </section>
        ) : null}

        {/* ── Kitchen CTA ──────────────────────────────────── */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-4">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-deep text-ice">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 md:p-12">
                <p className="eyebrow text-ice/70">{kitchen?.subtitle}</p>
                <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-bold">
                  {kitchen?.title ?? "آشپزخانهٔ لوتکا"}
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-ice/80">{kitchen?.body}</p>
                <Link
                  href={kitchen?.link ?? "/contact"}
                  className="mt-7 inline-block rounded-full bg-ice px-7 py-3.5 text-[0.95rem] font-bold text-ink transition hover:bg-white"
                >
                  {kitchen?.meta.cta ?? "سفارش سفارشی"}
                </Link>
              </div>
              <div className="min-h-[16rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={kitchen?.image || "/images/cta-kitchen.jpg"}
                  alt="آشپزخانهٔ لوتکا"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
