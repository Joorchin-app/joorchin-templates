export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl animate-pulse px-5 py-16">
      <div className="h-3 w-32 rounded bg-ice-deep" />
      <div className="mt-5 h-14 w-2/3 rounded bg-ice-deep" />
      <div className="mt-4 h-5 w-1/2 rounded bg-ice-deep" />
      <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[4/5] rounded-xl bg-ice-deep" />
            <div className="mt-3 h-4 w-3/4 rounded bg-ice-deep" />
          </div>
        ))}
      </div>
    </div>
  );
}
