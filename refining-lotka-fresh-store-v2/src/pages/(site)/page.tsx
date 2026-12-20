import { photo } from "@/lib/images";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Quote,
  Scissors,
  Store,
  Truck,
} from "lucide-react";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { useStore } from "@/lib/content";
import { faThousands } from "@/lib/format";

type Hero = {
  eyebrow: string;
  title: string;
  body: string;
  ctaPrimary: string;
  ctaSecondary: string;
  image: string;
  stats: { value: string; label: string }[];
};
type HomeBlocks = {
  categoriesTitle: string;
  categoriesBody: string;
  featuredTitle: string;
  featuredBody: string;
  servicesTitle: string;
  quote: string;
  quoteBy: string;
};
type Promo = {
  eyebrow: string;
  title: string;
  body: string;
  price: number;
  image: string;
  cta: string;
};
type ServiceItem = { key: string; title: string; body: string; icon: string };
type Testimonial = { name: string; city: string; text: string };
type About = { title: string; body: string; image: string; points: string[] };

const ICONS: Record<string, typeof Truck> = {
  truck: Truck,
  scissors: Scissors,
  store: Store,
  badge: BadgeCheck,
};

export default function HomePage() {
  const { site, categories, products, readContent } = useStore();
  const hero = readContent<Hero>("hero");
  const home = readContent<HomeBlocks>("home");
  const promo = readContent<Promo>("promo");
  const about = readContent<About>("about");
  const services = readContent<ServiceItem[]>("services");
  const testimonials = readContent<Testimonial[]>("testimonials");
  const featured = products.filter(product => product.featured);
  const allFeatured = (featured.length ? featured : products).slice(0, 6);

  return (
    <>
      {/* ── Hero: full-bleed plane + paper card breaking the grid edge ──── */}
      <section className="relative">
        <div className="relative h-[clamp(400px,70svh,720px)] w-full overflow-hidden bg-pine">
          <img
            src={photo(hero.image)}
            alt=""
            aria-hidden
            width={1672}
            height={941}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-ink/75 via-ink/30 to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-paper/95 to-transparent" />

          <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-between px-4 pb-28 pt-8">
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow max-w-xs text-kraft/85">{hero.eyebrow}</p>
              <p className="hidden max-w-[15rem] text-left text-[0.78rem] leading-6 text-kraft/75 sm:block">
                {site.city} · {site.hours}
              </p>
            </div>
            <div className="hidden gap-6 sm:flex">
              {hero.stats.map((s) => (
                <div
                  key={s.label}
                  className="border-r-2 border-persimmon pr-3 text-kraft"
                >
                  <div className="font-display text-2xl leading-none">{s.value}</div>
                  <div className="mt-1.5 max-w-[9rem] text-[0.7rem] leading-5 text-kraft/70">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto -mt-20 max-w-[1400px] px-4 sm:-mt-24">
          <Reveal className="max-w-3xl border-4 border-pine bg-paper p-6 shadow-[10px_10px_0_rgba(15,59,51,0.22)] sm:p-9">
            <h1 className="font-display text-[clamp(1.75rem,4.4vw,3.15rem)] leading-[1.22] text-pine">
              {hero.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[0.97rem] leading-8 text-ink-soft">
              {hero.body}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/products" className="btn-solid">
                {hero.ctaPrimary}
                <ArrowLeft size={17} />
              </Link>
              <Link to="/services" className="btn-outline">
                {hero.ctaSecondary}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Categories ─────────────────────────────────────────────────── */}
      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:mt-24">
        <SectionHead
          index="۰۱"
          eyebrow="دسته‌بندی"
          title={home.categoriesTitle}
          body={home.categoriesBody}
          action={
            <Link
              to="/products"
              className="group inline-flex min-h-11 items-center gap-1.5 py-1 text-sm font-bold text-persimmon-deep hover:underline"
            >
              همهٔ محصولات
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            </Link>
          }
        />

        <Reveal className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              to={`/products?cat=${c.id}`}
              className={`group relative overflow-hidden border border-kraft-line bg-paper ${
                i === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden bg-kraft-deep ${
                  i === 0 ? "aspect-[16/9] lg:aspect-[2.3/1]" : "aspect-[3/2]"
                }`}
              >
                <img
                  src={photo(c.image)}
                  alt={c.name}
                  width={411}
                  height={398}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <span
                  className="absolute right-0 top-0 h-1.5 w-16"
                  style={{ background: c.hue }}
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <div>
                  <h3 className="font-display text-xl text-white">{c.name}</h3>
                  <p className="mt-1 line-clamp-1 text-[0.8rem] text-kraft/80">
                    {c.tagline}
                  </p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center border border-kraft/50 bg-kraft/15 text-kraft backdrop-blur transition-colors group-hover:bg-persimmon group-hover:border-persimmon">
                  <ArrowLeft size={16} />
                </span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ── Featured products ──────────────────────────────────────────── */}
      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:mt-24">
        <SectionHead
          index="۰۲"
          eyebrow="پیشخوان امروز"
          title={home.featuredTitle}
          body={home.featuredBody}
          action={
            <Link
              to="/products"
              className="group inline-flex min-h-11 items-center gap-1.5 py-1 text-sm font-bold text-persimmon-deep hover:underline"
            >
              مشاهدهٔ همه
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            </Link>
          }
        />

        {allFeatured.length === 0 ? (
          <div className="mt-8 border border-dashed border-kraft-line bg-kraft/50 px-6 py-14 text-center">
            <p className="font-display text-xl text-pine">بار امروز هنوز نرسیده</p>
            <p className="mt-2 text-sm text-ink-soft">
              محصولی ثبت نشده است؛ به‌زودی پیشخوان پر می‌شود.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allFeatured.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i * 0.06, 0.3)}>
                <ProductCard product={p} currency={site.currency} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* ── Promo band ─────────────────────────────────────────────────── */}
      <section className="paper-grain mt-16 border-y-4 border-pine bg-pine text-kraft sm:mt-24">
        <div className="mx-auto grid max-w-[1400px] items-stretch gap-0 md:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-10">
            <span className="eyebrow text-persimmon-light">{promo.eyebrow}</span>
            <h2 className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.3] text-white">
              {promo.title}
            </h2>
            <p className="mt-4 max-w-md text-[0.95rem] leading-8 text-kraft/75">
              {promo.body}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <div className="price-tag !bg-pine !text-kraft !border-kraft">
                <span className="num text-xl font-black text-kraft">
                  {faThousands(promo.price)}
                </span>
                <span className="text-[0.68rem] font-bold text-kraft/70">
                  {site.currency}
                </span>
              </div>
              <Link to="/products" className="btn-solid">
                {promo.cta}
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden">
            <img
              src={photo(promo.image)}
              alt={promo.title}
              width={411}
              height={398}
              sizes="(min-width: 768px) 50vw, 100vw"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-pine/25 mix-blend-multiply" />
          </div>
        </div>
      </section>

      {/* ── About ──────────────────────────────────────────────────────── */}
      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:mt-24">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="absolute -inset-2 border-2 border-kraft-line sm:-inset-3" aria-hidden />
              <div className="relative aspect-[4/3] overflow-hidden bg-kraft-deep">
                <img
                  src={photo(about.image)}
                  alt={about.title}
                  width={411}
                  height={398}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="stamp absolute -bottom-4 right-6 !bg-persimmon !text-white">
                {site.city} · از ۱۳۸۹
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <span className="eyebrow text-persimmon">دربارهٔ لوتکا</span>
            <h2 className="mt-3 font-display text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[1.3] text-pine">
              {about.title}
            </h2>
            <p className="mt-4 text-[0.97rem] leading-8 text-ink-soft">{about.body}</p>
            <ul className="mt-6 grid gap-2.5">
              {(about.points ?? []).map((p) => (
                <li
                  key={p}
                  className="flex gap-3 border-r-2 border-persimmon pr-3 text-[0.9rem] leading-7 text-ink-soft"
                >
                  {p}
                </li>
              ))}
            </ul>
            <Link to="/gallery" className="btn-outline mt-7">
              دیدن گالری
              <ArrowLeft size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Quote + services ───────────────────────────────────────────── */}
      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="relative border border-kraft-line bg-kraft/60 p-7 rule-paper">
              <Quote size={34} className="text-persimmon" />
              <blockquote className="mt-4 font-display text-[clamp(1.2rem,2.2vw,1.7rem)] leading-[1.75] text-pine">
                {home.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-kraft-line pt-4 text-sm font-bold text-ink-soft">
                {home.quoteBy}
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHead index="۰۳" eyebrow="خدمات" title={home.servicesTitle} />
            <ul className="mt-7">
              {(services ?? []).map((s, i) => {
                const Icon = ICONS[s.icon] ?? Award;
                return (
                  <Reveal as="li" key={s.key ?? i} delay={i * 0.05} className="group flex gap-4 border-t border-kraft-line py-5 last:border-b">
                      <span className="num w-8 shrink-0 pt-1 text-lg text-sage">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="grid h-11 w-11 shrink-0 place-items-center border-2 border-pine text-pine transition-colors group-hover:bg-persimmon group-hover:text-white">
                        <Icon size={20} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg text-pine">{s.title}</h3>
                        <p className="mt-1.5 text-[0.9rem] leading-7 text-ink-soft">
                          {s.body}
                        </p>
                      </div>
                  </Reveal>
                );
              })}
            </ul>
            <div className="mt-7">
              <Link to="/services" className="btn-outline">
                توضیح کامل خدمات
                <ArrowLeft size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────────────── */}
      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:mt-24">
        <SectionHead index="۰۴" eyebrow="مشتریان" title="از زبان همسایه‌ها" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {(testimonials ?? []).map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <figure className="flex h-full flex-col border border-kraft-line bg-kraft/50 p-6">
                <div className="flex gap-0.5 text-persimmon" role="img" aria-label="پنج ستاره">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <span key={n} aria-hidden>
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.92rem] leading-8 text-ink-soft">
                  {t.text}
                </blockquote>
                <figcaption className="mt-5 border-t border-kraft-line pt-4">
                  <span className="block font-display text-pine">{t.name}</span>
                  <span className="eyebrow mt-1 block text-ink-faint">{t.city}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────────────────── */}
      <section className="mx-auto mt-16 max-w-[1400px] px-4 sm:mt-24">
        <Reveal className="flex flex-col items-start justify-between gap-6 border-4 border-pine bg-persimmon p-7 text-white sm:p-10 md:flex-row md:items-center">
          <div>
            <span className="eyebrow text-white/75">سفارش تلفنی</span>
            <p className="mt-3 max-w-xl font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-[1.35]">
              اگر چیزی روی پیشخوان نبود، زنگ بزنید؛ همان روز برایتان تهیه می‌کنیم.
            </p>
            <p className="mt-3 text-sm text-white/85" dir="ltr">
              {site.phone}
            </p>
          </div>
          <a href={`tel:${site.phoneHref}`} className="btn-outline !border-white !text-white hover:!bg-white hover:!text-persimmon-deep">
            تماس با پیشخوان
          </a>
        </Reveal>
      </section>
    </>
  );
}
