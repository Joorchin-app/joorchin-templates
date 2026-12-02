import Image from "next/image";
import Link from "next/link";
import PartCard from "@/components/part-card";
import { formatNumber } from "@/lib/format";
import type { CatalogPart } from "@/lib/queries";

const CAPACITIES = ["۳ تن", "۵ تن", "۱۰ تن", "۲۰ تن", "۳۰ تن", "۵۰ تن"];

const STATS = [
  { label: "بازه‌ی ظرفیت", value: "۳ تا ۵۰ تن" },
  { label: "بار تست", value: "۱۲۵٪" },
  { label: "فشار کاری", value: "۷۰۰ بار" },
  { label: "ضمانت سازه", value: "۳۶ ماه" },
];

export default function JackSpotlight({ parts, total }: { parts: CatalogPart[]; total: number }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <Image
          src="/images/jacks-shop.jpg"
          alt="تجهیزات سنگین بالابر در کارگاه تعمیر کامیون"
          fill
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
        <div className="grid-lines absolute inset-0 opacity-30" />
      </div>

      <div className="shell relative py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <span className="chip bg-accent/15 text-accent ring-1 ring-accent/30">
              خط ApexForge Lift · ساخته‌شده برای تعمیرگاه‌ها
            </span>
            <h2 className="display mt-5 text-4xl text-white sm:text-6xl">
              جک‌های سنگین.
              <br />
              <span className="text-accent">برای کف تعمیرگاه.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-loose text-zinc-300">
              جک‌های شاسی‌بلند، بادی-هیدرولیک، بطری و پل با ظرفیت ۳ تا ۵۰ تن — تست‌شده با بار ۱۲۵٪،
              قابل بازسازی تا آخرین پین، و همراه با کیت بازسازی کامل تا بالای شما هرگز طولانی
              از دسترس خارج نشود.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {CAPACITIES.map((capacity) => (
                <Link
                  key={capacity}
                  href={`/catalog?category=jacks&q=${encodeURIComponent(capacity)}`}
                  className="chip bg-surface-2/80 text-zinc-200 ring-1 ring-white/10 transition hover:bg-accent hover:text-white hover:ring-accent"
                >
                  {capacity}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/jacks" className="btn-primary px-7 py-4">
                خرید {formatNumber(total)} جک تعمیرگاهی
              </Link>
              <Link href="/jacks/anatomy" className="btn-dark px-7 py-4">
                ◈ یک جک را در سه‌بعدی باز کنید
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            {STATS.map((stat) => (
              <div key={stat.label} className="card bg-surface/80 p-5 backdrop-blur">
                <dt className="kicker">{stat.label}</dt>
                <dd className="display mt-1.5 text-2xl text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((part) => (
            <PartCard key={part.id} part={part} />
          ))}
        </div>

        <Link
          href="/jacks/anatomy"
          className="group card mt-6 flex flex-wrap items-center justify-between gap-4 bg-surface/80 p-5 backdrop-blur transition hover:ring-white/20"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-xl text-accent ring-1 ring-accent/30">
              ◈
            </span>
            <div>
              <p className="display text-base text-white">ببینید یک جک ۲۰ تن چطور ساخته می‌شود</p>
              <p className="text-sm text-zinc-400">
                جداسازی سه‌بعدی تعاملی — اسکرول کنید تا قطعه‌به‌قطعه باز شود.
              </p>
            </div>
          </div>
          <span className="mono text-xs font-semibold text-accent transition group-hover:-translate-x-1">
            باز کردن جداسازی ←
          </span>
        </Link>
      </div>
    </section>
  );
}


