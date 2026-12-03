import { Link } from "@/lib/router";
import { listProducts } from "@/lib/data";
import { ProductCard, Eyebrow, Reveal } from "@/components/ui";

export const dynamic = "force-dynamic";

type Config = {
  gender: "men" | "women";
  index: string;
  eyebrow: string;
  headline: React.ReactNode;
  intro: string;
  hero: string;
  heroPos: string;
  categories: Array<{ label: string; category: string; img: string }>;
  quote: string;
  quoteBy: string;
  notes: Array<[string, string]>;
};

export default async function GenderLanding({ config }: { config: Config }) {
  const items = await listProducts({ gender: config.gender, sort: "featured" });

  return (
    <main>
      {/* hero */}
      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-[1600px] items-stretch md:grid-cols-[45%_55%]">
          <div className="relative min-h-[52vh] overflow-hidden bg-band md:min-h-[70vh]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={config.hero}
              alt={config.eyebrow}
              className={`absolute inset-0 h-full w-full object-cover ${config.heroPos}`}
            />
          </div>

          <div className="flex flex-col justify-center border-t border-ink px-5 py-12 md:border-l md:border-t-0 md:px-12 md:py-16">
            <Eyebrow tone="vermilion">{config.eyebrow}</Eyebrow>
            <h1 className="display mt-5 text-[clamp(2.4rem,6vw,5rem)] leading-[0.98]">
              {config.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80">{config.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/shop?gender=${config.gender}&sort=newest`} className="btn-ink">
                Shop new in
              </Link>
              <Link href={`/shop?gender=${config.gender}`} className="btn-outline">
                The full index
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 border-t border-rule pt-5">
              {config.notes.map(([k, v]) => (
                <div key={k} className="pr-4">
                  <dt className="label text-vermilion">{k}</dt>
                  <dd className="mt-1.5 text-[13px] leading-snug text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* categories */}
      <section className="mx-auto max-w-[1600px] px-4 py-14 md:px-8 md:py-20">
        <div className="flex items-baseline justify-between border-b border-ink pb-4">
          <div className="flex items-baseline gap-5">
            <span className="label text-vermilion">{config.index}</span>
            <h2 className="display text-3xl md:text-5xl">Shop by category</h2>
          </div>
          <Link href={`/shop?gender=${config.gender}`} className="label-lg link-underline hover:text-vermilion">
            All {items.length} pieces →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {config.categories.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.07}>
              <Link
                href={`/shop?gender=${config.gender}&category=${c.category}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-band">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.img}
                    alt={c.label}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                  <span className="display absolute bottom-5 left-5 text-3xl text-paper">
                    {c.label}
                  </span>
                </div>
                <span className="label mt-3 block text-muted group-hover:text-vermilion">
                  Enter →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* products */}
      <section className="border-t border-ink bg-band py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-4 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
            <div className="flex items-baseline gap-5">
              <span className="label text-vermilion">{config.index} — in stock</span>
              <h2 className="display text-3xl md:text-5xl">The wardrobe</h2>
            </div>
            <p className="text-sm text-muted">Numbered, repairable, made in runs of 120.</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </section>

      {/* quote */}
      <section className="mx-auto max-w-[1100px] px-4 py-16 text-center md:py-24">
        <Eyebrow tone="vermilion">From the atelier</Eyebrow>
        <blockquote className="display mt-6 text-[clamp(1.75rem,4vw,3rem)] leading-snug">
          “{config.quote}”
        </blockquote>
        <p className="label mt-6 text-muted">{config.quoteBy}</p>
        <Link href="/shop" className="btn-outline mt-9">
          See everything in stock
        </Link>
      </section>
    </main>
  );
}
