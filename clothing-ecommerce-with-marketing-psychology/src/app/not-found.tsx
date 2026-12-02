import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="label text-vermilion">Error 404 — not in the index</p>
      <h1 className="display mt-5 text-[clamp(2.5rem,9vw,6rem)] leading-none">
        That page has been <em className="italic">sold out</em>.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
        The link is old or the piece was retired. Everything currently in stock lives in the
        index.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-ink">
          Back to the campaign
        </Link>
        <Link href="/shop" className="btn-outline">
          Open the index
        </Link>
      </div>
    </main>
  );
}
