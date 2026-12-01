import { useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  BellRing,
  CalendarClock,
  CheckCircle2,
  Inbox,
  MessageSquareText,
  PlusCircle,
  Send,
  Smartphone,
} from 'lucide-react';
import { useEntityList, useEntityMutation } from '@/api/hooks';
import { hasAuthToken } from '@/api/plugins/auth';
import { formatMoney } from '@/lib/money';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { daysUntil, dueText, faNum, fmtDate } from '@/lib/cheque';
import { siteConfig } from '@/config/site';
import SharedLoginPrompt from '@/components/LoginPrompt';

const STATUSES = [
  { name: 'در انتظار', text: 'چک هنوز سررسید نشده یا وصول/پرداخت نشده و در جمع مبالغ حساب می‌شود.' },
  { name: 'وصول شده', text: 'مبلغ چک تسویه شده است؛ با یک ضربه از داشبورد ثبت می‌شود.' },
  { name: 'برگشتی', text: 'چک برگشت خورده و برای پیگیری حقوقی یا مذاکره علامت‌گذاری می‌شود.' },
  { name: 'باطل شده', text: 'چک لغو شده و از جمع مبالغ و یادآوری‌ها کنار می‌رود.' },
];

const FAQ = [
  { q: 'مبلغ چک را به چه واحدی وارد کنم؟', a: 'همهٔ مبالغ به ریال ثبت و نمایش داده می‌شوند.' },
  { q: 'آیا چک‌های من برای دیگران قابل مشاهده است؟', a: 'چک‌ها به حساب کاربری شما متصل‌اند و برای دیدن آن‌ها باید با شماره موبایل خود وارد شوید.' },
  { q: 'یادآوری پیامکی چگونه فعال می‌شود؟', a: 'در صفحهٔ تنظیمات شماره موبایل و تعداد روز پیش از سررسید را مشخص می‌کنید؛ ارسال پیامک نیازمند اتصال سرویس پیامک توسط مدیر سایت است.' },
  { q: 'اعلان تلگرام چطور کار می‌کند؟', a: 'پس از اتصال ربات تلگرام توسط مدیر سایت، می‌توانید در موضوع «یادآوری چک» عضو شوید.' },
];

const STEPS = [
  { icon: PlusCircle, title: 'چک را ثبت کنید', text: 'عنوان، مبلغ به ریال، تاریخ سررسید و طرف حساب را وارد کنید. دریافتنی و پرداختنی جدا حساب می‌شوند.' },
  { icon: CalendarClock, title: 'سررسیدها را ببینید', text: 'داشبورد جمع مبالغ در انتظار، چک‌های معوق و سررسیدهای ۱۴ روز آینده را نشان می‌دهد.' },
  { icon: BellRing, title: 'یادآوری بگیرید', text: 'چند روز مانده به سررسید، یادآوری پیامکی یا تلگرامی دریافت کنید؛ بعد از وصول، وضعیت را ببندید.' },
];

const fmt = (n) => formatMoney(n, 'IRR');

/* تصویر هویت برندِ ارسالی مالک (لوگو، تصویر اصلی و فاوآیکن) */
const BRAND_IMAGE_URL = siteConfig.heroUrl;
const brandFallback = (e) => {
  const img = e.currentTarget;
  if (img.dataset.fallback) return;
  img.dataset.fallback = '1';
  img.src = siteConfig.fallbackUrl;
};
const ART_BASE = (import.meta.env && import.meta.env.BASE_URL) || '/';
const ART_REMINDER = `${ART_BASE}illustrations/reminder.svg`;
const ART_CHANNELS = `${ART_BASE}illustrations/channels.svg`;
const ART_INSTALL = `${ART_BASE}illustrations/install.svg`;

function Skeleton() {
  return (
    <div role="status" aria-live="polite" className="space-y-3" data-testid="loading">
      <span className="sr-only">در حال بارگذاری…</span>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="h-28 animate-pulse rounded-xl bg-surface" />
        <div className="h-28 animate-pulse rounded-xl bg-surface" />
      </div>
      <div className="h-20 animate-pulse rounded-xl bg-surface" />
    </div>
  );
}

