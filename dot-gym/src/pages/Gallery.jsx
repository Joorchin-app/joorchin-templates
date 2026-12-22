import { useMemo, useState } from "react";
import { ArrowLeft, Instagram, Maximize2 } from "lucide-react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { image } from "@/lib/images";
import {
  DOT_BRAND,
  EXHIBITION_CATEGORIES,
  EXHIBITION_PLATES,
  STUDIO_MATERIALS,
  toPersianDigits,
} from "@/data/dotGym";
import DotPageShell from "@/components/dot/DotPageShell";
import GalleryLightbox from "@/components/dot/GalleryLightbox";
import {
  CurtainReveal,
  HairlineDraw,
  ParallaxDrift,
  ScrollGlide,
} from "@/components/dot/motion/pageMotions";
import {
  DG_EASE_OUT,
  DG_EASE_SNAP,
  DG_SPRING_SNAPPY,
  DG_VIEWPORT,
  asymmetricDelay,
} from "@/components/dot/motion/motionTokens";

const LENS_MODES = [
  { id: "natural", label: "نورپردازی واقعی" },
  { id: "warm", label: "کنتراست گرم دات" },
  { id: "mono", label: "مونوکروم استودیو" },
];

function getLensClass(lensMode, plate) {
  if (lensMode === "mono") return "grayscale contrast-115 brightness-95";
  if (lensMode === "warm") return "dg-photo-warm";
  return plate.warmFilter ? "contrast-[1.04]" : "";
}

