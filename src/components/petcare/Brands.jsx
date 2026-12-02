import { BRANDS } from "@/content/petcare";

/** Trusted brands strip (DESIGN.md §4.8): six minimal wordmark cards. */
export function Brands() {
  return (
    <section aria-label="برندهای مورد اعتماد" className="py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-bold text-muted">برندهایی که به آن‌ها اعتماد داریم</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <li
              key={brand}
              dir="ltr"
              className="flex h-16 items-center justify-center rounded-2xl border border-cream-300 bg-white px-3 text-center text-sm font-black tracking-[0.16em] text-muted transition-colors hover:border-orange hover:text-ink"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Brands;
