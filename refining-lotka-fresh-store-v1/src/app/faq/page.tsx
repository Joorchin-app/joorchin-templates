import { Accordion, type FaqItem } from "@/components/Accordion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { EmptyState, PageHeader, SectionLabel } from "@/components/States";
import { getContent } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "پرسش‌های پرتکرار",
  description: "زمان تحویل، پرداخت، بسته‌بندی روی یخ و ارسال — پاسخ پرسش‌های پرتکرار لوتکا.",
};

function parse(raw: unknown): FaqItem[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw) as FaqItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default async function FaqPage() {
  let items: FaqItem[] = [];
  let title = "پرسش‌های پرتکرار";
  let subtitle = "";
  let failed = false;

  try {
    const content = await getContent();
    const faq = content.faq;
    items = parse(faq?.meta.items);
    title = faq?.title || title;
    subtitle = faq?.subtitle || "";
  } catch {
    failed = true;
  }

  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader eyebrow="راهنمای خرید" title={title} intro={subtitle} />

        <div className="mx-auto w-full max-w-3xl px-5 py-12">
          <SectionLabel index="۰۱">پرسش‌ها</SectionLabel>

          <div className="mt-6">
            {failed ? (
              <EmptyState
                title="پرسش‌ها بارگذاری نشدند"
                message="اتصال به پایگاه‌داده برقرار نشد؛ لطفاً دوباره بارگذاری کنید."
              />
            ) : items.length === 0 ? (
              <EmptyState title="هنوز پرسشی ثبت نشده است" />
            ) : (
              <Accordion items={items} />
            )}
          </div>

          <div className="mt-12 rounded-2xl border border-line bg-paper p-6 text-center">
            <p className="font-heading text-lg font-bold">پرسش شما اینجا نبود؟</p>
            <p className="mt-2 text-sm text-ink-soft">
              در ساعات کاری پاسخ می‌دهیم؛ برای سفارش فوری تلفن بهتر است.
            </p>
            <a
              href="/contact"
              className="mt-5 inline-block rounded-full bg-deep px-7 py-3 text-sm font-bold text-ice transition hover:bg-ink"
            >
              تماس با پشتیبانی
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