function ExhibitionPlate({
  plate,
  aspectClass,
  lensMode,
  onOpen,
  shutterDirection = "bottom",
  shutterDuration = 0.72,
  delay = 0,
}) {
  return (
    <figure className="group flex flex-col gap-3.5">
      <CurtainReveal
        direction={shutterDirection}
        duration={shutterDuration}
        delay={delay}
        scaleFrom={1.06}
        className="w-full"
      >
        <button
          type="button"
          onClick={onOpen}
          aria-label={`مشاهده بزرگ‌نمایی: ${plate.title}`}
          className={`relative w-full overflow-hidden rounded-lg border border-neon-amber/55 bg-dark-surface-container-low ${aspectClass} dg-neon-frame hover:border-neon-yellow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow block`}
        >
          <img
            src={image(plate.imageKey)}
            alt={plate.alt}
            className={`h-full w-full object-cover transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.035] ${getLensClass(
              lensMode,
              plate,
            )}`}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[#0F0E0D]/0 group-hover:bg-[#0F0E0D]/30 transition-colors duration-200 flex items-center justify-center"
          >
            <span className="opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-[opacity,transform] duration-220 inline-flex h-12 w-12 items-center justify-center rounded-full bg-dark-surface/90 border border-neon-amber/70 text-dark-accent-text">
              <Maximize2 className="h-5 w-5" />
            </span>
          </span>
        </button>
      </CurtainReveal>

      <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-dark-outline-variant/80">
        <div className="flex items-baseline gap-3 min-w-0">
          <span
            dir="ltr"
            className="font-stat text-[11px] font-bold tracking-[0.18em] text-dark-accent-text shrink-0"
          >
            PLATE {plate.plateNo}
          </span>
          <h2 className="font-headline text-[17px] md:text-[19px] font-bold text-dark-on-surface truncate">
            {plate.title}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-label text-[12px] text-dark-on-surface-variant shrink-0">
          <span>{plate.zone}</span>
          <span className="text-dark-outline hidden sm:inline" aria-hidden="true">·</span>
          <span className="text-dark-orange-text">{plate.lighting}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Gallery() {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState("all");
  const [lensMode, setLensMode] = useState("natural");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visiblePlates = useMemo(
    () =>
      category === "all"
        ? EXHIBITION_PLATES
        : EXHIBITION_PLATES.filter((p) => p.category === category),
    [category],
  );

  const lightboxItems = useMemo(
    () =>
      visiblePlates.map((p) => ({
        id: p.id,
        imageKey: p.imageKey,
        alt: p.alt,
        caption: `${p.title} — ${p.caption}`,
        warmFilter: lensMode === "warm",
      })),
    [visiblePlates, lensMode],
  );

  function openPlateById(id) {
    const idx = visiblePlates.findIndex((p) => p.id === id);
    if (idx >= 0) setLightboxIndex(idx);
  }

  return (
    <DotPageShell
      title="گالری فضای باشگاه | باشگاه بدنسازی دات"
      description="تصاویر اختصاصی فضای داخلی، آینه‌های قوسی نئون و تجهیزات باشگاه بدنسازی دات در لاهیجان."
    >
      {({ openBooking }) => (
        <>
          {/* 1. DARKROOM EXHIBITION HEADER — Ambient dot drift + aperture title */}
          <section className="relative bg-dark-surface border-b border-dark-outline-variant pt-14 pb-10 md:pt-20 md:pb-12 overflow-hidden">
            <div
              className="dg-grid-drift absolute -inset-4 dg-neon-grid opacity-30 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-10">
              <div className="max-w-3xl mx-auto text-center">
                <div className="inline-flex items-center gap-3 mb-4">
                  <HairlineDraw className="w-6 h-px bg-neon-amber" origin="left" duration={0.48} />
                  <span dir="ltr" className="font-latin text-[11px] font-bold tracking-[0.2em] text-dark-accent-text">
                    ARCHIVAL EXHIBITION · {EXHIBITION_PLATES.length.toString().padStart(2, "0")} PLATES
                  </span>
                  <HairlineDraw className="w-6 h-px bg-neon-amber" origin="right" duration={0.48} />
                </div>
                <Motion.h1
                  initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0% 18% 0% 18%)", scale: 1.03 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  transition={{ duration: reduce ? 0.2 : 0.72, ease: DG_EASE_SNAP }}
                  className="font-display text-[36px] md:text-[58px] font-extrabold leading-[1.15] text-dark-on-surface text-balance"
                >
                  معماری نور و <span className="text-dark-accent-text">آهن خام.</span>
                </Motion.h1>
                <Motion.p
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: DG_EASE_OUT }}
                  className="mt-5 font-body text-[15px] md:text-[17px] leading-[1.85] text-dark-on-surface-variant max-w-[58ch] mx-auto"
                >
                  گزارش تصویری از فضای اختصاصی باشگاه دات در لاهیجان؛ جایی که آینه‌های قوسی نئون گرم در برابر دیوار بتنی مات و تجهیزات فولادی قرار می‌گیرند.
                </Motion.p>
              </div>

              {/* Filter Tabs + Lens Toggle with gliding indicators */}
              <div className="mt-12 pt-6 border-t border-dark-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div
                  role="tablist"
                  aria-label="دسته‌بندی گالری"
                  className="flex flex-wrap items-center justify-center lg:justify-start gap-6"
                >
                  {EXHIBITION_CATEGORIES.map((cat) => {
                    const selected = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => {
                          setCategory(cat.id);
                          setLightboxIndex(null);
                        }}
                        className={`relative pb-2 font-label text-[14px] font-semibold transition-colors cursor-pointer ${
                          selected
                            ? "text-neon-yellow"
                            : "text-dark-on-surface-variant hover:text-dark-on-surface"
                        }`}
                      >
                        {cat.label}
                        {selected ? (
                          <Motion.span
                            layoutId="gallery-cat-underline"
                            transition={DG_SPRING_SNAPPY}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-neon-yellow rounded-full"
                            aria-hidden="true"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                {/* Atmosphere Lens Toggle */}
                <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
                  <span className="font-label text-[12px] text-dark-on-surface-variant ml-1">
                    فیلتر نمایش:
                  </span>
                  {LENS_MODES.map((mode) => {
                    const active = lensMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setLensMode(mode.id)}
                        aria-pressed={active}
                        className={`relative min-h-[34px] px-3 rounded-full border font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? "border-transparent text-dark-accent-text"
                            : "border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface"
                        }`}
                      >
                        {active ? (
                          <Motion.span
                            layoutId="gallery-lens-capsule"
                            transition={DG_SPRING_SNAPPY}
                            className="absolute inset-0 rounded-full bg-dark-surface-container border border-neon-amber"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 2. CURATED EXHIBITION SEQUENCE */}
          <section className="py-12 md:py-20 bg-[#0B0A09] border-b border-dark-outline-variant">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
              <AnimatePresence mode="wait">
                {category === "all" ? (
                  <Motion.div
                    key="curated-all"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col gap-16 md:gap-24"
                  >
                    {/* Plate 01 — Panoramic Centerpiece (Center shutter unfold) */}
                    <ExhibitionPlate
                      plate={EXHIBITION_PLATES[0]}
                      aspectClass="aspect-[16/10] md:aspect-[21/9]"
                      lensMode={lensMode}
                      shutterDirection="center"
                      shutterDuration={0.86}
                      onOpen={() => openPlateById(EXHIBITION_PLATES[0].id)}
                    />

                    {/* Plates 02 & 03 — Asymmetric 7 / 5 Diptych (Opposing shutters + counter parallax) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                      <ParallaxDrift offset={18} className="lg:col-span-7">
                        <ExhibitionPlate
                          plate={EXHIBITION_PLATES[1]}
                          aspectClass="aspect-[4/3]"
                          lensMode={lensMode}
                          shutterDirection="right"
                          shutterDuration={0.72}
                          onOpen={() => openPlateById(EXHIBITION_PLATES[1].id)}
                        />
                        <p className="mt-3 font-body text-[14px] leading-[1.85] text-dark-on-surface-variant max-w-[60ch]">
                          {EXHIBITION_PLATES[1].caption}
                        </p>
                      </ParallaxDrift>
                      <ParallaxDrift offset={-26} className="lg:col-span-5 lg:mt-16">
                        <ExhibitionPlate
                          plate={EXHIBITION_PLATES[2]}
                          aspectClass="aspect-[4/5]"
                          lensMode={lensMode}
                          shutterDirection="left"
                          shutterDuration={0.8}
                          delay={0.1}
                          onOpen={() => openPlateById(EXHIBITION_PLATES[2].id)}
                        />
                        <p className="mt-3 font-body text-[14px] leading-[1.85] text-dark-on-surface-variant">
                          {EXHIBITION_PLATES[2].caption}
                        </p>
                      </ParallaxDrift>
                    </div>

                    {/* Plates 04 & 05 — Inverted 5 / 7 Diptych */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                      <ParallaxDrift offset={-16} className="lg:col-span-5">
                        <ExhibitionPlate
                          plate={EXHIBITION_PLATES[3]}
                          aspectClass="aspect-square"
                          lensMode={lensMode}
                          shutterDirection="top"
                          shutterDuration={0.68}
                          onOpen={() => openPlateById(EXHIBITION_PLATES[3].id)}
                        />
                      </ParallaxDrift>
                      <ParallaxDrift offset={22} className="lg:col-span-7 lg:mt-12">
                        <ExhibitionPlate
                          plate={EXHIBITION_PLATES[4]}
                          aspectClass="aspect-[16/10]"
                          lensMode={lensMode}
                          shutterDirection="diagonal"
                          shutterDuration={0.82}
                          delay={0.08}
                          onOpen={() => openPlateById(EXHIBITION_PLATES[4].id)}
                        />
                      </ParallaxDrift>
                    </div>

                    {/* Plate 06 — Offset Monograph + Pull Quote */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                      <ScrollGlide fromX={42} fromY={24} className="lg:col-span-5 order-2 lg:order-1">
                        <div className="flex flex-col gap-5">
                        <span
                          dir="ltr"
                          className="font-stat text-[11px] font-bold tracking-[0.2em] text-dark-orange-text text-right"
                        >
                          ARCHITECTURAL NOTE
                        </span>
                        <blockquote className="font-display text-[26px] md:text-[32px] font-bold leading-[1.38] text-dark-on-surface">
                          «فضایی که حواس‌تان را پرت نکند، خودش نصف مسیر تمرکز را می‌رود.»
                        </blockquote>
                        <p className="font-body text-[15px] leading-[1.85] text-dark-on-surface-variant">
                          {EXHIBITION_PLATES[5].caption}
                        </p>
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              openBooking({
                                eyebrow: "بازدید حضوری",
                                heading: "هماهنگی بازدید از سالن دات",
                                requestType: "trial_session",
                                programTitle: "بازدید حضوری از فضای باشگاه دات در لاهیجان",
                              })
                            }
                            className="dg-sheen-btn inline-flex items-center gap-2 min-h-[46px] px-5 rounded-md border border-neon-amber/60 bg-dark-surface text-dark-accent-text font-label text-[13px] font-semibold hover:bg-primary hover:text-on-primary hover:border-primary transition-colors cursor-pointer"
                          >
                            <span>رزرو بازدید حضوری</span>
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        </div>
                      </ScrollGlide>
                      <div className="lg:col-span-7 order-1 lg:order-2">
                        <ExhibitionPlate
                          plate={EXHIBITION_PLATES[5]}
                          aspectClass="aspect-[4/3]"
                          lensMode={lensMode}
                          shutterDirection="left"
                          shutterDuration={0.76}
                          onOpen={() => openPlateById(EXHIBITION_PLATES[5].id)}
                        />
                      </div>
                    </div>

                    {/* Plate 07 — Closing Wide */}
                    <ExhibitionPlate
                      plate={EXHIBITION_PLATES[6]}
                      aspectClass="aspect-[16/10] md:aspect-[16/8]"
                      lensMode={lensMode}
                      shutterDirection="bottom"
                      shutterDuration={0.82}
                      onOpen={() => openPlateById(EXHIBITION_PLATES[6].id)}
                    />

                    {/* Plates 08+ — Extended Archive Grid */}
                    {EXHIBITION_PLATES.length > 7 ? (
                      <div className="pt-8 border-t border-dark-outline-variant/80">
                        <div className="flex items-baseline justify-between gap-4 mb-8">
                          <span
                            dir="ltr"
                            className="font-stat text-[11px] font-bold tracking-[0.2em] text-dark-accent-text"
                          >
                            EXTENDED ARCHIVE
                          </span>
                          <span className="font-label text-[12px] text-dark-on-surface-variant tabular-nums">
                            {toPersianDigits(EXHIBITION_PLATES.length - 7)} تابلوی تکمیلی
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                          {EXHIBITION_PLATES.slice(7).map((plate, idx) => {
                            const dirs = ["bottom", "right", "left"];
                            return (
                              <div key={plate.id} className="flex flex-col gap-3">
                                <ExhibitionPlate
                                  plate={plate}
                                  aspectClass="aspect-[4/3]"
                                  lensMode={lensMode}
                                  shutterDirection={dirs[idx % dirs.length]}
                                  delay={asymmetricDelay(idx, 0.08)}
                                  onOpen={() => openPlateById(plate.id)}
                                />
                                <p className="font-body text-[13px] leading-[1.8] text-dark-on-surface-variant">
                                  {plate.caption}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}
                  </Motion.div>
                ) : (
                  <Motion.div
                    key={`filtered-${category}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-label text-[13px] text-dark-on-surface-variant tabular-nums">
                        نمایش {toPersianDigits(visiblePlates.length)} تابلو در این دسته
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                      {visiblePlates.map((plate) => (
                        <div key={plate.id}>
                          <ExhibitionPlate
                            plate={plate}
                            aspectClass="aspect-[4/3]"
                            lensMode={lensMode}
                            onOpen={() => openPlateById(plate.id)}
                          />
                          <p className="mt-3 font-body text-[14px] leading-[1.8] text-dark-on-surface-variant">
                            {plate.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* 3. ARCHITECTURAL MATERIALS SPEC & INSTAGRAM */}
          <section className="py-14 md:py-20 bg-dark-surface">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    جزئیات ساختاری
                  </span>
                  <h2 className="mt-2 font-headline text-[26px] md:text-[34px] font-bold text-dark-on-surface">
                    متریال‌های اصلی <span className="text-dark-accent-text">فضای دات.</span>
                  </h2>
                </div>
                <a
                  href={DOT_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-md border border-dark-outline-variant bg-dark-surface-container-low font-label text-[13px] font-semibold text-dark-on-surface hover:border-neon-amber transition-colors"
                >
                  <Instagram className="h-4 w-4 text-dark-orange-text" aria-hidden="true" />
                  <span>گزارش‌های جدید در {DOT_BRAND.instagramHandle}</span>
                </a>
              </div>

              <div className="border-t border-dark-outline-variant divide-y divide-dark-outline-variant">
                {STUDIO_MATERIALS.map((mat, idx) => (
                  <Motion.div
                    key={mat.code}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: idx % 2 === 0 ? 32 : -32 }}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    viewport={DG_VIEWPORT}
                    transition={{
                      duration: reduce ? 0.2 : 0.72,
                      delay: reduce ? 0 : asymmetricDelay(idx, 0.13),
                      ease: DG_EASE_SNAP,
                    }}
                    className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline transition-colors hover:bg-dark-surface-container-low/40 px-2 -mx-2 rounded-md"
                  >
                    <span
                      dir="ltr"
                      className="md:col-span-2 font-stat text-[13px] font-bold tracking-[0.14em] text-dark-accent-text text-right transition-transform duration-200 group-hover:translate-x-1"
                    >
                      {mat.code}
                    </span>
                    <h3 className="md:col-span-4 font-headline text-[19px] font-bold text-dark-on-surface">
                      {mat.title}
                    </h3>
                    <p className="md:col-span-6 font-body text-[14px] leading-[1.8] text-dark-on-surface-variant">
                      {mat.note}
                    </p>
                  </Motion.div>
                ))}
              </div>
            </div>
          </section>

          <GalleryLightbox
            items={lightboxItems}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onChangeIndex={(next) => setLightboxIndex(next)}
          />
        </>
      )}
    </DotPageShell>
  );
}
