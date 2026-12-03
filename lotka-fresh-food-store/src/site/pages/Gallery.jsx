import { image as managedImage } from "@/lib/images";
import { Link } from "@/site/lib/router";
import { ArrowLeft, Camera } from "lucide-react";
import Reveal from "@/site/components/Reveal";
import PageHero from "@/site/components/PageHero";
import { asset } from "@/site/lib/joorchin";
const SHOTS = [
  {
    src: asset(managedImage("images_hero_catch_jpg")),
    cap: "\u0635\u06CC\u062F \u0627\u0645\u0631\u0648\u0632 \u0631\u0648\u06CC \u06CC\u062E",
    sub: "\u0633\u0627\u0639\u062A \u06F6 \u0635\u0628\u062D\u060C \u0628\u0646\u062F\u0631\u0627\u0646\u0632\u0644\u06CC",
    tall: true
  },
  { src: asset(managedImage("images_gallery_shop_jpg")), cap: "\u067E\u06CC\u0634\u062E\u0648\u0627\u0646 \u0637\u0627\u0647\u0631\u062E\u0627\u0646\u06CC", sub: "\u0628\u0627\u0632\u0633\u0627\u0632\u06CC \u06F1\u06F4\u06F0\u06F4" },
  { src: asset(managedImage("images_cat_meat_jpg")), cap: "\u062A\u062E\u062A\u0647\u0654 \u06AF\u0648\u0634\u062A", sub: "\u0686\u0631\u0628\u06CC\u200C\u06AF\u06CC\u0631\u06CC \u062C\u0644\u0648\u06CC \u0645\u0634\u062A\u0631\u06CC" },
  { src: asset(managedImage("images_gallery_courier_jpg")), cap: "\u067E\u06CC\u06A9 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC", sub: "\u0628\u0627\u0645 \u0644\u0627\u0647\u06CC\u062C\u0627\u0646\u060C \u0633\u0627\u0639\u062A \u06F7 \u0635\u0628\u062D" },
  { src: asset(managedImage("images_cat_shrimp_jpg")), cap: "\u0645\u06CC\u06AF\u0648\u06CC \u062F\u0631\u0634\u062A", sub: "\u067E\u0627\u06A9\u200C\u0634\u062F\u0647 \u0648 \u0622\u0645\u0627\u062F\u0647" },
  { src: asset(managedImage("images_gallery_kitchen_jpg")), cap: "\u0633\u0641\u0627\u0631\u0634 \u0631\u0633\u062A\u0648\u0631\u0627\u0646\u200C\u0647\u0627", sub: "\u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u067E\u06CC\u0634 \u0627\u0632 \u0638\u0647\u0631" },
  { src: asset(managedImage("images_cat_chicken_jpg")), cap: "\u0645\u0631\u063A \u0628\u0648\u0645\u06CC \u0631\u0648\u062F\u0633\u0631", sub: "\u0647\u0645\u0627\u0646 \u0631\u0648\u0632 \u0642\u0637\u0639 \u0634\u062F\u0647" },
  { src: asset(managedImage("images_cat_salted_jpg")), cap: "\u0634\u0648\u0631 \u0648 \u062F\u0648\u062F\u06CC \u0633\u0646\u062A\u06CC", sub: "\u0633\u0627\u062D\u0644 \u0686\u0627\u0628\u06A9\u0633\u0631" },
  { src: asset(managedImage("images_cat_fish_jpg")), cap: "\u0645\u0627\u0647\u06CC \u0633\u0641\u06CC\u062F \u062E\u0632\u0631\u06CC", sub: "\u0686\u0634\u0645 \u0631\u0648\u0634\u0646\u060C \u067E\u0648\u0644\u06A9 \u0633\u0627\u0644\u0645" }
];
function GalleryPage() {
  return <div className="mx-auto max-w-[1400px] px-4 py-12">
      <PageHero
    tone="sea"
    eyebrow={<>{(/* @__PURE__ */ new Date()).toLocaleDateString("fa-IR")} · گالری واقعی</>}
    title={<>
            گالری <span className="outline-kraft">لوتکا</span>
          </>}
    lead="هیچ عکس استوکی اینجا نیست؛ همه تصاویر از پیشخوان، انبار سرد و مسیر ارسال خودمان است."
  >
        <Link href="/products" className="btn btn-fire">
          خرید از همین امروز
          <ArrowLeft size={16} />
        </Link>
      </PageHero>

      <div className="h-6" />

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {SHOTS.map((s, i) => <Reveal key={s.src + i} delay={i % 3 * 0.06} className="mb-4 break-inside-avoid">
            <figure className="group relative overflow-hidden border-2 border-pine bg-kraft-2">
              <img
    src={s.src}
    alt={s.cap}
    loading={i < 3 ? "eager" : "lazy"}
    className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${s.tall ? "h-[420px]" : "h-64"}`}
  />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-pine-900/92 via-pine-900/40 to-transparent p-4">
                <span>
                  <span className="block font-display text-xl text-kraft">{s.cap}</span>
                  <span className="text-[0.74rem] text-kraft/75">{s.sub}</span>
                </span>
                <Camera
    size={17}
    className="shrink-0 text-persimmon opacity-0 transition-opacity group-hover:opacity-100"
  />
              </figcaption>
            </figure>
          </Reveal>)}
      </div>
    </div>;
}
export {
  GalleryPage as default
};
