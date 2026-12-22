import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowLeft, Leaf, Search } from "lucide-react";
import { listCollections, useCategories } from "@/api/plugins/ecommerce";
import { EmptyState, ErrorState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { image } from "@/lib/images";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const EDITS = [
  {
    title: "برای بالکن آفتابی",
    body: "سبزی، گل‌های فصل و گیاهان بادوام فضای باز؛ با گلدان عمیق و آبیاری منظم.",
    imageKey: "balcony-garden",
    alt: "بالکن آفتابی با گلدان‌های سبزی و گیاهان سبز",
    to: "/plant-finder",
    cta: "پیدا کردن گیاه بالکن",
  },
  {
    title: "برای شروعِ ساده",
    body: "گیاهان مقاوم و بخشنده برای اولین خرید؛ نور کم تا متوسط و آبیاری کم‌توقع.",
    imageKey: "monstera-corner",
    alt: "گیاه آپارتمانی در گوشه روشن خانه",
    to: "/guides/watering-basics",
    cta: "خواندن راهنمای شروع",
  },
  {
    title: "خاک، گلدان و ابزار",
    body: "پایه سلامت گیاه: خاک سبک، گلدان زهکش‌دار و ابزار ساده‌ای که همیشه لازم می‌شود.",
    imageKey: "pots-shelf",
    alt: "قفسه گلدان‌های سرامیکی و سفالی در نهالستان",
    to: "/guides/repotting-step-by-step",
    cta: "راهنمای خاک و تعویض گلدان",
  },
];

function normalizeRows(data) {
  if (Array.isArray(data)) return data;
  return data?.items || data?.collections || data?.categories || [];
}

export default function Collections() {
  const [term, setTerm] = useState("");

  const categoriesQuery = useCategories({ limit: 50 });
  const categories = normalizeRows(categoriesQuery.data);

  const collectionsQuery = useQuery({
    queryKey: ["nursery-collections"],
    queryFn: () => listCollections(),
  });
  const collectionsState = {
    loading: collectionsQuery.isLoading,
    error: collectionsQuery.error,
    rows: normalizeRows(collectionsQuery.data),
  };

  const filteredCategories = useMemo(() => {
    const q = term.trim();
    return q ? categories.filter((row) => String(row.name || "").includes(q)) : categories;
  }, [categories, term]);

  const filteredCollections = useMemo(() => {
    const q = term.trim();
    return q
      ? collectionsState.rows.filter((row) => String(row.name || "").includes(q))
      : collectionsState.rows;
  }, [collectionsState.rows, term]);

  const fallbackImages = ["monstera-corner", "pots-shelf", "sapling-rows", "balcony-garden"];

  return (
    <>
      <SeoHead
        title="دسته‌بندی گیاهان و مجموعه‌ها | جوانه‌زار"
        description="دسته‌بندی زنده گیاهان و مجموعه‌های فروشگاه جوانه‌زار؛ گیاهان آپارتمانی، بالکن، خاک و گلدان با قیمت و موجودی سرور فروشگاه."
        ogImage={image("greenhouse-hero", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "دسته‌بندی گیاهان" }]} />

      <section className="nur-dotwash">
        <div className="container-max px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <h1 className="max-w-3xl font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
            گیاهتان را از روی فضا انتخاب کنید، نه از روی عکس
          </h1>
          <p className="max-w-2xl pt-5 text-lg leading-9 text-muted-foreground">
            دسته‌بندی‌ها و مجموعه‌ها مستقیم از فروشگاه خوانده می‌شوند. نام چیزی را جست‌وجو کنید یا از انتخاب‌های موضوعی پایین صفحه شروع کنید؛ قیمت و موجودی نهایی در فروشگاه است.
          </p>
          <div className="relative max-w-xl pt-7">
            <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <label htmlFor="collections-search" className="sr-only">جست‌وجو در دسته‌ها و مجموعه‌های همین صفحه</label>
            <Input
              id="collections-search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="جست‌وجو در همین صفحه؛ مثلاً گیاه برگ‌دار"
              className="h-control-lg ps-12"
              type="search"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="live-categories-title" className="container-max px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="live-categories-title" className="font-heading text-3xl font-bold">دسته‌بندی‌های فروشگاه</h2>
        <div className="pt-7">
          {categoriesQuery.isLoading ? (
            <p role="status" aria-busy="true" className="text-muted-foreground">در حال بارگذاری دسته‌بندی‌ها…</p>
          ) : categoriesQuery.error ? (
            <ErrorState error={categoriesQuery.error} onRetry={() => categoriesQuery.refetch()} />
          ) : filteredCategories.length === 0 ? (
            <EmptyState
              title={term ? "دسته‌ای با این جست‌وجو پیدا نشد" : "هنوز دسته‌بندی‌ای در فروشگاه ثبت نشده است"}
              body={term ? "واژه دیگری امتحان کنید یا جست‌وجو را پاک کنید تا همه دسته‌ها نمایش داده شوند." : "صاحب فروشگاه دسته‌ها را همراه محصولات در پنل فروشگاه ثبت می‌کند؛ تا آن زمان انتخاب‌های موضوعی پایین صفحه را ببینید."}
            />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCategories.map((category, i) => (
                <li key={category._id || category.slug || category.name}>
                  <Link
                    to={category._id || category.id ? `/shop?category=${encodeURIComponent(category._id || category.id)}` : "/shop"}
                    className="nur-lift flex h-full gap-4 rounded-surface border border-border bg-card p-5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <img
                      src={category.image || image(fallbackImages[i % fallbackImages.length], { width: 400, format: "webp" })}
                      alt={category.name}
                      width="400"
                      height="300"
                      loading="lazy"
                      className="size-20 shrink-0 rounded-2xl object-cover"
                    />
                    <span>
                      <span className="block font-heading text-lg font-bold">{category.name}</span>
                      <span className="block pt-1 text-sm leading-7 text-muted-foreground">
                        {category.description || "گیاهان این دسته در فروشگاه؛ قیمت و موجودی زنده است."}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="live-collections-title" className="border-y border-border bg-card">
        <div className="container-max px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h2 id="live-collections-title" className="font-heading text-3xl font-bold">مجموعه‌های منتخب فروشگاه</h2>
          <p className="max-w-2xl pt-3 leading-8 text-muted-foreground">
            مجموعه‌ها انتخاب‌های موضوعی صاحب فروشگاه‌اند؛ مثلاً گیاهان یک فضا یا یک فصل. ترتیب نمایش همان ترتیب ثبت‌شده در فروشگاه است.
          </p>
          <div className="pt-8">
            {collectionsState.loading ? (
              <p role="status" aria-busy="true" className="text-muted-foreground">در حال بارگذاری مجموعه‌ها…</p>
            ) : collectionsState.error ? (
              <ErrorState error={collectionsState.error} onRetry={() => collectionsQuery.refetch()} />
            ) : filteredCollections.length === 0 ? (
              <EmptyState
                title={term ? "مجموعه‌ای با این جست‌وجو پیدا نشد" : "مجموعه منتخبی هنوز ثبت نشده است"}
                body={term ? "جست‌وجوی درون‌صفحه‌ای را پاک کنید تا همه مجموعه‌ها دیده شوند." : "وقتی صاحب فروشگاه مجموعه‌ای بسازد، اینجا نمایش داده می‌شود؛ در فاصله، انتخاب‌های موضوعی پایین را ببینید."}
              />
            ) : (
              <ul className="grid gap-5 md:grid-cols-3">
                {filteredCollections.map((collection, i) => (
                  <li key={collection._id || collection.slug || collection.name} className="overflow-hidden rounded-surface border border-border bg-background shadow-sm">
                    <img
                      src={collection.image || image(fallbackImages[(i + 1) % fallbackImages.length], { width: 900, format: "webp" })}
                      alt={collection.name}
                      width="900"
                      height="600"
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover"
                    />
                    <div className="p-6">
                      <h3 className="font-heading text-xl font-bold">{collection.name}</h3>
                      <p className="pt-2 text-sm leading-8 text-muted-foreground">
                        {collection.description || "اعضای این مجموعه در فروشگاه با همان ترتیب چیده شده‌اند."}
                      </p>
                      <Link to={collection._id || collection.id ? `/shop?collection=${encodeURIComponent(collection._id || collection.id)}` : "/shop"} className="mt-4 inline-flex items-center gap-2 rounded-sm font-bold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        دیدن اعضای مجموعه در فروشگاه
                        <ArrowLeft className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="edits-title" className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="edits-title" className="font-heading text-3xl font-bold">از کجا شروع کنم اگر هنوز نمی‌دانم؟</h2>
        <div className="grid gap-5 pt-9 md:grid-cols-3">
          {EDITS.map((edit) => (
            <Link key={edit.title} to={edit.to} className="nur-lift group overflow-hidden rounded-surface border border-border bg-card shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <img src={image(edit.imageKey, { width: 900, format: "webp" })} alt={edit.alt} width="900" height="600" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <span className="block p-6">
                <span className="flex items-center justify-between font-heading text-xl font-bold">
                  {edit.title}
                  <Leaf className="size-5 text-primary" aria-hidden />
                </span>
                <span className="block pt-2 text-sm leading-8 text-muted-foreground">{edit.body}</span>
                <span className="mt-4 inline-flex items-center gap-2 font-bold text-primary">
                  {edit.cta}
                  <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/shop/products" className="inline-flex h-control items-center gap-2 rounded-pill bg-primary px-6 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            مشاهده همه محصولات فروشگاه
            <ArrowLeft className="size-4" aria-hidden />
          </Link>
          <Link to="/plant-finder">
            <Button type="button" variant="outline" size="lg">گیاه‌یاب؛ پیشنهاد بر اساس نور خانه</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
