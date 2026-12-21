import { Link } from "react-router-dom";
import { Clock3, MapPin, MessagesSquare } from "lucide-react";
import ContactLinks from "@/components/ContactLinks";
import InquiryForm from "@/components/nursery/InquiryForm";
import { image } from "@/lib/images";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

export default function Contact() {
  return (
    <>
      <SeoHead
        title="تماس با جوانه‌زار | پیام، تماس و مراجعه حضوری"
        description="راه‌های تماس با فروشگاه جوانه‌زار از اطلاعات تماس ثبت‌شده خوانده می‌شود؛ برای سؤال درباره گیاه، سفارش یا خرید عمده پیام بفرستید."
        ogImage={image("consultation-corner", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "تماس با ما" }]} />

      <section className="nur-dotwash">
        <div className="container-max px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <h1 className="max-w-3xl font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
            پیامتان را بنویسید؛ روی گیاهتان با هم کار می‌کنیم
          </h1>
          <p className="max-w-2xl pt-5 text-lg leading-9 text-muted-foreground">
            سؤال درباره یک گیاه مشخص، پیگیری سفارش، یا خرید عمده برای محل کار؛ هر موضوعی را با فرم پیامک بفرستید یا مستقیم تماس بگیرید. اطلاعات تماس پایین صفحه از پنل فروشگاه خوانده می‌شود و همیشه به‌روز است.
          </p>
        </div>
      </section>

      <section aria-labelledby="contact-form-title" className="container-max px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="grid items-start gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <span className="sr-only" id="contact-form-title">فرم ارسال پیام</span>
            <InquiryForm
              heading="فرم پیام به فروشگاه"
              intro="نام، شماره موبایل و متن پیامتان را بنویسید؛ ارسال از برنامه پیامک گوشی شما انجام می‌شود تا پیام واقعاً به دستمان برسد."
              subjectOptions={["پرسش درباره یک گیاه", "پیگیری سفارش", "مشاوره نگهداری گیاه", "خرید عمده و همکاری"]}
              defaultSubject="پرسش درباره یک گیاه"
              submitLabel="ارسال پیام با پیامک"
            />
          </div>

          <div className="grid gap-6 lg:col-span-2">
            <div className="rounded-surface border border-border bg-card p-7 shadow-sm">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold">
                <MessagesSquare className="size-6 text-primary" aria-hidden />
                راه‌های ارتباطی فروشگاه
              </h2>
              <p className="pt-2 text-sm leading-8 text-muted-foreground">
                هر کانالی که صاحب فروشگاه برای این جایگاه ثبت کرده باشد، همین‌جا نمایش داده می‌شود.
              </p>
              <ContactLinks
                placement="contact"
                className="grid gap-2.5 pt-5 leading-8 [&_a]:underline-offset-4"
                emptyText="هنوز اطلاعات تماسی در پنل فروشگاه ثبت نشده است. صاحب فروشگاه می‌تواند شماره تماس، پیامک، نشانی و ساعت کاری را در پنل اطلاعات تماس وارد کند تا اینجا نمایش داده شوند."
              />
            </div>

            <div className="rounded-surface border border-border bg-card p-7 shadow-sm">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold">
                <MapPin className="size-6 text-primary" aria-hidden />
                مراجعه حضوری
              </h2>
              <p className="pt-2 leading-8 text-muted-foreground">
                نشانی و ساعت کاری از همان اطلاعات تماس فروشگاه خوانده می‌شود. اگر برای خرید حضوری یا دیدن گیاه از نزدیک می‌آیید، بهتر است پیش از حرکت با پیام یا تماس هماهنگ کنید تا موجودی موردنظرتان را نگه داریم.
              </p>
              <p className="flex items-start gap-2 pt-3 text-sm leading-7 text-muted-foreground">
                <Clock3 className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden />
                ساعت کاری ثبت‌شده فروشگاه در فهرست کانال‌های تماس بالا نمایش داده می‌شود.
              </p>
            </div>

            <img
              src={image("consultation-corner", { width: 1100, format: "webp" })}
              alt="گوشه مشاوره فروشگاه با نمونه خاک، گلدان‌های کوچک و قفسه گیاهان"
              width="1100"
              height="800"
              loading="lazy"
              className="aspect-[16/10] w-full rounded-surface border border-border object-cover shadow-sm"
            />

            <div className="rounded-surface bg-brand-900 p-7 text-brand-50">
              <h2 className="font-heading text-xl font-bold">قبل از پیام دادن، شاید پاسخ این‌جا باشد</h2>
              <p className="pt-2 leading-8 text-brand-100">
                سؤال‌های پرتکرار درباره نگهداری، ارسال و تعویض گلدان در صفحه پرسش‌های متداول و راهنماها جمع شده‌اند.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                <Link to="/faq" className="rounded-pill bg-brand-100 px-5 py-2.5 font-bold text-brand-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300">پرسش‌های متداول</Link>
                <Link to="/guides" className="rounded-pill border border-brand-100/50 px-5 py-2.5 font-medium transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300">راهنمای نگهداری</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
