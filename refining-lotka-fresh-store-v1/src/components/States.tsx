import type { ReactNode } from "react";

export function SectionLabel({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="rule-label eyebrow w-full max-w-md text-crest">
      {index ? <span className="num text-clay">{index}</span> : null}
      <span>{children}</span>
    </p>
  );
}

export function ErrorState({
  title = "بارگذاری ناموفق بود",
  message,
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-line bg-paper/80 p-8 text-center"
    >
      <p className="font-heading text-lg font-bold text-ink">{title}</p>
      {message ? <p className="mt-2 text-sm text-ink-soft">{message}</p> : null}
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-full bg-deep px-6 py-2.5 text-sm font-bold text-ice transition hover:bg-ink"
        >
          تلاش دوباره
        </button>
      ) : null}
    </div>
  );
}

export function EmptyState({ title, message }: { title: string; message?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-paper/60 p-10 text-center">
      <p className="font-heading text-lg font-bold text-ink">{title}</p>
      {message ? <p className="mt-2 text-sm text-ink-soft">{message}</p> : null}
    </div>
  );
}

export function CardSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[4/5] rounded-xl bg-ice-deep" />
          <div className="mt-3 h-4 w-3/4 rounded bg-ice-deep" />
          <div className="mt-2 h-4 w-1/2 rounded bg-ice-deep" />
        </div>
      ))}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="border-b border-line bg-paper/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.15] text-ink">
          {title}
        </h1>
        {intro ? (
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">{intro}</p>
        ) : null}
      </div>
    </header>
  );
}
