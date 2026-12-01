/**
 * The one correct way to ask for notification permission. Platform-owned.
 *
 * Permission is requested only from the button's click handler — never on
 * mount. Share one hook between components by passing `push`:
 *   const push = usePushNotifications();
 *   <EnableNotificationsButton push={push} />
 */
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePushNotifications, detectPlatform } from '@/api/plugins/push';
import NotificationPermissionState from './NotificationPermissionState';
import InstallToHomeScreenHint from './InstallToHomeScreenHint';

export default function EnableNotificationsButton({
  push,
  topics,
  benefit = 'پیام‌های مهم را همان لحظه روی همین دستگاه دریافت کنید.',
  enableLabel = 'فعال‌سازی اعلان‌ها',
  disableLabel = 'خاموش کردن اعلان‌ها',
  fallback = null,
  className,
}) {
  const own = usePushNotifications({ topics });
  const { state, loading, error, subscribe, unsubscribe } = push ?? own;

  if (state === 'unsupported') return fallback;

  return (
    <div dir="rtl" lang="fa" className={cn('flex flex-col items-start gap-3', className)}>
      {state === 'default' ? <p className="text-sm leading-7">{benefit}</p> : null}
      <NotificationPermissionState state={state} error={error} />
      {state === 'needs-install' ? (
        <InstallToHomeScreenHint platform={detectPlatform(navigator)} />
      ) : null}
      {state === 'default' ? (
        <Button
          type="button"
          className="min-h-11 active:scale-[0.97] transition-[transform,background-color,color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:active:scale-100"
          disabled={loading}
          aria-busy={loading}
          onClick={subscribe}
        >
          {loading ? 'در حال فعال‌سازی…' : enableLabel}
        </Button>
      ) : null}
      {state === 'subscribed' ? (
        <Button
          type="button"
          variant="outline"
          className="min-h-11 active:scale-[0.97] transition-[transform,background-color,color,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none motion-reduce:active:scale-100"
          disabled={loading}
          aria-busy={loading}
          onClick={unsubscribe}
        >
          {loading ? 'در حال خاموش کردن…' : disableLabel}
        </Button>
      ) : null}
      {state === 'denied' ? fallback : null}
    </div>
  );
}