function MiniRow({ row, onCash, cashing }) {
  const id = row._id || row.id;
  const receivable = row.direction === 'receivable';
  const Icon = receivable ? ArrowDownLeft : ArrowUpRight;
  const n = daysUntil(row.dueDate);
  const late = n !== null && n < 0;
  return (
    <li className="flex items-center gap-3 rounded-xl border border-neutral-300 bg-white p-3" data-testid="cheque-row">
      <Link
        to={`/cheques/${id}`}
        className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-xl ${
            receivable ? 'bg-brand-100 text-brand-800' : 'bg-state-warning/20 text-state-warning-ink'
          }`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-ink">{row.title}</span>
          <span className="block text-xs text-muted">
            {fmtDate(row.dueDate)} ·{' '}
            <span className={late ? 'font-semibold text-state-error-ink' : ''}>{dueText(row.dueDate)}</span>
          </span>
        </span>
        <span className="shrink-0 text-sm font-bold tabular-nums text-ink">{fmt(row.amount)}</span>
      </Link>
      <Button
        type="button"
        variant="outline"
        className="min-h-11 min-w-11 shrink-0"
        onClick={() => onCash(row)}
        disabled={cashing}
        aria-label={`ثبت وصول چک ${row.title}`}
      >
        <CheckCircle2 className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">{cashing ? 'در حال ثبت…' : 'وصول شد'}</span>
      </Button>
    </li>
  );
}

export default function Home() {
  const signedIn = hasAuthToken();
  const list = useEntityList('cheque', { sort: 'dueDate', limit: 200 }, { enabled: signedIn });
  const mutation = useEntityMutation('cheque');
  const [cashingId, setCashingId] = useState(null);
  const [actionError, setActionError] = useState('');

  const rows = useMemo(() => (Array.isArray(list.data) ? list.data : []), [list.data]);
  const pending = useMemo(() => rows.filter((r) => r.status === 'pending'), [rows]);

  const totals = useMemo(() => {
    const sum = (dir) =>
      pending.filter((r) => r.direction === dir).reduce((acc, r) => acc + (Number(r.amount) || 0), 0);
    return { receivable: sum('receivable'), payable: sum('payable') };
  }, [pending]);

  const overdue = useMemo(() => pending.filter((r) => (daysUntil(r.dueDate) ?? 0) < 0), [pending]);
  const upcoming = useMemo(
    () =>
      pending
        .filter((r) => {
          const n = daysUntil(r.dueDate);
          return n !== null && n >= 0 && n <= 14;
        })
        .slice(0, 6),
    [pending],
  );

  const markCashed = (row) => {
    const id = row._id || row.id;
    setActionError('');
    setCashingId(id);
    mutation.mutate(
      { action: 'update', id, data: { status: 'cashed' } },
      {
        onError: (err) => {
          setActionError(err?.message || 'ثبت وصول انجام نشد. دوباره تلاش کنید.');
          setCashingId(null);
        },
        onSuccess: () => setCashingId(null),
      },
    );
  };

  let body;
  if (!signedIn) {
    body = <SharedLoginPrompt />;
  } else if (list.isLoading) {
    body = <Skeleton />;
  } else if (list.isError) {
    const status = list.error?.status;
    if (status === 401) {
      body = <Navigate to="/auth/login?next=%2F" replace />;
    } else if (status === 403) {
      body = (
        <div role="alert" className="rounded-xl border border-state-error-ink bg-white p-5 text-sm text-state-error-ink" data-testid="denied-state">
          <p className="font-semibold">دسترسی مجاز نیست</p>
          <p className="mt-1">حساب شما اجازهٔ دیدن این چک‌ها را ندارد. با حساب دیگری وارد شوید.</p>
        </div>
      );
    } else {
      body = (
        <div role="alert" className="rounded-xl border border-state-error-ink bg-white p-5 text-sm text-state-error-ink" data-testid="error-state">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">خطا در دریافت چک‌ها</p>
              <p className="mt-1">{list.error?.message || 'دوباره تلاش کنید.'}</p>
              <Button type="button" variant="outline" className="mt-3 min-h-11" onClick={() => list.refetch()}>
                تلاش دوباره
              </Button>
            </div>
          </div>
        </div>
      );
    }
  } else if (rows.length === 0) {
    body = (
      <div className="rounded-xl border border-dashed border-neutral-400 bg-white p-8 text-center" data-testid="empty-state">
        <Inbox className="mx-auto mb-3 size-9 text-muted" aria-hidden="true" />
        <h2 className="cheque-heading text-lg font-semibold text-ink">هنوز چکی ثبت نکرده‌اید</h2>
        <p className="mt-1 text-sm text-muted">اولین چک را ثبت کنید تا مجموع و سررسیدها اینجا نمایش داده شود.</p>
        <Link to="/cheques/new" className={`${buttonVariants()} mt-4 min-h-11 min-w-11`}>
          <PlusCircle className="size-4" aria-hidden="true" />
          ثبت چک جدید
        </Link>
      </div>
    );
  } else {
    body = (
      <div className="space-y-6">
        {actionError ? (
          <p role="alert" className="rounded-xl border border-state-error-ink bg-white p-3 text-sm text-state-error-ink">
            {actionError}
          </p>
        ) : null}

        <div aria-label="جمع مبالغ" role="group" className="grid gap-3 sm:grid-cols-2">
          <Card className="border-neutral-300 bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-brand-800">
                <ArrowDownLeft className="size-4" aria-hidden="true" /> جمع دریافتنی (در انتظار)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="cheque-heading text-3xl font-bold tabular-nums text-brand-600" data-testid="total-receivable">
                {fmt(totals.receivable)}
              </p>
            </CardContent>
          </Card>
          <Card className="border-neutral-300 bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm font-medium text-state-warning-ink">
                <ArrowUpRight className="size-4" aria-hidden="true" /> جمع پرداختنی (در انتظار)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="cheque-heading text-3xl font-bold tabular-nums text-state-warning-ink" data-testid="total-payable">
                {fmt(totals.payable)}
              </p>
            </CardContent>
          </Card>
        </div>

        <p
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm"
          data-testid="net-balance"
        >
          <span className="font-medium text-muted">تراز خالص (دریافتنی منهای پرداختنی)</span>
          <span
            className={`font-bold tabular-nums ${
              totals.receivable - totals.payable < 0 ? 'text-state-error-ink' : 'text-brand-700'
            }`}
          >
            {fmt(Math.abs(totals.receivable - totals.payable))}
            {totals.receivable - totals.payable < 0 ? ' (کسری)' : ' (مازاد)'}
          </span>
        </p>

        {overdue.length > 0 ? (
          <div role="group" aria-labelledby="overdue-h">
            <h2 id="overdue-h" className="cheque-heading mb-3 flex items-center gap-2 text-base font-semibold text-state-error-ink">
              <AlertTriangle className="size-5" aria-hidden="true" /> چک‌های معوق
              <Badge variant="destructive">{faNum(overdue.length)}</Badge>
            </h2>
            <ul className="space-y-2">
              {overdue.map((r) => (
                <MiniRow key={r._id || r.id} row={r} onCash={markCashed} cashing={cashingId === (r._id || r.id)} />
              ))}
            </ul>
          </div>
        ) : null}

        <div role="group" aria-labelledby="upcoming-h">
          <h2 id="upcoming-h" className="cheque-heading mb-3 flex items-center gap-2 text-base font-semibold text-ink">
            <CalendarClock className="size-5 text-brand-600" aria-hidden="true" /> سررسیدهای نزدیک (۱۴ روز آینده)
          </h2>
          {upcoming.length === 0 ? (
            <p className="rounded-xl border border-neutral-300 bg-white p-4 text-sm text-muted">سررسید نزدیکی ندارید.</p>
          ) : (
            <ul className="space-y-2">
              {upcoming.map((r) => (
                <MiniRow key={r._id || r.id} row={r} onCash={markCashed} cashing={cashingId === (r._id || r.id)} />
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 text-ink md:space-y-14">
      <header className="grid items-center gap-5 md:grid-cols-5 md:gap-6">
        <div className="space-y-4 md:col-span-3">
          <img
            src={BRAND_IMAGE_URL}
            alt={`نشان ${siteConfig.name}`}
            width="512"
            height="512"
            loading="eager"
            decoding="async"
            onError={brandFallback}
            className="size-20 rounded-xl bg-white object-contain p-1 md:hidden"
          />
          <h1 id="home-h1" className="cheque-heading text-3xl font-bold leading-snug md:text-4xl">
            داشبورد چک‌ها
          </h1>
          <p className="text-base leading-8 text-muted">
            مجموع دریافتنی و پرداختنی، چک‌های معوق و سررسیدهای نزدیک را در یک نگاه ببینید و پیش از سررسید یادآوری بگیرید.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {signedIn ? (
              <Link to="/cheques/new" className={`${buttonVariants()} min-h-11`}>
                <PlusCircle className="size-4" aria-hidden="true" />
                ثبت چک جدید
              </Link>
            ) : null}
            {signedIn ? (
              <Link
                to="/settings"
                className={`${buttonVariants({ variant: 'outline' })} min-h-11`}
              >
                <BellRing className="size-4" aria-hidden="true" />
                تنظیمات یادآوری
              </Link>
            ) : null}
          </div>
        </div>
        {signedIn ? (
          <div className="hidden rounded-xl border border-brand-200 bg-brand-50 p-5 md:col-span-2 md:block">
            <img
              src={BRAND_IMAGE_URL}
              alt={`نشان و هویت برند ${siteConfig.name}`}
              width="512"
              height="512"
              loading="eager"
              decoding="async"
              onError={brandFallback}
              className="mx-auto aspect-square w-full max-w-64 rounded-xl bg-white object-contain p-3"
            />
          </div>
        ) : (
          <div className="md:col-span-2">
            <SharedLoginPrompt />
          </div>
        )}
      </header>

      {signedIn ? (
        <section aria-label="وضعیت چک‌های شما" className="space-y-4">
          {body}
        </section>
      ) : null}

      <section aria-labelledby="how-h" className="grid items-center gap-6 border-t border-neutral-200 pt-8 md:grid-cols-5 md:gap-10 md:pt-14">
        <div className="space-y-5 md:col-span-3">
          <h2 id="how-h" className="cheque-heading text-2xl font-semibold">چک‌یار چطور کار می‌کند؟</h2>
          <ol className="space-y-0">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < STEPS.length - 1 ? (
                  <span aria-hidden="true" className="absolute start-[1.375rem] top-12 bottom-0 w-px bg-brand-200" />
                ) : null}
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-800">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">مرحلهٔ {faNum(i + 1)}</p>
                  <h3 className="cheque-heading text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-3 rounded-xl border border-neutral-300 bg-white p-5 md:col-span-2">
          <img
            src={ART_REMINDER}
            alt="تقویم سررسید و چک‌ها روی گوشی"
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
            className="hidden aspect-[3/2] w-full rounded-xl object-cover sm:block"
          />
          <p className="text-sm font-semibold text-brand-800">یادآوری پیش از سررسید</p>
          <p className="text-xs leading-6 text-muted">پس از فعال‌سازی در تنظیمات و اتصال سرویس‌ها توسط مدیر سایت، چند روز مانده به سررسید هر چک می‌توانید یادآوری پیامکی یا تلگرامی بگیرید.</p>
          <p className="text-xs font-medium text-muted">نمونهٔ ظاهر پیام:</p>
          <div className="flex items-center gap-3 rounded-xl border border-dashed border-neutral-400 bg-surface p-3">
            <img
              src={BRAND_IMAGE_URL}
              alt=""
              width="48"
              height="48"
              loading="lazy"
              onError={brandFallback}
              className="size-12 shrink-0 rounded-xl bg-white object-contain"
            />
            <div className="min-w-0 text-xs leading-6 text-muted">
              <p className="font-semibold text-ink">{siteConfig.name}</p>
              <p>سررسید چک نزدیک است؛ وضعیت را بررسی کنید.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="channels-h" className="grid gap-4 md:grid-cols-5">
        <div className="space-y-4 rounded-xl bg-brand-700 p-6 text-on-brand md:col-span-3">
          <h2 id="channels-h" className="cheque-heading text-2xl font-semibold">یادآوری پیامکی و تلگرامی</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li className="flex gap-3">
              <MessageSquareText className="mt-1 size-5 shrink-0" aria-hidden="true" />
              <span>پیامک چند روز پیش از سررسید؛ فعال‌سازی نیازمند اتصال سرویس پیامک توسط مدیر سایت است.</span>
            </li>
            <li className="flex gap-3">
              <Send className="mt-1 size-5 shrink-0" aria-hidden="true" />
              <span>اعلان تلگرام برای موضوع «یادآوری چک» با اشتراک اختیاری.</span>
            </li>
          </ul>
          <img
            src={ART_CHANNELS}
            alt="یادآوری پیامکی و تلگرامی روی گوشی"
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
            className="hidden aspect-[3/1] w-full rounded-xl object-cover sm:block"
          />
          <div className="flex flex-wrap gap-3">
            <Link to="/settings" className="inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-semibold text-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              تنظیمات یادآوری
            </Link>
            <Link to="/telegram/subscribe" className="inline-flex min-h-11 items-center rounded-xl border border-white/60 px-5 text-sm font-semibold text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              عضویت در تلگرام
            </Link>
            {signedIn ? (
              <Link to="/notifications/inbox" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/60 px-5 text-sm font-semibold text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <BellRing className="size-4" aria-hidden="true" />
                صندوق اعلان‌ها
              </Link>
            ) : null}
          </div>
        </div>
        <div className="space-y-3 rounded-xl border border-neutral-300 bg-white p-6 md:col-span-2">
          <img
            src={ART_INSTALL}
            data-art="install"
            alt="نصب چک‌یار روی صفحهٔ اصلی گوشی"
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
            className="hidden aspect-[3/2] w-full rounded-xl object-cover sm:block"
          />
          <h2 id="install-h" className="cheque-heading text-xl font-semibold">نصب روی گوشی</h2>
          <p className="text-sm leading-7 text-muted">چک‌یار را به صفحه اصلی گوشی اضافه کنید تا مستقیم به چک‌هایتان برسید.</p>
          <ul className="space-y-2 text-sm leading-7">
            <li className="flex gap-3">
              <Smartphone className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" />
              <span>اندروید (کروم): منوی ⋮ ← «نصب برنامه».</span>
            </li>
            <li className="flex gap-3">
              <Smartphone className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" />
              <span>آیفون (سافاری): اشتراک‌گذاری ← «افزودن به صفحهٔ آغازین».</span>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="status-h" className="space-y-4">
        <h2 id="status-h" className="cheque-heading text-2xl font-semibold">وضعیت‌های یک چک</h2>
        <dl className="grid gap-px overflow-hidden rounded-xl border border-neutral-300 bg-neutral-300 sm:grid-cols-2">
          {STATUSES.map((s, i) => (
            <div key={s.name} className="space-y-1 bg-white p-4 md:p-5">
              <dt className="flex items-center gap-2 font-semibold text-ink">
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-sm ${
                    ['bg-state-warning', 'bg-brand-600', 'bg-state-error', 'bg-neutral-500'][i]
                  }`}
                />
                {s.name}
              </dt>
              <dd className="text-sm leading-7 text-muted">{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="faq-h" className="space-y-4">
        <h2 id="faq-h" className="cheque-heading text-2xl font-semibold">پرسش‌های رایج</h2>
        <div className="space-y-3">
          {FAQ.map((item) => (
            <details key={item.q} className="group rounded-xl border border-neutral-300 bg-white p-4 md:p-5">
              <summary className="flex min-h-11 cursor-pointer items-center font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
                {item.q}
              </summary>
              <p className="mt-2 text-sm leading-7 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
