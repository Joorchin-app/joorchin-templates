import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, CalendarDays, Clock, Mail, PenLine, Tag, User } from "lucide-react";
import { cn } from "@/utils/cn";
import { toFa } from "@/lib/format";
import { useScrollProgress } from "@/lib/motion";
import { ROUTES } from "@/lib/nav";
import { ARTICLES, type Article } from "@/data/editorial";
import { IMG } from "@/data/catalog";
import { ActionLink, Chip, Img, MaskedHeading, PageHero, Reveal, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";

const CATEGORIES = ["همه", "راهنمای خرید", "مقایسه فنی", "آموزش نصب", "نگهداری"] as const;

/* ================================ blog list ================================ */

export default function Blog() {
  const navigate = useNavigate();
  const { pushToast } = useShop();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("همه");
  const featured = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];

  const list = useMemo(() => ARTICLES.filter((a) => cat === "همه" || a.category === cat), [cat]);

  return (
    <>
      <PageHero
        index="07"
        kicker="Imen industry magazine"
        title={["مجله ایمن", <span key="y" className="text-brand-yellow">تجربه ۱,۵۰۰ پروژه</span>]}
        lead="راهنمای خرید، مقایسه فناوری و آموزش نصب؛ بدون تبلیغ، با عدد و معیار. هر مقاله توسط تیم فنی ایمن صنعت نوشته و به‌روزرسانی شده است."
        bullets={[
          { k: "ARTICLES", v: `${toFa(ARTICLES.length)} مقاله` },
          { k: "UPDATED", v: "خرداد ۱۴۰۴" },
          { k: "AUTHORS", v: "تیم فنی" },
          { k: "READ", v: "۳ تا ۶ دقیقه" },
        ]}
        image={IMG.controlRoom}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* featured */}
          <Reveal>
            <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-brand-light lg:grid-cols-12">
              <div className="relative h-64 overflow-hidden lg:col-span-6 lg:h-full">
                <Img src={featured.image} alt={featured.title} fallbackText="FEATURED" className="ken-burns h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite/70 to-transparent lg:bg-gradient-to-l" />
                <span className="absolute top-4 right-4 rounded-md bg-brand-yellow px-2.5 py-1 text-[11px] font-black text-brand-graphite">مقاله ویژه</span>
              </div>
              <div className="flex flex-col justify-between p-6 lg:col-span-6 lg:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-brand-steel">
                    <span className="flex items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-brand-yellow" /> {featured.category}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brand-yellow" /> {featured.readTime}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-brand-yellow" /> {featured.date}
                    </span>
                  </div>
                  <MaskedHeading lines={[featured.title]} className="mt-4 text-xl font-black text-brand-graphite sm:text-3xl" />
                  <p className="mt-4 text-sm leading-7 text-brand-steel">{featured.excerpt}</p>
                  <ul className="mt-5 space-y-2 text-xs text-brand-graphite">
                    {featured.keyPoints.map((k) => (
                      <li key={k} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" /> {k}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <ActionLink onClick={() => navigate(`${ROUTES.blog}/${featured.slug}`)}>مطالعه کامل مقاله</ActionLink>
                </div>
              </div>
            </article>
          </Reveal>

          {/* filters */}
          <div className="mt-14 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={cn(
                    "rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm",
                    cat === c ? "bg-brand-graphite text-brand-yellow" : "bg-brand-light text-brand-graphite hover:bg-gray-200",
                  )}
                >
                  {c}
                  <span className="mr-1.5 text-[10px] opacity-70">
                    {toFa(c === "همه" ? ARTICLES.length : ARTICLES.filter((a) => a.category === c).length)}
                  </span>
                </button>
              ))}
            </div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-brand-steel uppercase" dir="ltr">
              {list.length} results
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 80}>
                <button
                  onClick={() => navigate(`${ROUTES.blog}/${a.slug}`)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-right transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-industrial"
                >
                  <div className="relative h-44 overflow-hidden">
                    <span className="absolute top-3 right-3 z-10 rounded-md bg-brand-graphite/85 px-2.5 py-1 text-[11px] font-bold text-brand-yellow backdrop-blur">
                      {a.category}
                    </span>
                    <Img src={a.image} alt={a.title} fallbackText="IMEN MAG" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="mb-2 flex items-center gap-3 text-[11px] text-brand-steel">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {a.readTime}
                        </span>
                        <span>·</span>
                        <span>{a.date}</span>
                      </div>
                      <h3 className="text-base leading-7 font-extrabold text-brand-graphite">{a.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-brand-steel">{a.excerpt}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-graphite">
                      مطالعه مقاله
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* newsletter */}
      <section className="bg-brand-graphite py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <SectionKicker tone="light">خبرنامه فنی مجله ایمن</SectionKicker>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">هر ماه، یک راهنمای تازه درباره نظارت تصویری</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">تست تجهیزات جدید، تغییر قیمت‌ها و نکات اجرایی — بدون اسپم، قابل لغو.</p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.elements.namedItem("mail") as HTMLInputElement;
                if (!input.value.includes("@")) {
                  pushToast("ایمیل معتبر وارد کنید.", "warn");
                    return;
                }
                pushToast("عضویت شما ثبت شد؛ شماره نسخه آینده ارسال می‌شود.", "success");
                input.value = "";
              }}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-brand-surface p-2"
            >
              <Mail className="mr-2 h-4 w-4 shrink-0 text-brand-yellow" />
              <input
                name="mail"
                dir="ltr"
                placeholder="your@email.com"
                className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none"
              />
              <button type="submit" className="shrink-0 rounded-xl bg-brand-yellow px-4 py-2.5 text-xs font-black text-brand-graphite transition hover:bg-brand-yellow-hover">
                عضویت
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ============================== article page ============================== */

