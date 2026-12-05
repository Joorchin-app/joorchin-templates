import { SERIES } from "@/data/artworks";
import AtelierPageShell from "@/components/atelier/AtelierPageShell";
import SeriesIndexSection from "@/components/atelier/SeriesIndex";
import { toFaDigits } from "@/components/atelier/artUtils";

export default function SeriesIndex() {
  return (
    <AtelierPageShell
      seoTitle="فهرست سری‌های روایی | MONOGRAPH ATELIER — SERIES INDEX"
      seoDescription="فهرست ۶ مجموعهٔ روایی و ادیتوریال آتلیه مونوگراف با پیش‌نمایش شناور، مشخصات لنز و بازه زمانی تولید."
      telemetry={`SERIES ${toFaDigits(SERIES.length)} / ${toFaDigits(SERIES.length)}`}
      kicker="DEDICATED ARCHIVE // EDITORIAL SERIES INDEX"
      title={
        <>
          فهرست <strong>سری‌های</strong> روایی
        </>
      }
      subtitle="Six curatorial chapters sequenced across light, concrete, and silence"
      description={`فهرست کامل ${toFaDigits(SERIES.length)} مجموعهٔ روایی آتلیه مونوگراف. با گشودن هر ردیف و حرکت نشانگر روی تصویر، پیش‌نمایش شناور و شناسنامهٔ لنز هر سری را ببینید.`}
    >
      <SeriesIndexSection standalone />
    </AtelierPageShell>
  );
}
