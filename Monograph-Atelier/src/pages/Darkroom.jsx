import { DARKROOM_PLATES } from "@/data/artworks";
import AtelierPageShell from "@/components/atelier/AtelierPageShell";
import DarkroomSection from "@/components/atelier/Darkroom";
import { toFaDigits } from "@/components/atelier/artUtils";

export default function Darkroom() {
  return (
    <AtelierPageShell
      seoTitle="دارک‌روم تعاملی | MONOGRAPH ATELIER — INTERACTIVE DARKROOM"
      seoDescription="مقایسه تعاملی فایل خام دوربین (UNPROCESSED RAW) با گرید نهایی مونوگراف در آتلیه عکاسی مونوگراف."
      telemetry={`PLATES ${toFaDigits(DARKROOM_PLATES.length)} / ${toFaDigits(DARKROOM_PLATES.length)}`}
      kicker="DEDICATED LAB // INTERACTIVE DARKROOM"
      title={
        <>
          از <strong>RAW</strong> تا گرید نهایی
        </>
      }
      subtitle="Optical density, tonal curve, and archival silver calibration"
      description={`بررسی ${toFaDigits(DARKROOM_PLATES.length)} پلیت منتخب از خام دوربین تا گرید نهایی مونوگراف. لغزنده را با ماوس یا کلیدهای جهت‌نما جابه‌جا کنید تا تفکیک سایه و بافت را مقایسه نمایید.`}
    >
      <DarkroomSection standalone />
    </AtelierPageShell>
  );
}