export function ArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const progress = useScrollProgress();
  const article = ARTICLES.find((a) => a.slug === slug);
  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  if (!article) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-xl px-6 text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-brand-steel uppercase" dir="ltr">404 / ARTICLE</p>
          <h1 className="mt-3 text-2xl font-black text-brand-graphite">این مقاله پیدا نشد</h1>
          <div className="mt-6 flex justify-center">
            <ActionLink onClick={() => navigate(ROUTES.blog)}>بازگشت به مجله ایمن</ActionLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="sticky top-[118px] z-30 h-0.5 w-full bg-transparent">
        <div className="h-full bg-brand-yellow transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </div>

      <section className="bg-arch-grid relative overflow-hidden pt-10 pb-14 text-white lg:pt-14">
        <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <button onClick={() => navigate(ROUTES.blog)} className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-brand-yellow uppercase" dir="ltr">
            <ArrowLeft className="h-3.5 w-3.5 rotate-180" /> BACK TO MAGAZINE
          </button>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] text-gray-400">
            <Chip>{article.category}</Chip>
            <span className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-brand-yellow" /> {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-yellow" /> {article.readTime}
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-brand-yellow" /> {article.date}
            </span>
          </div>
          <MaskedHeading lines={splitTitle(article.title)} className="mt-5 text-3xl leading-[1.25] font-black sm:text-4xl" />
        </div>
        <div className="relative z-10 mx-auto mt-8 max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Img src={article.image} alt={article.title} fallbackText="ARTICLE" className="ken-burns h-56 w-full object-cover sm:h-80" />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="lg:col-span-4">
            <div className="sticky top-32 space-y-5">
              <div className="rounded-2xl border border-brand-yellow bg-brand-yellow/5 p-5">
                <h3 className="flex items-center gap-2 text-sm font-black text-brand-graphite">
                  <BookOpen className="h-4 w-4 text-brand-yellow" /> خلاصه در سه نکته
                </h3>
                <ul className="mt-4 space-y-3 text-xs leading-6 text-brand-graphite">
                  {article.keyPoints.map((k, i) => (
                    <li key={k} className="flex gap-2.5">
                      <span className="font-mono text-[11px] font-black text-brand-yellow" dir="ltr">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
              <nav className="rounded-2xl border border-gray-200 bg-white p-5">
                <p className="mb-3 font-mono text-[10px] tracking-[0.16em] text-brand-steel uppercase" dir="ltr">
                  CONTENTS
                </p>
                <ol className="space-y-2 text-xs">
                  {article.body.map((b, i) => (
                    <li key={b.h}>
                      <a
                        href={`#s-${i}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(`s-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className="flex items-start gap-2 text-brand-steel transition hover:text-brand-graphite"
                      >
                        <PenLine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-yellow" /> {b.h}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="rounded-2xl bg-brand-graphite p-5 text-white">
                <p className="text-sm font-bold">نمی‌دانید برای محیط شما چه تجهیزاتی لازم است؟</p>
                <p className="mt-2 text-xs leading-6 text-gray-400">کارشناس ما رایگان بازدید می‌کند و برآورد مکتوب می‌دهد.</p>
                <div className="mt-4">
                  <ActionLink onClick={() => navigate(ROUTES.consultation)}>درخواست مشاوره</ActionLink>
                </div>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-8">
            <p className="text-base leading-9 text-brand-graphite">{article.excerpt}</p>
            <div className="mt-10 space-y-10">
              {article.body.map((b, i) => (
                <Reveal key={b.h} delay={i * 40}>
                  <section id={`s-${i}`} className="scroll-mt-36 border-r-2 border-brand-yellow/70 pr-5">
                    <h2 className="text-lg font-black text-brand-graphite sm:text-xl">{b.h}</h2>
                    <p className="mt-3 text-sm leading-8 text-brand-steel">{b.p}</p>
                  </section>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-brand-light">
              <Img src={IMG.controlDesk} alt="اتاق پایش" fallbackText="MONITORING" className="h-48 w-full object-cover" />
              <div className="p-5">
                <p className="text-sm font-bold text-brand-graphite">اجرای این مطلب را به تیم ایمن صنعت بسپارید</p>
                <p className="mt-1.5 text-xs leading-6 text-brand-steel">
                  بازدید رایگان، طراحی نقشه، نصب استاندارد و ۳۶ ماه گارانتی تعویض؛ در ۳۱ شهر سراسر کشور.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <ActionLink onClick={() => navigate(ROUTES.packages)}>مشاهده پکیج‌ها</ActionLink>
                  <ActionLink variant="outline" onClick={() => navigate(ROUTES.products)}>
                    کاتالوگ محصولات
                  </ActionLink>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-brand-light py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-xl font-black text-brand-graphite">مقالات مرتبط</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <Link
                  to={`${ROUTES.blog}/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:border-brand-yellow hover:shadow-industrial"
                >
                  <div className="h-36 overflow-hidden">
                    <Img src={a.image} alt={a.title} fallbackText="RELATED" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="text-[11px] font-bold text-brand-yellow-hover">{a.category}</span>
                      <h3 className="mt-1.5 text-sm leading-6 font-extrabold text-brand-graphite">{a.title}</h3>
                    </div>
                    <span className="mt-3 text-[11px] text-brand-steel">{a.readTime} مطالعه</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function splitTitle(title: string) {
  const words = title.split(" ");
  if (words.length <= 5) return [title];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export type { Article };
