import Link from "next/link";
import { listProducts } from "@/lib/catalog";
import { ProductCard, Reveal, SectionHead, Eyebrow } from "@/components/ui";
import IndexList from "@/components/home/IndexList";

export const dynamic = "force-dynamic";

const FACTS = [
  ["01", "Free standard shipping over $250"],
  ["02", "30-day free returns, prepaid"],
  ["03", "Repairs for the life of the garment"],
  ["04", "Runs of 120 — never restocked twice"],
];

const CRAFT = [
  ["Biella, Italy", "Double-face wool woven on looms that have run since 1924. No lining, no glue, hand-felled edges."],
  ["Hawick, Scotland", "18.5-micron merino knitted at 12 gauge in soft border water — the reason it feels this soft."],
  ["Florence, Italy", "Vegetable-tanned leather, eight weeks in the pit, burnished by a four-person workshop."],
];

export default async function HomePage() {
  const all = await listProducts({});
  const fresh = [...all].sort((a, b) => b.id - a.id).slice(0, 4);

  return (
    <main>
      {/* ---------------------------------------------------------- hero */}
      <section className="relative isolate overflow-hidden border-b border-ink">
        <div className="absolute inset-0 -z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/campaign-hero.jpg"
            alt="J-T autumn campaign: wool overcoat and silk slip dress in a plaster studio"
            className="h-full w-full object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/85 to-paper/5 md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/70 via-transparent to-paper/30" />
        </div>

        <div className="mx-auto grid min-h-[78vh] max-w-[1600px] items-end px-4 pb-10 pt-24 md:px-8 md:pb-14 md:pt-32">
          <div className="max-w-3xl rise">
            <Eyebrow tone="vermilion">Autumn Index No. 04 — the campaign</Eyebrow>
            <h1 className="display mt-5 text-[clamp(2.75rem,9vw,7.5rem)] leading-[0.92]">
              Cut for the walk
              <br />
              between <em className="italic">seasons</em>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80 md:text-lg">
              Double-face wool with nothing between you and the cloth. Bias-cut silk that moves
              half a beat behind you. Made in runs of 120, numbered, and repairable for as long as
              you own it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/men" className="btn-ink">
                Shop men
              </Link>
              <Link href="/women" className="btn-outline">
                Shop women
              </Link>
              <Link href="/shop?sort=newest" className="label-lg self-center link-underline hover:text-vermilion">
                See what is new →
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-ink bg-paper/85 backdrop-blur-sm">
          <dl className="mx-auto grid max-w-[1600px] grid-cols-2 md:grid-cols-4">
            {FACTS.map(([n, t], i) => (
              <div
                key={n}
                className={`px-4 py-4 md:px-8 ${i > 0 ? "border-l border-rule" : ""} ${
                  i === 2 ? "border-l-0 md:border-l" : ""
                } ${i > 1 ? "border-t border-rule md:border-t-0" : ""}`}
              >
                <dt className="num label text-vermilion">{n}</dt>
                <dd className="mt-1.5 text-[13px] leading-snug text-ink/85">{t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------- the index */}
      <section className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
        <SectionHead
          index="01 — Catalogue"
          title="The index"
          note="Seven pieces in stock this season. Prices include duties; nothing goes on sale twice."
          href="/shop"
          hrefLabel="Open the full index"
        />
        <div className="mt-8">
          <IndexList items={all} />
        </div>
      </section>

      {/* ------------------------------------------------------ categories */}
      <section className="border-y border-ink bg-band">
        <div className="mx-auto grid max-w-[1600px] md:grid-cols-2">
          {[
            {
              href: "/men",
              eyebrow: "Wardrobe 01",
              title: "Men",
              copy: "Outerwear, knitwear and shirting cut with room to move.",
              img: "/images/p-overcoat-3.jpg",
              pos: "object-center",
            },
            {
              href: "/women",
              eyebrow: "Wardrobe 02",
              title: "Women",
              copy: "Bias silk, high-waisted tailoring and cashmere that layers.",
              img: "/images/p-slip-dress.jpg",
              pos: "object-top",
            },
          ].map((c, i) => (
            <Link
              key={c.title}
              href={c.href}
              className={`group relative block aspect-[4/5] overflow-hidden md:aspect-[4/4.4] ${
                i === 1 ? "md:border-l md:border-ink" : ""
              } border-t border-ink md:border-t-0`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.img}
                alt={c.title}
                className={`absolute inset-0 h-full w-full object-cover ${c.pos} transition-transform duration-[1200ms] ease-out group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-paper md:p-8">
                <p className="label text-paper/70">{c.eyebrow}</p>
                <p className="display mt-2 text-5xl md:text-7xl">{c.title}</p>
                <p className="mt-2 max-w-sm text-sm text-paper/85">{c.copy}</p>
                <span className="label mt-4 inline-block border-b border-paper/60 pb-1">
                  Enter wardrobe →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- new in */}
      <section className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-24">
        <SectionHead
          index="02 — Just landed"
          title="New this week"
          note="Photographed in daylight on the atelier wall, exactly as they ship."
          href="/shop?sort=newest"
        />
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
          {fresh.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 0.06} />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- editorial */}
      <section className="border-y border-ink bg-band py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-4 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <Eyebrow tone="vermilion">03 — How it is made</Eyebrow>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,4rem)] leading-[1.02]">
                Three mills. No middlemen. <em className="italic">One price list</em>.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80">
                We buy cloth direct from the mill, cut it in a workshop we visit every month, and
                sell it without a wholesale layer. That is why a 640-gram double-face overcoat
                costs $620 here and $1,100 in a department store.
              </p>
              <Link href="/shop" className="btn-outline mt-8">
                Read the making notes
              </Link>
            </div>

            <ol className="border-t border-ink">
              {CRAFT.map(([place, text], i) => (
                <Reveal key={place} delay={i * 0.08}>
                  <li className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-rule py-6">
                    <span className="num label text-vermilion">0{i + 1}</span>
                    <div>
                      <p className="display text-2xl">{place}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- proof */}
      <section className="mx-auto max-w-[1600px] px-4 py-16 md:px-8 md:py-20">
        <div className="grid gap-6 border border-ink p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <Eyebrow>04 — What clients say</Eyebrow>
            <blockquote className="display mt-4 text-2xl leading-snug md:text-4xl">
              “Four weeks of daily wear and the shoulders still look cut. The hand-felled edges
              are the tell — <em className="italic">no lining means nothing to bunch up</em>.”
            </blockquote>
            <p className="label mt-5 text-muted">
              Daniel R. — Portland, OR · Verified purchase · Ashgrove Overcoat
            </p>
          </div>
          <div className="flex flex-col justify-end gap-4 border-t border-rule pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            {[
              ["4.8", "Average rating across 24 reviews"],
              ["96%", "Of buyers would recommend"],
              ["30 days", "Free returns, prepaid label"],
            ].map(([big, small]) => (
              <div key={big} className="border-b border-rule pb-3 last:border-0">
                <p className="num display text-4xl">{big}</p>
                <p className="label mt-1 text-muted">{small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
