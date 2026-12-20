import { photo } from "@/lib/images";
import { Link } from "react-router-dom";
import Reveal from "@/components/site/Reveal";
import { useStore } from "@/lib/content";

type Shot = { image: string; caption: string };

export default function GalleryPage() {
  const shots = useStore().readContent<Shot[]>("gallery");

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <header className="border-b-4 border-pine pb-8">
        <span className="eyebrow text-persimmon">گالری</span>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.2] text-pine">
          صبح‌های لوتکا، بی‌فیلتر
        </h1>
        <p className="mt-4 max-w-2xl text-[0.97rem] leading-8 text-ink-soft">
          هیچ‌کدام از این قاب‌ها استودیویی نیست؛ همان چیزی است که ساعت شش صبح
          جلوی دوربین آمده.
        </p>
      </header>

      {shots.length === 0 ? (
        <div className="mt-8 border border-dashed border-kraft-line bg-kraft/50 px-6 py-16 text-center">
          <p className="font-display text-xl text-pine">هنوز عکسی اضافه نشده</p>
          <p className="mt-2 text-sm text-ink-soft">
            از پنل مدیریت می‌توانید تصاویر گالری را اضافه کنید.
          </p>
          <Link to="/admin/login" className="btn-outline mt-6">
            ورود مدیران
          </Link>
        </div>
      ) : (
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((shot, i) => (
            <Reveal
              key={shot.image + i}
              delay={Math.min(i * 0.05, 0.3)}
              className={i % 5 === 0 ? "sm:col-span-2 sm:row-span-1" : ""}
            >
              <figure className="group relative aspect-[3/2] overflow-hidden border border-kraft-line bg-kraft-deep">
                <img
                  src={photo(shot.image)}
                  alt={shot.caption}
                  width={411}
                  height={398}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pb-4 pt-10 text-[0.85rem] text-kraft">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
