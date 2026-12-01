import { Link, useLocation } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';

export default function LoginPrompt({ text = 'چک‌های شما خصوصی است و فقط پس از ورود با شماره موبایل نمایش داده می‌شود.' }) {
  const location = useLocation();
  const next = encodeURIComponent(location.pathname + location.search);
  return (
    <section className="rounded-xl border border-neutral-300 bg-white p-8 text-center" data-testid="login-prompt">
      <LogIn className="mx-auto mb-3 size-9 text-brand-600" aria-hidden="true" />
      <h2 className="cheque-heading text-xl font-semibold text-ink">برای ادامه وارد شوید</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">{text}</p>
      <Link to={`/auth/login?next=${next}`} className={`${buttonVariants()} mt-5 inline-flex min-h-11 items-center px-5`}>
        ورود با کد یکبارمصرف
      </Link>
    </section>
  );
}
