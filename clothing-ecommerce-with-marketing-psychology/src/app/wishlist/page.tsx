import Link from "next/link";
import { cookies } from "next/headers";
import { wishlistFor } from "@/lib/cart";
import { listProducts } from "@/lib/catalog";
import { ProductCard, Eyebrow } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "Saved pieces" };

export default async function WishlistPage() {
  const store = await cookies();
  const sid = store.get("jt_sid")?.value;
  const ids = sid ? await wishlistFor(sid) : [];
  const all = await listProducts({});
  const saved = all.filter((p) => ids.includes(p.id));

  return (
    <main className="mx-auto max-w-[1600px] px-4 md:px-8">
      <header className="border-b border-ink py-10 md:py-14">
        <Eyebrow tone="vermilion">Saved — {saved.length} {saved.length === 1 ? "piece" : "pieces"}</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h1 className="display text-[clamp(2.5rem,7vw,5.5rem)] leading-none">Your shortlist</h1>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Saved pieces are held for 30 days. If one sells out we will tell you the moment it
            comes back.
          </p>
        </div>
      </header>

      <div className="py-12">
        {saved.length === 0 ? (
          <div className="border border-rule px-6 py-20 text-center">
            <p className="display text-3xl">Nothing saved yet.</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              Tap the heart on any piece and it will wait here — with its price, its stock and
              its reviews.
            </p>
            <Link href="/shop" className="btn-ink mt-7">
              Browse the index
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
            {saved.map((p, i) => (
              <ProductCard key={p.id} product={p} delay={i * 0.05} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
