import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useEntityMutation } from '@/api/hooks';
import { STATUS_LABELS, isAuthError, parseAmount, validateCheque } from '@/lib/cheque';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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

export default function NewCheque() {
  const navigate = useNavigate();
  const mutation = useEntityMutation('cheque');
  const [values, setValues] = useState({
    title: '',
    direction: 'receivable',
    amount: '',
    dueDate: '',
    status: 'pending',
    counterparty: '',
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [needLogin, setNeedLogin] = useState(false);

  const set = (name) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const blur = (name) => () => {
    const found = validateCheque(values)[name];
    if (found) setErrors((p) => ({ ...p, [name]: found }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    const found = validateCheque(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    mutation.mutate(
      {
        action: 'create',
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
        onSuccess: () => navigate('/cheques'),
        onError: (err) => {
          if (isAuthError(err)) setNeedLogin(true);
          else setServerError(err?.message || 'ثبت چک انجام نشد. دوباره تلاش کنید.');
        },
      },
    );
  };

  if (needLogin) return <LoginPrompt />;

  const busy = mutation.isPending;

  return (
    <div className="mx-auto w-full max-w-xl space-y-5 text-ink">
      <h1 className="cheque-heading text-2xl font-bold">ثبت چک جدید</h1>
      <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-xl border border-neutral-300 bg-white p-5">
        <div>
          <Label htmlFor="c-title">عنوان چک</Label>
          <Input id="c-title" value={values.title} onChange={set('title')} onBlur={blur('title')} maxLength={120}
            aria-invalid={errors.title ? 'true' : undefined} aria-describedby={errors.title ? 'c-title-err' : undefined}
            className="mt-1 min-h-11" placeholder="مثلاً چک اجارهٔ مغازه" />
          <Err id="c-title-err" message={errors.title} />
        </div>

        <div>
          <Label htmlFor="c-direction">نوع چک</Label>
          <select id="c-direction" className={selectClass} value={values.direction} onChange={set('direction')}
            aria-invalid={errors.direction ? 'true' : undefined} aria-describedby={errors.direction ? 'c-direction-err' : undefined}>
            <option value="receivable">دریافتنی</option>
            <option value="payable">پرداختنی</option>
          </select>
          <Err id="c-direction-err" message={errors.direction} />
        </div>

        <div>
          <Label htmlFor="c-amount">مبلغ (ریال)</Label>
          <Input id="c-amount" inputMode="numeric" dir="ltr" value={values.amount} onChange={set('amount')} onBlur={blur('amount')}
            aria-invalid={errors.amount ? 'true' : undefined} aria-describedby={errors.amount ? 'c-amount-err' : undefined}
            className="mt-1 min-h-11 text-start" placeholder="50000000" />
          <Err id="c-amount-err" message={errors.amount} />
        </div>

        <div>
          <Label htmlFor="c-due">تاریخ سررسید</Label>
          <Input id="c-due" type="date" dir="ltr" value={values.dueDate} onChange={set('dueDate')} onBlur={blur('dueDate')}
            aria-invalid={errors.dueDate ? 'true' : undefined} aria-describedby={errors.dueDate ? 'c-due-err' : undefined}
            className="mt-1 min-h-11 text-start" />
          <Err id="c-due-err" message={errors.dueDate} />
        </div>

        <div>
          <Label htmlFor="c-status">وضعیت</Label>
          <select id="c-status" className={selectClass} value={values.status} onChange={set('status')}>
            {Object.entries(STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="c-party">طرف حساب</Label>
          <Input id="c-party" value={values.counterparty} onChange={set('counterparty')} onBlur={blur('counterparty')} maxLength={120}
            aria-invalid={errors.counterparty ? 'true' : undefined} aria-describedby={errors.counterparty ? 'c-party-err' : undefined}
            className="mt-1 min-h-11" />
          <Err id="c-party-err" message={errors.counterparty} />
        </div>

        <div>
          <Label htmlFor="c-note">توضیحات</Label>
          <Textarea id="c-note" rows={3} value={values.note} onChange={set('note')} onBlur={blur('note')} maxLength={1000}
            aria-invalid={errors.note ? 'true' : undefined} aria-describedby={errors.note ? 'c-note-err' : undefined}
            className="mt-1" />
          <Err id="c-note-err" message={errors.note} />
        </div>

        {serverError ? (
          <p role="alert" className="rounded-lg border border-state-error-ink p-3 text-sm text-state-error-ink">
            {serverError}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Button type="submit" className="min-h-11 flex-1" disabled={busy}>
            {busy ? (<><Loader2 className="size-4 animate-spin" aria-hidden="true" /> در حال ثبت…</>) : 'ثبت چک'}
          </Button>
          <Button type="button" variant="outline" className="min-h-11" disabled={busy} onClick={() => navigate('/cheques')}>
            انصراف
          </Button>
        </div>
      </form>
    </div>
  );
}
