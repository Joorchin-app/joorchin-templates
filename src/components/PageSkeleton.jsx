/**
 * Suspense fallback for a lazily-loaded page — brand shimmer skeleton (RTL).
 * The `data-testid` is kept for the platform's loading-state checks.
 */
export default function PageSkeleton() {
  return (
    <div
      lang="fa"
      dir="rtl"
      className="mx-auto w-full max-w-6xl space-y-6 px-4 py-10 sm:px-6"
      data-testid="loading-state"
      aria-busy="true"
      aria-label="در حال بارگذاری صفحه"
    >
      <div className="space-y-3">
        <div className="cv-skeleton h-4 w-28 rounded-full" />
        <div className="cv-skeleton h-9 w-64 max-w-full rounded-xl" />
        <div className="cv-skeleton h-4 w-96 max-w-full rounded-full" />
      </div>
      <div className="cv-skeleton h-44 w-full rounded-[1.75rem]" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="cv-skeleton h-32 rounded-[1.25rem]" />
        ))}
      </div>
      <span className="sr-only">در حال بارگذاری…</span>
    </div>
  );
}
