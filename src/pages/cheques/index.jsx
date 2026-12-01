import { useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AlertTriangle, ArrowDownLeft, ArrowUpRight, Inbox, PlusCircle } from 'lucide-react';
import { useEntityList } from '@/api/hooks';
import { hasAuthToken } from '@/api/plugins/auth';
import { formatMoney } from '@/lib/money';
import {
  DIRECTION_LABELS,
  STATUS_LABELS,
  daysUntil,
  dueText,
  faNum,
  fmtDate,
  isAuthError,
} from '@/lib/cheque';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LoginPrompt from '@/components/LoginPrompt';

const selectClass =
  'mt-1 block min-h-11 w-full rounded-lg border border-neutral-400 bg-white px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600';

export default function Cheques() {
  const signedIn = hasAuthToken();
  const list = useEntityList('cheque', { sort: 'dueDate', limit: 200 }, { enabled: signedIn });
  const [direction, setDirection] = useState('all');
  const [status, setStatus] = useState('all');

  const rows = useMemo(() => (Array.isArray(list.data) ? list.data : []), [list.data]);
  const filtered = useMemo(
    () =>
      rows.filter(
        (r) => (direction === 'all' || r.direction === direction) && (status === 'all' || r.status === status),
      ),
    [rows, direction, status],
  );

  let body;
  if (!signedIn) {
    body = <LoginPrompt />;
  } else if (list.isLoading) {
    body = (
      <div role="status" aria-live="polite" className="space-y-3" data-testid="loading">
        <span className="sr-only">در حال بارگذاری…</span>
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-16 animate-pulse rounded-xl bg-surface" />
        ))}
      </div>
    );
  } else if (list.isError) {
    body = isAuthError(list.error) ? (
      <Navigate to="/auth/login?next=%2Fcheques" replace />
    ) : list.error?.status === 403 ? (
      <div role="alert" className="rounded-xl border border-state-error-ink bg-white p-5 text-sm text-state-error-ink" data-testid="denied-state">
        <p className="font-semibold">دسترسی مجاز نیست</p>
        <p className="mt-1">حساب شما اجازهٔ دیدن این چک‌ها را ندارد. با حساب دیگری وارد شوید.</p>
      </div>
    ) : (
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
  } else if (rows.length === 0) {
    body = (
      <div className="rounded-xl border border-dashed border-neutral-400 bg-white p-8 text-center" data-testid="empty-state">
        <Inbox className="mx-auto mb-3 size-9 text-muted" aria-hidden="true" />
        <h2 className="cheque-heading text-lg font-semibold">هنوز چکی ثبت نکرده‌اید</h2>
        <Link to="/cheques/new" className={`${buttonVariants()} mt-4 min-h-11`}>
          <PlusCircle className="size-4" aria-hidden="true" />
          ثبت چک جدید
        </Link>
      </div>
    );
  } else if (filtered.length === 0) {
    body = (
      <div className="rounded-xl border border-neutral-300 bg-white p-6 text-center text-sm text-muted" data-testid="empty-state">
        چکی با این فیلتر پیدا نشد.
        <div className="mt-3">
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => {
              setDirection('all');
              setStatus('all');
            }}
          >
            پاک کردن فیلترها
          </Button>
        </div>
      </div>
    );
  } else {
    body = (
      <ul className="space-y-2" aria-label="فهرست چک‌ها">
        {filtered.map((r) => {
          const id = r._id || r.id;
          const receivable = r.direction === 'receivable';
          const Icon = receivable ? ArrowDownLeft : ArrowUpRight;
          const n = daysUntil(r.dueDate);
          const late = r.status === 'pending' && n !== null && n < 0;
          return (
            <li key={id}>
              <Link
                to={`/cheques/${id}`}
                data-testid="cheque-row"
                className="flex min-h-16 items-center gap-3 rounded-xl border border-neutral-300 bg-white p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                    receivable ? 'bg-brand-100 text-brand-800' : 'bg-state-warning/20 text-state-warning-ink'
                  }`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-ink">{r.title}</span>
                  <span className="block truncate text-xs text-muted">
                    {DIRECTION_LABELS[r.direction] || '—'}
                    {r.counterparty ? ` · ${r.counterparty}` : ''} · {fmtDate(r.dueDate)}
                    {r.status === 'pending' ? (
                      <>
                        {' · '}
                        <span className={late ? 'font-semibold text-state-error-ink' : ''}>{dueText(r.dueDate)}</span>
                      </>
                    ) : null}
                  </span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-sm font-bold tabular-nums text-ink">{formatMoney(r.amount, 'IRR')}</span>
                  <Badge variant={r.status === 'bounced' ? 'destructive' : 'secondary'}>
                    {STATUS_LABELS[r.status] || r.status}
                  </Badge>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  const showFilters = signedIn && !list.isLoading && !list.isError && rows.length > 0;

  return (
    <div className="space-y-5 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="cheque-heading text-2xl font-bold">چک‌ها</h1>
        <Link to="/cheques/new" className={`${buttonVariants()} min-h-11`}>
          <PlusCircle className="size-4" aria-hidden="true" />
          ثبت چک جدید
        </Link>
      </div>

      {showFilters ? (
        <div className="grid gap-3 sm:grid-cols-2" role="group" aria-label="فیلتر چک‌ها">
          <div>
            <label htmlFor="f-direction" className="text-sm font-medium">نوع چک</label>
            <select id="f-direction" className={selectClass} value={direction} onChange={(e) => setDirection(e.target.value)}>
              <option value="all">همه</option>
              <option value="receivable">دریافتنی</option>
              <option value="payable">پرداختنی</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-status" className="text-sm font-medium">وضعیت</label>
            <select id="f-status" className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">همه</option>
              {Object.entries(STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <p className="text-sm text-muted sm:col-span-2" aria-live="polite">
            {faNum(filtered.length)} چک از {faNum(rows.length)}
          </p>
        </div>
      ) : null}

      {body}
    </div>
  );
}
