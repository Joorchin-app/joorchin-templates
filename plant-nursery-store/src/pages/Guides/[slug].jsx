import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Clock3 } from "lucide-react";
import { EmptyState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { GUIDES } from "@/lib/nursery-content";
import { image } from "@/lib/images";
import { faNum } from "@/lib/nursery-ui";
import { ArticleSeo, BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

export default function GuideDetail() {
  const { slug } = useParams();
  const guide = GUIDES.find((item) => item.slug === slug);

  if (!guide) {
    return (
      <>
        <SeoHead
          title="این راهنما پیدا نشد | جوانه‌زار"
          description="راهنمایی که دنبالش بودید پیدا نشد؛ فهرست راهنماهای نگهداری گیاهان جوانه‌زار را ببینید."
        />
        <section className="container-max px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold">این راهنما پیدا نشد</h1>
          <p className="max-w-xl pt-3 leading-8 text-muted-foreground">
            ممکن است نشانی تغییر کرده باشد. راهنماهای موجود را در فهرست راهنمای نگهداری ببینید یا از گیاه‌یاب شروع کنید.
          </p>
          <div className="pt-6">
            <EmptyState
              title="نشانی راهنما درست نیست"
              body="اگر سؤال خاصی دارید، از صفحه تماس برایمان بنویسید تا همان موضوع را پوشش دهیم."
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <Link to="/guides"><Button type="button">بازگشت به فهرست راهنماها</Button></Link>
                  <Link to="/contact"><Button type="button" variant="outline">تماس با فروشگاه</Button></Link>
                </div>
              }
            />
          </div>
        </section>
      </>
    );
  }

  const related = (guide.related || [])
    .map((relatedSlug) => GUIDES.find((item) => item.slug === relatedSlug))
    .filter(Boolean);
  const cover = image(guide.imageKey, { width: 1600, format: "webp" });

  return (
    <>
      <ArticleSeo
        post={{
          title: guide.title,
          excerpt: guide.excerpt,
          coverImage: cover,
          publishedAt: "2026-01-01",
          updated_at: "2026-01-01",
        }}
        publisher="جوانه‌زار"
      />
      <BreadcrumbSeo
        trail={[
          { name: "خانه", url: "/" },
          { name: "راهنمای نگهداری", url: "/guides" },
          { name: guide.title },
        ]}
      />

      <article className="container-max px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Link to="/guides" className="inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline">
          <ArrowRight className="size-4" aria-hidden />
          بازگشت به همه راهنماها
        </Link>

        <header className="mx-auto max-w-3xl pt-8 text-center">
          <p className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            <span className="rounded-pill bg-brand-100 px-3 py-1 font-bold text-brand-900">{guide.category}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" aria-hidden /> خواندن در {faNum(guide.minutes)} دقیقه</span>
          </p>
          <h1 className="pt-4 font-heading text-3xl font-bold leading-[1.5] sm:text-4xl">{guide.title}</h1>
          <p className="pt-4 text-lg leading-9 text-muted-foreground">{guide.excerpt}</p>
        </header>

        <img
          src={cover}
          alt={guide.imageAlt}
          width="1600"
          height="1000"
          className="mx-auto mt-10 aspect-[16/9] w-full max-w-4xl rounded-surface border border-border object-cover shadow-sm"
        />

        <div className="nur-prose mx-auto max-w-3xl pt-10">
          {guide.sections.map((section) => (
            <section key={section.heading} className="pt-8 first:pt-0">
              <h2 className="font-heading text-2xl font-bold leading-snug">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="pt-4 text-foreground/90">{paragraph}</p>
              ))}
              {section.bullets?.length ? (
                <ul className="grid gap-3 pt-5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 rounded-2xl bg-brand-50 px-5 py-4">
                      <Check className="mt-1.5 size-5 shrink-0 text-primary" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {related.length ? (
          <section aria-labelledby="related-title" className="mx-auto max-w-4xl pt-14">
            <h2 id="related-title" className="font-heading text-2xl font-bold">بعد از این راهنما بخوانید</h2>
            <div className="grid gap-5 pt-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/guides/${item.slug}`}
                  className="nur-lift group overflow-hidden rounded-surface border border-border bg-card shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={image(item.imageKey, { width: 900, format: "webp" })}
                    alt={item.imageAlt}
                    width="900"
                    height="675"
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <span className="block p-5">
                    <span className="font-heading text-lg font-bold leading-snug">{item.title}</span>
                    <span className="mt-2 flex items-center gap-2 text-sm font-bold text-primary">
                      خواندن راهنما
                      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </>
  );
}
