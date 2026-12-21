import { Link } from "react-router-dom";
import { ArrowLeft, Droplets, Leaf, Sun } from "lucide-react";
import ContactLinks from "@/components/ContactLinks";
import { image } from "@/lib/images";
import { faNum, pluginPath } from "@/lib/nursery-ui";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";

const PROCESS = [
  {
    title: "انتخاب و ریشه‌دار کردن",
    body: "هر گیاه از قلمه سالم یا بذر مناسب شروع می‌کند؛ فقط نمونه‌هایی وارد گلخانه می‌شوند که ریشه و برگ سالمی دارند.",
  },
  {
    title: "پرورش با نور و آب درست",
    body: "در طول رشد، نور و آبیاری هر گروه بر اساس خودش تنظیم می‌شود، نه با یک برنامه یکسان برای همه گیاه‌ها.",
  },
  {
    title: "آماده‌سازی برای خانه شما",
    body: "پیش از ارسال، برگ‌ها تمیز و خاک بررسی می‌شود و شناسنامه ساده نگهداری — نور، آب و خاک — همراه گیاه می‌رود.",
  },
  {
    title: "پشتیبانی بعد از خرید",
    body: "اگر بعد از رسیدن گیاه پرسشی داشتید، از مسیر تماس فروشگاه پاسخ می‌دهیم تا روزهای اول جابه‌جایی را راحت‌تر بگذراند.",
  },
];

