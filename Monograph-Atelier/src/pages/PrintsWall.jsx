import { PRINTS } from "@/data/artworks";
import AtelierPageShell from "@/components/atelier/AtelierPageShell";
import PrintsWallSection from "@/components/atelier/PrintsWall";
import BookingSection from "@/components/atelier/BookingSection";
import { toFaDigits } from "@/components/atelier/artUtils";

export default function PrintsWall() {
  return (
    <AtelierPageShell
      seoTitle="نسخه‌های محدود چاپی | MONOGRAPH ATELIER — PRINTS WALL"
      seoDescription="چاپ‌های نسخه محدود آتلیه مونوگراف روی کاغذهای آرشیوی Hahnemühle با امضای دست و گواهی اصالت."
      telemetry={`EDITIONS ${toFaDigits(PRINTS.length)} / 10 MAX`}
      kicker="DEDICATED GALLERY // LIMITED EDITION PRINTS"
      title={
        <>
          نسخه‌های <strong>محدود</strong> چاپی
        </>
      }
      subtitle="Museum-grade archival pigment prints on Hahnemühle Baryta & Photo Rag"
      description="هر اثر در تیراژ حداکثر ۱۰ نسخه چاپ، با دست امضا و همراه شناسنامه اصالت و جعبه حمل موزه‌ای عرضه می‌شود. با انتخاب «استعلام خرید اثر»، فرم سفارش در پایین صفحه تکمیل می‌گردد."
    >
      <PrintsWallSection standalone />
      <BookingSection />
    </AtelierPageShell>
  );
}
