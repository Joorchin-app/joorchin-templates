import { AlertCircle, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Honest loading / error / empty states shared by every live-data section. */

export function LoadingState({ label = "در حال بارگذاری…" }) {
  return (
    <div
      role="status"
      aria-busy="true"
      className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-8 text-muted-foreground"
    >
      <Sprout className="size-6 shrink-0 animate-pulse text-primary" aria-hidden />
      <p>{label}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  const message =
    error instanceof Error && error.message
      ? error.message
      : "دریافت اطلاعات از سرور فروشگاه انجام نشد. اتصال را بررسی کنید و دوباره تلاش کنید.";
  return (
    <div
      role="alert"
      className="rounded-2xl border border-destructive/40 bg-card px-5 py-8"
    >
      <p className="flex items-start gap-2 font-medium text-state-error-ink">
        <AlertCircle className="mt-1 size-5 shrink-0" aria-hidden />
        <span>
          مشکلی در بارگذاری پیش آمد.
          <span className="block pt-1 text-sm font-normal text-muted-foreground">{message}</span>
        </span>
      </p>
      {onRetry ? (
        <Button type="button" variant="outline" className="mt-4" onClick={onRetry}>
          تلاش دوباره
        </Button>
      ) : null}
    </div>
  );
}

export function EmptyState({ title, body, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-10 text-center">
      <Sprout className="mx-auto size-8 text-primary" aria-hidden />
      <h3 className="pt-3 text-lg font-bold">{title}</h3>
      {body ? <p className="mx-auto max-w-md pt-2 text-sm leading-8 text-muted-foreground">{body}</p> : null}
      {action ? <div className="pt-5">{action}</div> : null}
    </div>
  );
}

export function StateBlock({ isLoading, error, onRetry, isEmpty, loadingLabel, empty }) {
  if (isLoading) return <LoadingState label={loadingLabel} />;
  if (error) return <ErrorState error={error} onRetry={onRetry} />;
  if (isEmpty) return empty;
  return null;
}
