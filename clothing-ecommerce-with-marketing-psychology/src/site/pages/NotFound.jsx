import { Link } from "@/site/lib/router";
function NotFoundPage() {
  return <main className="mx-auto max-w-[1600px] px-4 py-24 md:px-8">
      <div className="border border-ink px-6 py-20 text-center">
        <p className="num label text-vermilion">404</p>
        <p className="display mt-4 text-4xl">That page is not in the index.</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          The piece you were looking for has left the catalogue. Try the index, or head back to the
          campaign.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn-ink">
            Open the index
          </Link>
          <Link href="/" className="btn-outline">
            Back to the campaign
          </Link>
        </div>
      </div>
    </main>;
}
export {
  NotFoundPage
};
