import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertTriangle, Bell, Loader2, LogOut, MessageSquareText, Send } from 'lucide-react';
import { useEntityList, useEntityMutation } from '@/api/hooks';
import { logout, hasAuthToken } from '@/api/plugins/auth';
import { getBotLink, isTelegramEnabled } from '@/api/plugins/telegram';
import { unreadCount } from '@/api/plugins/notifications';
import { toLatinDigits, isAuthError } from '@/lib/cheque';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import LoginPrompt from '@/components/LoginPrompt';

function useUnread() {
  const [unread, setUnread] = useState(null);
  useEffect(() => {
    let alive = true;
    unreadCount()
      .then((res) => {
        if (!alive) return;
        const n = Number(res?.unread ?? res?.count ?? res?.data?.unread ?? res?.data?.count);
        setUnread(Number.isFinite(n) ? n : null);
      })
      .catch(() => {
        if (alive) setUnread(null);
      });
    return () => {
      alive = false;
    };
  }, []);
  return unread;
}

function Form({ row, onSaved }) {
  const mutation = useEntityMutation('reminderpreference');
  const unread = useUnread();
  const [smsEnabled, setSmsEnabled] = useState(Boolean(row?.smsEnabled));
  const [telegramEnabled, setTelegramEnabled] = useState(Boolean(row?.telegramEnabled));
  const [phone, setPhone] = useState(row?.phone || '');
  const [daysBefore, setDaysBefore] = useState(String(row?.daysBefore ?? 3));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saved, setSaved] = useState(false);
  const [botLink, setBotLink] = useState(null);
  const [botReady, setBotReady] = useState(null);
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const enabled = await isTelegramEnabled();
        if (!alive) return;
        setBotReady(Boolean(enabled));
        if (enabled) setBotLink(await getBotLink('cheque_reminder'));
      } catch {
        if (alive) setBotReady(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const touch = (fn) => (v) => {
    setSaved(false);
    fn(v);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    setSaved(false);
    const next = {};
    const p = toLatinDigits(phone).replace(/\s/g, '');
    const d = Number(toLatinDigits(daysBefore));
    if (smsEnabled && !/^09\d{9}$/.test(p)) next.phone = 'برای پیامک، شماره موبایل را با فرمت ۰۹۱۲۱۲۳۴۵۶۷ وارد کنید.';
    else if (p && !/^09\d{9}$/.test(p)) next.phone = 'شماره موبایل معتبر نیست.';
    if (!Number.isInteger(d) || d < 0 || d > 30) next.daysBefore = 'تعداد روز باید عددی صحیح بین ۰ تا ۳۰ باشد.';
    setErrors(next);
    if (Object.keys(next).length) return;
    const data = { smsEnabled, telegramEnabled, phone: p, daysBefore: d };
    const callbacks = {
      onSuccess: () => {
        setSaved(true);
        onSaved?.();
      },
      onError: (err) => setServerError(err?.message || 'ذخیره انجام نشد. دوباره تلاش کنید.'),
    };
    const id = row?._id || row?.id;
    mutation.mutate(id ? { action: 'update', id, data } : { action: 'create', data }, callbacks);
  };

  const doLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
    } catch {
      /* session is cleared locally regardless */
    }
    navigate('/auth/login', { replace: true });
  };

  const busy = mutation.isPending;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <section aria-labelledby="sms-h" className="space-y-3 rounded-xl border border-neutral-300 bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <MessageSquareText className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" />
            <div>
              <h2 id="sms-h" className="cheque-heading font-semibold">یادآوری پیامکی</h2>
              <p className="text-sm text-muted">پیامک چند روز پیش از سررسید چک‌های در انتظار.</p>
            </div>
          </div>
          <Switch checked={smsEnabled} onCheckedChange={touch(setSmsEnabled)} aria-labelledby="sms-h" disabled={busy} className="min-h-6" />
        </div>
        <p role="note" className="rounded-xl bg-surface p-3 text-sm text-ink">
          وضعیت اتصال: پیامک هنوز متصل نشده است. ترجیح شما ذخیره می‌شود، اما ارسال واقعی پیامک تا زمانی که مدیر سایت سرویس پیامک را متصل و فعال کند انجام نخواهد شد.
        </p>
        <div>
          <Label htmlFor="s-phone">شماره موبایل</Label>
          <Input
            id="s-phone"
            type="tel"
            inputMode="numeric"
            dir="ltr"
            placeholder="09121234567"
            value={phone}
            disabled={busy}
            onChange={(e) => touch(setPhone)(e.target.value)}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={errors.phone ? 's-phone-err' : undefined}
            className="mt-1 min-h-11 text-start"
          />
          {errors.phone ? <p id="s-phone-err" role="alert" className="mt-1 text-sm text-state-error-ink">{errors.phone}</p> : null}
        </div>
      </section>

      <section aria-labelledby="tg-h" className="space-y-3 rounded-xl border border-neutral-300 bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <Send className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" />
            <div>
              <h2 id="tg-h" className="cheque-heading font-semibold">اعلان تلگرام</h2>
              <p className="text-sm text-muted">دریافت اعلان در موضوع «یادآوری چک».</p>
            </div>
          </div>
          <Switch checked={telegramEnabled} onCheckedChange={touch(setTelegramEnabled)} aria-labelledby="tg-h" disabled={busy} className="min-h-6" />
        </div>
        {botReady === false ? (
          <p role="note" className="rounded-xl bg-surface p-3 text-sm text-ink">
            ربات تلگرام هنوز توسط مدیر سایت متصل نشده است؛ پس از اتصال می‌توانید عضو شوید.
          </p>
        ) : null}
        {botReady && botLink ? (
          <a
            href={botLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-xl border border-brand-600 px-4 text-sm font-medium text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            عضویت در ربات تلگرام
          </a>
        ) : null}
      </section>

      <section aria-labelledby="days-h" className="space-y-3 rounded-xl border border-neutral-300 bg-white p-5">
        <div className="flex items-start gap-3">
          <Bell className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" />
          <div>
            <h2 id="days-h" className="cheque-heading font-semibold">زمان یادآوری</h2>
            <p className="text-sm text-muted">چند روز پیش از سررسید یادآوری شود؟</p>
          </div>
        </div>
        <div>
          <Label htmlFor="s-days">روز پیش از سررسید</Label>
          <Input
            id="s-days"
            inputMode="numeric"
            dir="ltr"
            value={daysBefore}
            disabled={busy}
            onChange={(e) => touch(setDaysBefore)(e.target.value)}
            aria-invalid={errors.daysBefore ? 'true' : undefined}
            aria-describedby={errors.daysBefore ? 's-days-err' : undefined}
            className="mt-1 min-h-11 text-start"
          />
          {errors.daysBefore ? <p id="s-days-err" role="alert" className="mt-1 text-sm text-state-error-ink">{errors.daysBefore}</p> : null}
        </div>
      </section>

      {serverError ? (
        <p role="alert" className="rounded-xl border border-state-error-ink bg-white p-3 text-sm text-state-error-ink">{serverError}</p>
      ) : null}
      {saved ? <p role="status" className="rounded-xl bg-brand-50 p-3 text-sm text-brand-900">تنظیمات ذخیره شد.</p> : null}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" className="min-h-11 flex-1" disabled={busy}>
          {busy ? (<><Loader2 className="size-4 animate-spin" aria-hidden="true" /> در حال ذخیره…</>) : 'ذخیره تنظیمات'}
        </Button>
        <Button type="button" variant="outline" className="min-h-11" onClick={doLogout} disabled={loggingOut}>
          <LogOut className="size-4" aria-hidden="true" />
          {loggingOut ? 'در حال خروج…' : 'خروج از حساب'}
        </Button>
      </div>
      <Link
        to="/notifications/inbox"
        className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-neutral-300 bg-white p-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        <span className="flex items-center gap-3">
          <Bell className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
          <span>
            <span className="block font-semibold text-ink">صندوق اعلان‌ها</span>
            <span className="block text-muted">اعلان‌های درون‌برنامه و یادآوری‌های ارسال‌شده را ببینید.</span>
          </span>
        </span>
        <span className="shrink-0 font-medium text-brand-700">
          {unread > 0 ? `${new Intl.NumberFormat('fa-IR').format(unread)} خوانده‌نشده` : 'مشاهده'}
        </span>
      </Link>
    </form>
  );
}

