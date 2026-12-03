/**
 * Install guidance for browsers that expose web push only to installed apps
 * (iOS/iPadOS Safari). Platform-owned. Rendered when push state is `needs-install`.
 */
import { cn } from '@/lib/utils';

const IOS_STEPS = [
  'دکمهٔ اشتراک‌گذاری (Share) را در نوار پایین Safari بزنید.',
  'گزینهٔ «افزودن به صفحهٔ اصلی» (Add to Home Screen) را انتخاب کنید.',
  'برنامه را از صفحهٔ اصلی باز کنید و اعلان‌ها را فعال کنید.',
];

const GENERIC_STEPS = [
  'از منوی مرورگر گزینهٔ نصب یا «افزودن به صفحهٔ اصلی» را انتخاب کنید.',
  'برنامه را از صفحهٔ اصلی باز کنید و اعلان‌ها را فعال کنید.',
];

export default function InstallToHomeScreenHint({ platform = 'ios', className }) {
  const steps = platform === 'ios' ? IOS_STEPS : GENERIC_STEPS;
  return (
    <section
      dir="rtl"
      lang="fa"
      data-push-install-hint={platform}
      className={cn('rounded-surface border bg-subtle p-4 text-sm leading-7', className)}
    >
      <h3 className="mb-2 font-medium">نصب برنامه برای دریافت اعلان</h3>
      <ol className="list-decimal space-y-1 ps-5 text-muted-foreground">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
