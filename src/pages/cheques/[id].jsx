import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react';
import { useEntity, useEntityMutation } from '@/api/hooks';
import { STATUS_LABELS, dueText, fmtDate, isAuthError, parseAmount, validateCheque } from '@/lib/cheque';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import LoginPrompt from '@/components/LoginPrompt';

const selectClass =
  'mt-1 block min-h-11 w-full rounded-lg border border-neutral-400 bg-white px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600';

function Err({ id, message }) {
  return message ? (
    <p id={id} role="alert" className="mt-1 text-sm text-state-error-ink">
      {message}
    </p>
  ) : null;
}

function toForm(row) {
  return {
    title: row.title || '',
    direction: row.direction || 'receivable',
    amount: row.amount != null ? String(row.amount) : '',
    dueDate: String(row.dueDate || '').slice(0, 10),
    status: row.status || 'pending',
    counterparty: row.counterparty || '',
    note: row.note || '',
  };
}

function Editor({ row, id }) {
  const navigate = useNavigate();
  const mutation = useEntityMutation('cheque');
  const [values, setValues] = useState(() => toForm(row));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saved, setSaved] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);

  const set = (name) => (e) => {
    const value = e.target.value;
    setSaved(false);
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((p) => {
      if (!p[name]) return p;
      const n = { ...p };
      delete n[name];
      return n;
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    setSaved(false);
    const found = validateCheque(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    mutation.mutate(
      {
        action: 'update',
        id,
        data: {
          title: values.title.trim(),
          direction: values.direction,
          amount: parseAmount(values.amount),
          dueDate: values.dueDate,
          status: values.status,
          counterparty: values.counterparty.trim(),
          note: values.note.trim(),
        },
      },
      {
        onSuccess: () => setSaved(true),
        onError: (err) => setServerError(err?.message || 'ذخیره انجام نشد. دوباره تلاش کنید.'),
      },
    );
  };

  const doDelete = () => {
    setDeleteError('');
    setDeleting(true);
    mutation.mutate(
      { action: 'delete', id },
      {
        onSuccess: () => navigate('/cheques'),
        onError: (err) => {
          setDeleting(false);
          setDeleteError(err?.message || 'حذف انجام نشد. دوباره تلاش کنید.');
        },
      },
    );
  };

  const busy = mutation.isPending;

  return (
    <div className="mx-auto w-full max-w-xl space-y-5 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="cheque-heading text-2xl font-bold">جزئیات چک</h1>
        <Link to="/cheques" className={`${buttonVariants({ variant: 'outline' })} min-h-11`}>
          بازگشت به فهرست
        </Link>
      </div>
      <p className="text-sm text-muted">
        سررسید: {fmtDate(row.dueDate)}
        {row.status === 'pending' ? ` · ${dueText(row.dueDate)}` : ''}
      </p>

      <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-xl border border-neutral-300 bg-white p-5">
        <div>
          <Label htmlFor="e-title">عنوان چک</Label>
          <Input id="e-title" value={values.title} onChange={set('title')} maxLength={120}
            aria-invalid={errors.title ? 'true' : undefined} aria-describedby={errors.title ? 'e-title-err' : undefined}
            className="mt-1 min-h-11" />
          <Err id="e-title-err" message={errors.title} />
        </div>
        <div>
          <Label htmlFor="e-direction">نوع چک</Label>
          <select id="e-direction" className={selectClass} value={values.direction} onChange={set('direction')}>
            <option value="receivable">دریافتنی</option>
            <option value="payable">پرداختنی</option>
          </select>
        </div>
        <div>
          <Label htmlFor="e-amount">مبلغ (ریال)</Label>
          <Input id="e-amount" inputMode="numeric" dir="ltr" value={values.amount} onChange={set('amount')}
            aria-invalid={errors.amount ? 'true' : undefined} aria-describedby={errors.amount ? 'e-amount-err' : undefined}
            className="mt-1 min-h-11 text-start" />
          <Err id="e-amount-err" message={errors.amount} />
        </div>
        <div>
          <Label htmlFor="e-due">تاریخ سررسید</Label>
          <Input id="e-due" type="date" dir="ltr" value={values.dueDate} onChange={set('dueDate')}
            aria-invalid={errors.dueDate ? 'true' : undefined} aria-describedby={errors.dueDate ? 'e-due-err' : undefined}
            className="mt-1 min-h-11 text-start" />
          <Err id="e-due-err" message={errors.dueDate} />
        </div>
        <div>
          <Label htmlFor="e-status">وضعیت</Label>
          <select id="e-status" className={selectClass} value={values.status} onChange={set('status')}>
            {Object.entries(STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="e-party">طرف حساب</Label>
          <Input id="e-party" value={values.counterparty} onChange={set('counterparty')} maxLength={120}
            aria-invalid={errors.counterparty ? 'true' : undefined} aria-describedby={errors.counterparty ? 'e-party-err' : undefined}
            className="mt-1 min-h-11" />
          <Err id="e-party-err" message={errors.counterparty} />
        </div>
        <div>
          <Label htmlFor="e-note">توضیحات</Label>
          <Textarea id="e-note" rows={3} value={values.note} onChange={set('note')} maxLength={1000}
            aria-invalid={errors.note ? 'true' : undefined} aria-describedby={errors.note ? 'e-note-err' : undefined}
            className="mt-1" />
          <Err id="e-note-err" message={errors.note} />
        </div>

        {serverError ? (
          <p role="alert" className="rounded-lg border border-state-error-ink p-3 text-sm text-state-error-ink">{serverError}</p>
        ) : null}
        {saved ? (
          <p role="status" className="rounded-lg bg-brand-50 p-3 text-sm text-brand-900">تغییرات ذخیره شد.</p>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Button type="submit" className="min-h-11 flex-1" disabled={busy}>
            {busy && !deleting ? (<><Loader2 className="size-4 animate-spin" aria-hidden="true" /> در حال ذخیره…</>) : 'ذخیره تغییرات'}
          </Button>
          <Button type="button" variant="outline" className="min-h-11 text-state-error-ink" disabled={busy} onClick={() => setConfirmOpen(true)}>
            <Trash2 className="size-4" aria-hidden="true" />
            حذف چک
          </Button>
        </div>
      </form>

      <Dialog open={confirmOpen} onOpenChange={(o) => { if (!deleting) setConfirmOpen(o); }}>
        <DialogContent dir="rtl">
          <DialogHeader>
            <DialogTitle>حذف این چک؟</DialogTitle>
            <DialogDescription>
              چک «{row.title}» برای همیشه حذف می‌شود و قابل بازگشت نیست.
            </DialogDescription>
          </DialogHeader>
          {deleteError ? (
            <p role="alert" className="text-sm text-state-error-ink">{deleteError}</p>
          ) : null}
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" className="min-h-11" disabled={deleting} onClick={() => setConfirmOpen(false)}>
              انصراف
            </Button>
            <Button type="button" className="min-h-11 bg-destructive text-on-destructive hover:bg-destructive/90" disabled={deleting} onClick={doDelete}>
              {deleting ? 'در حال حذف…' : 'بله، حذف شود'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function ChequeDetail() {
  const { id } = useParams();
  const query = useEntity('cheque', id);

  if (query.isLoading) {
    return (
      <div role="status" aria-live="polite" className="space-y-3" data-testid="loading">
        <span className="sr-only">در حال بارگذاری…</span>
        <div className="h-24 animate-pulse rounded-xl bg-surface" />
        <div className="h-64 animate-pulse rounded-xl bg-surface" />
      </div>
    );
  }
  if (query.isError) {
    if (isAuthError(query.error)) return <Navigate to="/auth/login" replace />;
    if (query.error?.status === 403) {
      return (
        <div role="alert" className="rounded-xl border border-state-error-ink bg-white p-5 text-sm text-state-error-ink" data-testid="denied-state">
          <p className="font-semibold">دسترسی مجاز نیست</p>
          <p className="mt-1">حساب شما اجازهٔ دیدن این چک را ندارد.</p>
        </div>
      );
    }
    if (query.error?.status === 404) return <NotFound />;
    return (
      <div role="alert" className="rounded-xl border border-state-error-ink bg-white p-5 text-sm text-state-error-ink" data-testid="error-state">
        <div className="flex items-start gap-2">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">خطا در دریافت چک</p>
            <p className="mt-1">{query.error?.message || 'دوباره تلاش کنید.'}</p>
            <Button type="button" variant="outline" className="mt-3 min-h-11" onClick={() => query.refetch()}>تلاش دوباره</Button>
          </div>
        </div>
      </div>
    );
  }
  if (!query.data || !(query.data._id || query.data.id)) return <NotFound />;
  return <Editor key={id} row={query.data} id={id} />;
}

function NotFound() {
  return (
    <div className="rounded-xl border border-neutral-300 bg-white p-8 text-center" data-testid="empty-state">
      <h1 className="cheque-heading text-xl font-semibold">چک پیدا نشد</h1>
      <p className="mt-2 text-sm text-muted">این چک وجود ندارد یا حذف شده است.</p>
      <Link to="/cheques" className={`${buttonVariants()} mt-4 min-h-11`}>بازگشت به فهرست چک‌ها</Link>
    </div>
  );
}
