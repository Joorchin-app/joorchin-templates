import { Accordion, type FaqItem } from "@/components/Accordion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { EmptyState, PageHeader, SectionLabel } from "@/components/States";
import { useStore } from "@/lib/store";

function parse(raw: unknown): FaqItem[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw) as FaqItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function FaqPage() {
  const faq = useStore().content.faq;
  const items = parse(faq?.meta.items);
  const title = faq?.title || "پرسش‌های پرتکرار";
  const subtitle = faq?.subtitle || "";

  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader eyebrow="راهنمای خرید" title={title} intro={subtitle} />

        <div className="mx-auto w-full max-w-3xl px-5 py-12">
          <SectionLabel index="۰۱">پرسش‌ها</SectionLabel>

          <div className="mt-6">
            {items.length === 0 ? (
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
