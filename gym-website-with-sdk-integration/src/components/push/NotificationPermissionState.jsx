/**
 * Read-only explanation of the current push state. Platform-owned.
 * Pair with usePushNotifications(): <NotificationPermissionState state={push.state} />.
 */
import { cn } from '@/lib/utils';

const COPY = {
  unsupported: {
    tone: 'muted',
    title: 'اعلان‌ها در این مرورگر پشتیبانی نمی‌شود',
    body: 'می‌توانید از مرورگر دیگری استفاده کنید یا اعلان‌ها را از راه دیگری دریافت کنید.',
  },
  'needs-install': {
    tone: 'muted',
    title: 'برای دریافت اعلان، اول برنامه را نصب کنید',
    body: 'در این دستگاه اعلان‌ها فقط بعد از افزودن سایت به صفحهٔ اصلی کار می‌کنند.',
  },
  default: {
    tone: 'muted',
    title: 'اعلان‌ها خاموش است',
    body: 'با فعال‌سازی، پیام‌های مهم را همان لحظه دریافت می‌کنید.',
  },
  denied: {
    tone: 'warning',
    title: 'اعلان‌ها در مرورگر مسدود شده است',
    body: 'اجازهٔ اعلان را از تنظیمات سایت در مرورگر روشن کنید و صفحه را دوباره باز کنید.',
  },
  subscribed: {
    tone: 'ok',
    title: 'اعلان‌ها روی این دستگاه فعال است',
    body: 'هر زمان بخواهید می‌توانید آن را خاموش کنید.',
  },
};

const DOT = {
  muted: 'bg-muted-foreground/50',
  warning: 'bg-destructive',
  ok: 'bg-primary',
};

export default function NotificationPermissionState({ state, error, className }) {
  const copy = COPY[state] ?? COPY.unsupported;
  return (
    <div
      role="status"
      aria-live="polite"
      dir="rtl"
      lang="fa"
      data-push-state={state}
      className={cn('flex items-start gap-3 text-sm leading-7', className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          'mt-3 size-2 shrink-0 rounded-pill transition-colors duration-200 ease-out motion-reduce:transition-none',
          DOT[copy.tone],
        )}
      />
      <div className="min-w-0">
        <p className="font-medium">{copy.title}</p>
        <p className="text-muted-foreground">{copy.body}</p>
        {error ? (
          <p className="text-destructive">
            فعال‌سازی انجام نشد. دوباره تلاش کنید.
          </p>
        ) : null}
      </div>
    </div>
  );
}
