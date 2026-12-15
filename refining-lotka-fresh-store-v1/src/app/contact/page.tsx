import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ErrorState, PageHeader, SectionLabel } from "@/components/States";
import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "تماس و سفارش",
  description: "تماس با لوتکا، ثبت سفارش تلفنی و ارسال پیام به پشتیبانی فروشگاه.",
};

export default async function ContactPage() {
  let settings: Record<string, unknown> = {};
  let failure = "";
  try {
    settings = await getSettings();
  } catch (err) {
    failure = err instanceof Error ? err.message : "اطلاعات تماس بارگذاری نشد.";
  }
  const general = (settings.general ?? {}) as Record<string, string>;

  const channels = [
    { label: "تلفن فروشگاه", value: general.phone, href: `tel:${general.phone ?? ""}` },
    { label: "سفارش تلفنی", value: general.mobile, href: `tel:${general.mobile ?? ""}` },
    { label: "ایمیل", value: general.email, href: `mailto:${general.email ?? ""}` },
    { label: "ساعت کاری", value: general.hours },
  ].filter((c) => c.value);

  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="تماس با لوتکا"
          title="بگویید چه می‌خواهید، ما روی یخ می‌گذاریم"
          intro="برای سفارش عمده، مهمانی یا هماهنگی تحویل می‌توانید پیام بدهید یا مستقیم تماس بگیرید."
        />

        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionLabel index="۰۱">راه‌های ارتباطی</SectionLabel>

            {failure ? (
              <div className="mt-6">
                <ErrorState title="اطلاعات تماس در دسترس نیست" message={failure} />
              </div>
            ) : (
              <ul className="mt-6 space-y-3">
                {channels.map((c) => (
                  <li
                    key={c.label}
                    className="rounded-xl border border-line bg-paper px-5 py-4 transition hover:border-deep"
                  >
                    <p className="eyebrow">{c.label}</p>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="num mt-1 block font-heading text-lg font-bold text-ink transition hover:text-deep"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-heading text-lg font-bold">{c.value}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 rounded-xl border border-line bg-ice/60 p-5">
              <p className="eyebrow">نشانی</p>
              <p className="mt-2 leading-relaxed text-ink-soft">
                {general.address ?? "لاهیجان، خیابان شهید بهشتی"}
              </p>
              <p className="mt-4 flex flex-wrap gap-2">
                {general.instagram ? (
                  <span className="rounded-full border border-line px-3 py-1 text-[0.78rem] text-ink-soft">
                    اینستاگرام {general.instagram}
                  </span>
                ) : null}
                {general.telegram ? (
                  <span className="rounded-full border border-line px-3 py-1 text-[0.78rem] text-ink-soft">
                    تلگرام {general.telegram}
                  </span>
                ) : null}
              </p>
            </div>
          </div>

          <div>
            <SectionLabel index="۰۲">فرم پیام</SectionLabel>
            <h2 className="mt-3 mb-5 text-[clamp(1.3rem,3vw,1.9rem)] font-bold">
              سفارش یا پرسش خود را بنویسید
            </h2>
            <ContactForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
