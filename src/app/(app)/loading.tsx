export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl animate-pulse px-4 py-6 sm:px-8 sm:py-8" aria-busy="true" aria-label="Loading">
      <div className="h-4 w-32 rounded bg-slate-200" />
      <div className="mt-3 h-8 w-72 rounded-lg bg-slate-200" />
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-24 rounded-2xl border border-slate-200 bg-white" />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="h-72 rounded-2xl border border-slate-200 bg-white lg:col-span-2" />
        <div className="h-72 rounded-2xl border border-slate-200 bg-white" />
      </div>
    </div>
  );
}
