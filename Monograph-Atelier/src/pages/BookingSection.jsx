import { PROJECT_TYPES } from "@/data/artworks";
import AtelierPageShell from "@/components/atelier/AtelierPageShell";
import BookingSectionView from "@/components/atelier/BookingSection";
import { toFaDigits } from "@/components/atelier/artUtils";

export default function BookingSection() {
  return (
    <AtelierPageShell
      seoTitle="رزرو پروژه و استعلام چاپ | MONOGRAPH ATELIER — BOOKING"
      seoDescription="فرم رزرو جلسه عکاسی معماری، پرتره ادیتوریال، استعلام چاپ نسخه محدود و همکاری با آتلیه مونوگراف."
      telemetry={`COMMISSIONS · ${toFaDigits(PROJECT_TYPES.length)} DISCIPLINES`}
      kicker="DEDICATED DESK // COMMISSION A PROJECT"
      title={
        <>
          بیایید یک <strong>قاب ماندگار</strong> بسازیم
        </>
      }
      subtitle="Studio commissions, architectural documentation, and archival print inquiries"
      description="برای رزرو جلسه عکاسی، استعلام چاپ نسخه محدود یا همکاری، فرم زیر را تکمیل کنید. پاسخ آتلیه حداکثر ظرف ۲۴ ساعت کاری از طریق شماره تماس شما ارسال می‌شود."
    >
      <BookingSectionView standalone />
    </AtelierPageShell>
  );
}
