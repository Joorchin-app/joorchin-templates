import { BRANDS } from "@/content/petcare";

/** Trusted brands strip: six minimal Pure White editorial cards. */
export function Brands() {
  return (
    <section aria-label="برندهای مورد اعتماد" className="mx-auto max-w-[1280px] px-4 pb-10 sm:px-8 sm:pb-16">
      <p className="mb-5 text-center font-label text-[12px] leading-[16px] font-semibold text-light-on-surface-variant">
        همراه با برترین برندهای جهانی تغذیه و نگهداری حیوانات خانگی
      </p>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {BRANDS.map((brand) => (
          <li
            key={brand}
            dir="ltr"
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3 py-4 text-center font-title text-[16px] leading-[22px] font-semibold text-light-on-surface-variant transition-colors duration-150 hover:border-powder-blue hover:text-light-primary"
          >
            {brand}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Brands;