export default function About() {
  return (
    <>
      <SeoHead
        title="درباره جوانه‌زار | نهالستان و داستان گیاهان ما"
        description="جوانه‌زار نهالستان و فروشگاه گیاهی است؛ از ریشه‌دار کردن قلمه تا ارسال گیاه سالم با راهنمای نگهداری، مسیر کار ما را بخوانید."
        ogImage={image("sapling-rows", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "درباره جوانه‌زار" }]} />

      <section className="container-max grid items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <h1 className="font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
            ما گیاه پرورش می‌دهیم، نه فقط می‌فروشیم
          </h1>
          <p className="pt-5 text-lg leading-9 text-muted-foreground">
            جوانه‌زار از یک علاقه ساده شروع شد: گیاهانی که در خانه می‌مانند، رشد می‌کنند و حال‌وهوای فضا را عوض می‌کنند. امروز نهال‌ها را در گلخانه خودمان بزرگ می‌کنیم، خاک و گلدان مناسبشان را کنارشان می‌گذاریم و برای هر گیاه، راه نگهداری روشن می‌نویسیم.
          </p>
          <p className="pt-4 leading-9 text-muted-foreground">
            باور ما ساده است: بیشتر گیاه‌ها به مراقبت پیچیده نیاز ندارند؛ به نور درست، آب به‌اندازه و صاحب آگاه نیاز دارند. کار ما این است که این سه را از همان اول برایتان آسان کنیم.
          </p>
          <div className="flex flex-wrap gap-3 pt-7">
            <a href={pluginPath(SHOP_ROUTES.shopIndex)} className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              دیدن گیاهان فروشگاه
              <ArrowLeft className="size-4" aria-hidden />
            </a>
            <Link to="/plant-finder" className="inline-flex items-center gap-2 rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              امتحان گیاه‌یاب
            </Link>
          </div>
        </div>
        <img
          src={image("sapling-rows", { width: 1400, format: "webp" })}
          alt="ردیف نهال‌های جوان زیتون و درختان میوه در نهالستان زیر آسمان روشن"
          width="1400"
          height="1050"
          className="nur-arch aspect-[4/3] w-full object-cover shadow-md lg:aspect-[4/5]"
        />
      </section>

      <section aria-labelledby="principles-title" className="border-y border-border bg-card">
        <div className="container-max px-4 py-16 sm:px-6 lg:px-8">
          <h2 id="principles-title" className="max-w-2xl font-heading text-3xl font-bold leading-snug">
            سه چیزی که در هر گیاه جوانه‌زار پیدا می‌کنید
          </h2>
          <div className="grid gap-8 pt-10 md:grid-cols-3">
            <div>
              <Sun className="size-8 text-primary" aria-hidden />
              <h3 className="pt-3 font-heading text-xl font-bold">نور مشخص، بدون حدس</h3>
              <p className="pt-2 leading-8 text-muted-foreground">
                برای هر گیاه می‌نویسیم کنار کدام پنجره خوشحال می‌شود؛ نور مستقیم، متوسط یا کم. این‌طوری از همان روز اول جای درستی برایش انتخاب می‌کنید.
              </p>
            </div>
            <div>
              <Droplets className="size-8 text-primary" aria-hidden />
              <h3 className="pt-3 font-heading text-xl font-bold">آبیاری با یک قانون ساده</h3>
              <p className="pt-2 leading-8 text-muted-foreground">
                به‌جای برنامه خشک و تقویمی، روش لمس خاک را یادتان می‌دهیم؛ روشی که در زمستان و تابستان هر دو جواب می‌دهد.
              </p>
            </div>
            <div>
              <Leaf className="size-8 text-primary" aria-hidden />
              <h3 className="pt-3 font-heading text-xl font-bold">خاک و گلدان درست</h3>
              <p className="pt-2 leading-8 text-muted-foreground">
                گیاه را در خاکی می‌فرستیم که ریشه در آن نفس می‌کشد و در گلدانی که زهکش دارد؛ پایه سلامت گیاه از همین‌جا شروع می‌شود.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="process-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
          مسیر یک گیاه در جوانه‌زار، در {faNum(4)} گام
        </h2>
        <ol className="grid gap-5 pt-10 md:grid-cols-2 xl:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="rounded-surface border border-border bg-card p-6 shadow-sm">
              <span className="grid size-10 place-items-center rounded-full bg-brand-100 font-heading text-lg font-bold text-brand-900" aria-hidden>
                {faNum(i + 1)}
              </span>
              <h3 className="pt-4 font-heading text-lg font-bold">{step.title}</h3>
              <p className="pt-2 text-sm leading-8 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="sustain-title" className="nur-dotwash border-y border-border">
        <div className="container-max grid items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <img
            src={image("pots-shelf", { width: 1200, format: "webp" })}
            alt="قفسه گلدان‌های سرامیکی و سفالی دست‌ساز در رنگ‌های کرم و سبز مریم‌گلی"
            width="1200"
            height="900"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-surface border border-border object-cover shadow-sm"
          />
          <div>
            <h2 id="sustain-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
              خاک کمتر هدر می‌رود، گیاه بیشتر می‌ماند
            </h2>
            <p className="pt-4 leading-9 text-muted-foreground">
              در گلخانه، آبیاری را بر اساس نیاز واقعی هر ردیف تنظیم می‌کنیم و گیاه را در اندازه‌ای از گلدان می‌فرستیم که ریشه‌اش را اذیت نکند. گلدان‌های سفالی و سرامیکی ماندگار را هم برای همین ترجیح می‌دهیم: یک بار درست انتخاب شوند، سال‌ها کار می‌کنند.
            </p>
            <ul className="grid gap-3 pt-6 leading-8">
              <li className="flex gap-3"><Leaf className="mt-2 size-5 shrink-0 text-primary" aria-hidden />قلمه و نهال به‌جای خرید عمده بی‌نام، از موجودی خودمان انتخاب می‌شود.</li>
              <li className="flex gap-3"><Droplets className="mt-2 size-5 shrink-0 text-primary" aria-hidden />آبیاری گلخانه بر اساس خشکی خاک هر ردیف انجام می‌شود، نه ساعت ثابت.</li>
              <li className="flex gap-3"><Sun className="mt-2 size-5 shrink-0 text-primary" aria-hidden />گیاه بیمار یا ضعیف را برای فروش کنار نمی‌گذاریم؛ اول تیمار می‌شود، بعد اگر سالم شد عرضه می‌شود.</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-contact-title" className="container-max px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-surface border border-border bg-card p-8 shadow-sm">
            <h2 id="about-contact-title" className="font-heading text-2xl font-bold">اطلاعات تماس و نشانی</h2>
            <p className="pt-2 leading-8 text-muted-foreground">
              نشانی، ساعت کاری و راه‌های ارتباطی از اطلاعات تماس فروشگاه خوانده می‌شود؛ هر تغییری در پنل اعمال شود، همین‌جا هم به‌روز می‌شود.
            </p>
            <ContactLinks
              placement="about"
              className="grid gap-2.5 pt-5 leading-8 [&_a]:underline-offset-4"
              emptyText="اطلاعات تماس فروشگاه هنوز در پنل ثبت نشده است؛ از صفحه تماس، راه‌های ارتباطی ثبت‌شده را ببینید."
            />
          </div>
          <div className="rounded-surface bg-brand-900 p-8 text-brand-50">
            <h2 className="font-heading text-2xl font-bold">برای خانه‌تان یا کسب‌وکارتان گیاه می‌خواهید؟</h2>
            <p className="pt-3 leading-9 text-brand-100">
              اگر برای کافه، فروشگاه، دفتر یا فضای سبز مجموعه‌ای دنبال انتخاب گروهی هستید، صفحه همکاران و مشاوره مسیر درخواست را کوتاه می‌کند.
            </p>
            <Link to="/wholesale" className="mt-6 inline-flex items-center gap-2 rounded-pill bg-brand-100 px-6 py-3 font-bold text-brand-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300">
              رفتن به صفحه همکاران و مشاوره
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