export default function Settings() {
  const signedIn = hasAuthToken();
  const list = useEntityList('reminderpreference', { limit: 1 }, { enabled: signedIn });
  const rows = Array.isArray(list.data) ? list.data : [];

  let body;
  if (!signedIn) {
    body = (
      <div className="grid items-stretch gap-5 md:grid-cols-2">
        <LoginPrompt text="تنظیمات یادآوری فقط پس از ورود با شماره موبایل در دسترس است." />
        <section aria-labelledby="s-preview-h" className="rounded-xl border border-neutral-300 bg-white p-6">
          <h2 id="s-preview-h" className="cheque-heading font-semibold">پس از ورود چه چیزی تنظیم می‌شود؟</h2>
          <ul className="mt-3 space-y-3 text-sm leading-7 text-muted">
            <li className="flex gap-3"><MessageSquareText className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" /><span>یادآوری پیامکی با شماره موبایل شما</span></li>
            <li className="flex gap-3"><Send className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" /><span>اعلان تلگرام در موضوع «یادآوری چک»</span></li>
            <li className="flex gap-3"><Bell className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" /><span>تعداد روز پیش از سررسید برای ارسال یادآوری</span></li>
          </ul>
        </section>
      </div>
    );
  } else if (list.isLoading) {
    body = (
      <div role="status" aria-live="polite" className="space-y-3" data-testid="loading">
        <span className="sr-only">در حال بارگذاری…</span>
        <div className="h-40 animate-pulse rounded-xl bg-surface" />
        <div className="h-40 animate-pulse rounded-xl bg-surface" />
      </div>
    );
  } else if (list.isError) {
    body = isAuthError(list.error) ? (
      <Navigate to="/auth/login?next=%2Fsettings" replace />
    ) : list.error?.status === 403 ? (
      <div role="alert" className="rounded-xl border border-state-error-ink bg-white p-5 text-sm text-state-error-ink" data-testid="denied-state">
        <p className="font-semibold">دسترسی مجاز نیست</p>
        <p className="mt-1">حساب شما اجازهٔ دیدن این تنظیمات را ندارد.</p>
      </div>
    ) : (
      <div role="alert" className="rounded-xl border border-state-error-ink bg-white p-5 text-sm text-state-error-ink" data-testid="error-state">
        <div className="flex items-start gap-2">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">خطا در دریافت تنظیمات</p>
            <p className="mt-1">{list.error?.message || 'دوباره تلاش کنید.'}</p>
            <Button type="button" variant="outline" className="mt-3 min-h-11" onClick={() => list.refetch()}>تلاش دوباره</Button>
          </div>
        </div>
      </div>
    );
  } else {
    body = <Form key={rows[0]?._id || rows[0]?.id || 'new'} row={rows[0]} onSaved={() => list.refetch()} />;
  }

  return (
    <div className={`mx-auto w-full space-y-5 text-ink ${signedIn ? 'max-w-xl' : 'max-w-4xl'}`}>
      <h1 className="cheque-heading text-2xl font-bold">تنظیمات یادآوری</h1>
      {body}
    </div>
  );
}
