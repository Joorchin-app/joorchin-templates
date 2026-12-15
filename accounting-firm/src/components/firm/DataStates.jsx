import { AlertCircle, RefreshCw, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { cn } from "@/lib/utils";

export function ErrorNotice({ error, onRetry, className }) {
  const { lang } = useSite();
  const t = useCopy(lang);
  const message =
    error instanceof Error && error.message
      ? error.message
      : t.states.errorHint;

  return (
    <div
      role="alert"
      className={cn(
        "rounded-xl border border-border bg-card p-6 sm:p-8",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{
              backgroundColor: "var(--error-bg)",
              color: "var(--error-ink)",
            }}
          >
            <AlertCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <p className="text-base font-semibold text-foreground">
              {t.states.errorTitle}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {message}
            </p>
          </div>
        </div>
        {onRetry && (
          <Button
            type="button"
            variant="outline"
            onClick={() => onRetry()}
            className="pressable shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {t.states.retry}
          </Button>
        )}
      </div>
    </div>
  );
}

export function EmptyNotice({ title, hint, action, className }) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-col items-start justify-between gap-5 rounded-xl border border-dashed border-border bg-card/60 p-8 sm:flex-row sm:items-center",
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-subtle text-muted-foreground">
          <Inbox className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="text-base font-medium text-foreground">{title}</p>
          {hint && (
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {hint}
            </p>
          )}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function CardsSkeleton({ count = 3, columns = "md:grid-cols-3" }) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={cn("grid grid-cols-1 gap-6", columns)}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-xl border border-border bg-card p-6"
        >
          <div className="mb-5 aspect-[16/10] w-full animate-pulse rounded-lg bg-subtle" />
          <div className="mb-3 h-4 w-24 animate-pulse rounded bg-subtle" />
          <div className="mb-2.5 h-6 w-4/5 animate-pulse rounded bg-subtle" />
          <div className="mb-2 h-4 w-full animate-pulse rounded bg-subtle" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-subtle" />
        </div>
      ))}
    </div>
  );
}

export function RowsSkeleton({ count = 4 }) {
  return (
    <div aria-busy="true" aria-live="polite" className="divide-y divide-border border-y border-border">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12">
          <div className="h-6 w-48 animate-pulse rounded bg-subtle md:col-span-4" />
          <div className="space-y-2 md:col-span-6">
            <div className="h-4 w-full animate-pulse rounded bg-subtle" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-subtle" />
          </div>
          <div className="h-9 w-28 animate-pulse rounded-lg bg-subtle md:col-span-2 md:justify-self-end" />
        </div>
      ))}
    </div>
  );
}

export function MetricsSkeleton({ count = 4 }) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="grid grid-cols-2 gap-6 lg:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="space-y-2 border-t border-border pt-5">
          <div className="h-9 w-24 animate-pulse rounded bg-subtle" />
          <div className="h-4 w-32 animate-pulse rounded bg-subtle" />
          <div className="h-3.5 w-44 animate-pulse rounded bg-subtle" />
        </div>
      ))}
    </div>
  );
}

export function ProseSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-6">
      <div className="h-10 w-3/4 animate-pulse rounded bg-subtle" />
      <div className="h-5 w-1/2 animate-pulse rounded bg-subtle" />
      <div className="aspect-[16/9] w-full animate-pulse rounded-xl bg-subtle" />
      <div className="space-y-3 pt-4">
        <div className="h-4 w-full animate-pulse rounded bg-subtle" />
        <div className="h-4 w-11/12 animate-pulse rounded bg-subtle" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-subtle" />
      </div>
    </div>
  );
}
