import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { image } from "@/lib/images";
import SalonLayout from "@/sections/salon/Layout.jsx";
import { useSalonI18n } from "@/sections/salon/i18n.jsx";
import { CtaBand, PageHero } from "@/sections/salon/blocks.jsx";

const PHOTOS = [
  { key: "gallery-1", span: "sm:row-span-2", label: "services.categories.spa" },
  { key: "srv-hair", span: "", label: "services.categories.hair" },
  { key: "srv-nails", span: "", label: "services.categories.nails" },
  { key: "srv-makeup", span: "sm:col-span-2", label: "services.categories.makeup" },
  { key: "srv-facial", span: "", label: "services.categories.skin" },
  { key: "gallery-2", span: "sm:row-span-2", label: "gallery.title" },
  { key: "srv-brows", span: "", label: "services.categories.brows" },
  { key: "srv-massage", span: "", label: "services.categories.spa" },
  { key: "about", span: "sm:col-span-2", label: "nav.about" },
];

function GalleryContent() {
  const { t } = useSalonI18n();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <PageHero eyebrow={t("hero.eyebrow")} title={t("gallery.title")} subtitle={t("gallery.subtitle")} imageKey="gallery-1" />
      <section className="section-padding">
        <div className="container-max grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHOTOS.map((p, i) => (
            <button
              key={`${p.key}-${i}`}
              type="button"
              onClick={() => setOpen(p)}
              className={`group relative overflow-hidden rounded-[var(--radius-xl)] shadow-sm ${p.span}`}
            >
              <img src={image(p.key)} alt={t(p.label)} loading="lazy" className="salon-card-img h-full w-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/75 to-transparent p-4 text-start text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
                {t(p.label)}
              </span>
            </button>
          ))}
        </div>
      </section>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-brand-950/85 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <button type="button" aria-label={t("nav.close")} className="absolute end-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20">
            <X size={24} />
          </button>
          <img src={image(open.key)} alt={t(open.label)} className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-md" />
        </div>
      )}
      <CtaBand />
    </>
  );
}

export default function Gallery() {
  return (
    <SalonLayout>
      <GalleryContent />
    </SalonLayout>
  );
}
