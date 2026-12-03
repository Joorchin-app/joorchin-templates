import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { isOwnerStudioPreview, normalizeIranianMobile, formatIranianMobile } from '@/api/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Field, useFormState } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/primitives';
import { formatMoney } from '@/lib/money';
import { useCart } from '@/lib/cart-context';

export { Pagination } from '@/components/ui/pagination';

/** @param {{amount:number|string,currency?:string,className?:string}} props */
export function Price({ amount, currency, className = '' }) {
  return <span className={className} dir="rtl">{formatMoney(amount, currency)}</span>;
}

/** @typedef {{_id?:string,title?:string,price?:number|string,currency?:string,image?:string,images?:string[]}} ProductLike Product rows from the ecommerce plugin satisfy this; extra fields are allowed. */
/** @typedef {{title?:string,price?:number|string,unitPrice?:number|string,quantity?:number|string,lineTotal?:number|string,currency?:string}} CartLineLike Cart lines from the cart context satisfy this. */

/** @param {{product:ProductLike&Record<string,unknown>,onSelect?:(product:ProductLike&Record<string,unknown>)=>void,actionLabel?:string}} props */
export function ProductCard({ product, onSelect, actionLabel = 'مشاهده' }) {
  return <Card className="overflow-hidden" data-testid="product-card"><CardContent className="space-y-3 p-surface pt-surface">{product.image || product.images?.[0] ? <img src={product.image || product.images[0]} alt={product.title || ''} className="aspect-square w-full rounded-surface object-cover" /> : null}<h3 className="font-semibold">{product.title}</h3><Price amount={product.price} currency={product.currency} className="font-bold text-primary-ink" />{onSelect ? <Button className="w-full" data-testid="product-card-action" onClick={() => onSelect(product)}>{actionLabel}</Button> : null}</CardContent></Card>;
}

/** @param {{value:number,onChange:(value:number)=>void,min?:number,max?:number,disabled?:boolean}} props */
export function QuantitySelector({ value, onChange, min = 1, max = 99, disabled = false }) {
  return <div className="inline-flex items-center gap-2" dir="ltr"><Button type="button" variant="outline" size="icon" disabled={disabled || value <= min} onClick={() => onChange(value - 1)} aria-label="کم کردن">−</Button><output className="min-w-8 text-center tabular-nums">{value}</output><Button type="button" variant="outline" size="icon" disabled={disabled || value >= max} onClick={() => onChange(value + 1)} aria-label="زیاد کردن">+</Button></div>;
}

/**
 * Adds a product to the cart. A cart error (including `CartUnavailableError`) is
 * shown under the button instead of being swallowed, so a dead cart is visible.
 * @param {{productId:string,quantity?:number,label?:string,addedLabel?:string,onAdded?:()=>void,className?:string,disabled?:boolean}} props
 */
export function AddToCartButton({ productId, quantity = 1, label = 'افزودن به سبد خرید', addedLabel = 'به سبد اضافه شد', onAdded, className = '', disabled = false }) {
  const cart = useCart();
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const add = async () => {
    setState('pending');
    setError('');
    try {
      await cart.addItem(productId, quantity);
      setState('added');
      onAdded?.();
    } catch (err) {
      setState('idle');
      setError(err?.message || 'افزودن به سبد انجام نشد.');
    }
  };
  return <span className="inline-grid gap-1" dir="rtl"><Button type="button" className={className} disabled={disabled || state === 'pending'} onClick={add} data-testid="add-to-cart">{state === 'added' ? addedLabel : label}</Button>{error ? <span role="alert" className="text-sm text-destructive" data-testid="form-error">{error}</span> : null}</span>;
}

/** Number of items in the cart, for a header badge.
 * @param {{className?:string}} props
 */
export function CartCount({ className = '' }) {
  const { count = 0 } = useCart();
  return <span className={className} dir="rtl" data-testid="cart-count">{fa(count)}</span>;
}

/** @param {{line:CartLineLike&Record<string,unknown>,onQuantityChange?:(value:number)=>void,onRemove?:()=>void}} props */
export function CartLine({ line, onQuantityChange, onRemove }) {
  return <div className="flex items-center gap-3 border-b py-3" dir="rtl"><div className="min-w-0 flex-1"><p className="truncate font-medium">{line.title}</p><Price amount={line.lineTotal ?? Number(line.price || 0) * Number(line.quantity || 1)} currency={line.currency} /></div>{onQuantityChange ? <QuantitySelector value={Number(line.quantity || 1)} onChange={onQuantityChange} /> : null}{onRemove ? <Button type="button" variant="ghost" onClick={onRemove}>حذف</Button> : null}</div>;
}

const ORDER_LABELS = { pending: 'در انتظار', paid: 'پرداخت‌شده', processing: 'در حال پردازش', shipped: 'ارسال‌شده', delivered: 'تحویل‌شده', cancelled: 'لغوشده' };
/** @param {{status:string}} props */
export function OrderStatus({ status }) { return <span className="inline-flex rounded-pill bg-subtle px-2.5 py-1 text-xs font-medium text-subtle-foreground">{ORDER_LABELS[status] || status}</span>; }

const PAYMENT_COPY = {
  checking: { title: 'در حال بررسی پرداخت…', hint: 'لطفاً صفحه را نبندید.' },
  paid: { title: 'پرداخت با موفقیت انجام شد', hint: 'سفارش شما ثبت شد.' },
  pending: { title: 'پرداخت در حال تأیید است', hint: 'تأیید بانک ممکن است چند لحظه طول بکشد. این صفحه خودکار به‌روز می‌شود.' },
  cancelled: { title: 'پرداخت لغو شد', hint: 'وضعیت سفارش را بررسی کنید و در صورت نیاز دوباره تلاش کنید.' },
  failed: { title: 'پرداخت ناموفق بود', hint: 'اگر مبلغی کسر شده، برای بررسی با فروشگاه تماس بگیرید.' },
};

/** Marks a sandbox / demo payment so test charges are never mistaken for real ones. @param {{className?:string}} props */
export function SandboxBadge({ className = '' }) {
  return <span className={`inline-flex rounded-pill bg-subtle px-2.5 py-1 text-xs font-medium text-subtle-foreground ${className}`} data-testid="sandbox-badge">حالت آزمایشی (پرداخت واقعی انجام نمی‌شود)</span>;
}

/**
 * Presentational result of a payment return. Feed it `useOrderPaymentResult()`
 * from '@/api/plugins/ecommerce'.
 * @param {{state:'checking'|'paid'|'pending'|'cancelled'|'failed',message?:string,sandbox?:boolean,onRetry?:()=>void,children?:React.ReactNode}} props
 */
export function PaymentResult({ state, message, sandbox = false, onRetry, children }) {
  const copy = PAYMENT_COPY[state] || PAYMENT_COPY.checking;
  const canRetry = onRetry && (state === 'cancelled' || state === 'failed');
  return <div className="grid min-h-40 place-items-center p-surface text-center" dir="rtl" role={state === 'failed' ? 'alert' : 'status'} aria-busy={state === 'checking' || state === 'pending'} data-testid="payment-result" data-state={state}>
    <div className="space-y-3"><h2 className="text-xl font-semibold">{copy.title}</h2><p className="text-sm text-muted-foreground">{message || copy.hint}</p>{sandbox ? <SandboxBadge /> : null}{canRetry ? <Button onClick={onRetry}>پرداخت دوباره</Button> : null}{children}</div>
  </div>;
}

/** @param {{title?:string,description?:string,action?:React.ReactNode}} props */
export function EmptyState({ title = 'چیزی اینجا نیست', description, action }) { return <div className="grid min-h-40 place-items-center p-surface text-center" dir="rtl" data-testid="empty-state"><div><h3 className="font-semibold">{title}</h3>{description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}{action ? <div className="mt-4">{action}</div> : null}</div></div>; }

/** @param {{message?:string,onRetry?:()=>void}} props */
export function ErrorState({ message = 'خطایی رخ داد.', onRetry }) { return <div role="alert" className="rounded-surface border border-destructive/30 p-surface text-center" dir="rtl" data-testid="error-state"><p>{message}</p>{onRetry ? <Button className="mt-3" variant="outline" onClick={onRetry}>تلاش دوباره</Button> : null}</div>; }

/** @param {{count?:number,className?:string}} props */
export function Skeletons({ count = 3, className = '' }) { return <div className={`grid gap-3 ${className}`} aria-busy="true" data-testid="loading-state">{Array.from({ length: count }, (_, index) => <div key={index} className="h-24 animate-pulse rounded-surface bg-subtle" />)}</div>; }

/** @param {{children:React.ReactNode,className?:string}} props */
export function RTL({ children, className = '' }) { return <div dir="rtl" className={className}>{children}</div>; }

const subscribePreview = (notify) => {
  window.addEventListener('joorchin:preview-auth-ready', notify);
  return () => window.removeEventListener('joorchin:preview-auth-ready', notify);
};
/** Setup guidance is visible only in the authenticated Studio development iframe.
 * @param {{children: React.ReactNode}} props
 */
export function OwnerSetupHint({ children }) {
  const visible = useSyncExternalStore(subscribePreview, isOwnerStudioPreview, () => false);
  return visible ? <aside data-owner-setup-hint className="rounded-surface border border-dashed p-surface">{children}</aside> : null;
}
/** An empty visitor list contributes no section to the public page.
 * @param {{items: readonly unknown[], setupHint?: React.ReactNode, children: React.ReactNode | ((items: readonly unknown[]) => React.ReactNode)} & Omit<React.ComponentPropsWithoutRef<"section">, "children">} props
 */
export function VisitorListSection({ items, setupHint, children, ...props }) {
  if (!items?.length) return setupHint ? <OwnerSetupHint>{setupHint}</OwnerSetupHint> : null;
  return <section {...props}>{typeof children === 'function' ? children(items) : children}</section>;
}

const fa = (value) => new Intl.NumberFormat('fa-IR').format(Number(value) || 0);
const toLatinDigits = (value) => String(value ?? '')
  .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
  .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
const formatDate = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(date) : '';
};

const AUTH_LABELS = {
  title: 'ورود به حساب', phone: 'شماره موبایل', phoneHint: 'کد تأیید برای این شماره ارسال می‌شود.',
  sendCode: 'ارسال کد', code: 'کد تأیید', verify: 'ورود', password: 'گذرواژه', usePassword: 'ورود با گذرواژه',
  useCode: 'ورود با کد یک‌بار مصرف', resend: 'ارسال دوباره', resendIn: 'ارسال دوباره تا', seconds: 'ثانیه', edit: 'ویرایش شماره', invalidPhone: 'شماره موبایل معتبر نیست.', invalidCode: 'کد تأیید را وارد کنید.', required: 'این فیلد الزامی است.',
};

/**
 * Sign-in dialog: phone → one-time code, with an optional password mode. It
 * calls no API itself; pass the auth plugin functions:
 * `onRequestOtp={requestOtp} onVerifyOtp={verifyOtp} onPasswordLogin={loginWithPassword}`.
 * Throwing from a callback shows its `message` in the dialog.
 * @param {{open:boolean,onOpenChange:(open:boolean)=>void,onRequestOtp:(phone:string)=>Promise<unknown>,onVerifyOtp:(phone:string,code:string)=>Promise<unknown>,onPasswordLogin?:(phone:string,password:string)=>Promise<unknown>,onSuccess?:(result:unknown)=>void,resendSeconds?:number,labels?:Partial<typeof AUTH_LABELS>}} props
 */
export function AuthDialog({ open, onOpenChange, onRequestOtp, onVerifyOtp, onPasswordLogin, onSuccess, resendSeconds = 60, labels }) {
  const t = { ...AUTH_LABELS, ...labels };
  const [mode, setMode] = useState('code');
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('');
  const [secret, setSecret] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait <= 0) return undefined;
    const timer = setTimeout(() => setWait((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);
  useEffect(() => {
    if (!open) { setMode('code'); setStep('phone'); setSecret(''); setError(''); setWait(0); }
  }, [open]);
  const normalized = normalizeIranianMobile(phone) ?? '';
  const validPhone = normalized !== '';
  const run = async (task) => {
    setPending(true); setError('');
    try { return await task(); } catch (e) { setError(e?.message || 'انجام نشد.'); return undefined; } finally { setPending(false); }
  };
  const sendCode = (event) => {
    event?.preventDefault();
    if (!validPhone) { setError(t.invalidPhone); return; }
    return run(async () => { await onRequestOtp(normalized); setStep('code'); setSecret(''); setWait(resendSeconds); });
  };
  const submit = (event) => {
    event.preventDefault();
    if (!secret.trim()) { setError(mode === 'password' ? t.required : t.invalidCode); return; }
    return run(async () => {
      const result = mode === 'password' ? await onPasswordLogin(normalized, secret) : await onVerifyOtp(normalized, toLatinDigits(secret).trim());
      onSuccess?.(result);
      onOpenChange(false);
    });
  };
  const asking = mode === 'code' && step === 'phone';
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl">
        <DialogHeader><DialogTitle>{t.title}</DialogTitle><DialogDescription>{t.phoneHint}</DialogDescription></DialogHeader>
        <form onSubmit={asking ? sendCode : submit} className="grid gap-4" noValidate>
          <Field label={t.phone} required>
            <Input type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={phone} disabled={pending || (!asking && mode === 'code')} onChange={(e) => setPhone(formatIranianMobile(e.target.value))} />
          </Field>
          {!asking ? (
            <Field label={mode === 'password' ? t.password : t.code} required>
              <Input type={mode === 'password' ? 'password' : 'text'} inputMode={mode === 'password' ? undefined : 'numeric'} autoComplete={mode === 'password' ? 'current-password' : 'one-time-code'} dir="ltr" value={secret} onChange={(e) => setSecret(e.target.value)} autoFocus />
            </Field>
          ) : null}
          {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
          <Button type="submit" disabled={pending}>{asking ? t.sendCode : t.verify}</Button>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            {mode === 'code' && step === 'code' ? (
              <>
                <Button type="button" variant="link" className="h-auto p-0" onClick={() => { setStep('phone'); setError(''); }}>{t.edit}</Button>
                <Button type="button" variant="link" className="h-auto p-0" disabled={wait > 0 || pending} onClick={sendCode}>{wait > 0 ? `${t.resendIn} ${fa(wait)} ${t.seconds}` : t.resend}</Button>
              </>
            ) : null}
            {onPasswordLogin ? (
              <Button type="button" variant="link" className="h-auto p-0" onClick={() => { setMode(mode === 'code' ? 'password' : 'code'); setStep('phone'); setSecret(''); setError(''); }}>{mode === 'code' ? t.usePassword : t.useCode}</Button>
            ) : null}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Star rating, read-only or interactive (`onChange` makes it a radio group).
 * @param {{value?:number,onChange?:(value:number)=>void,max?:number,label?:string,className?:string}} props
 */
export function StarRating({ value = 0, onChange, max = 5, label = 'امتیاز', className = '' }) {
  const rounded = Math.round(Number(value) || 0);
  const stars = Array.from({ length: max }, (_, index) => index + 1);
  if (!onChange) {
    return <span className={`inline-flex gap-0.5 text-primary-ink ${className}`} role="img" aria-label={`${label}: ${fa(rounded)} از ${fa(max)}`}>{stars.map((n) => <span key={n} aria-hidden="true">{n <= rounded ? '★' : '☆'}</span>)}</span>;
  }
  return (
    <div role="radiogroup" aria-label={label} className={`inline-flex gap-1 ${className}`}>
      {stars.map((n) => <button key={n} type="button" role="radio" aria-checked={n === rounded} aria-label={`${fa(n)} از ${fa(max)}`} onClick={() => onChange(n)} className="rounded-control px-0.5 text-2xl leading-none text-primary-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{n <= rounded ? '★' : '☆'}</button>)}
    </div>
  );
}

/**
 * Approved reviews with an optional summary header. Rows follow the reviews
 * plugin (`rating`, `title`, `comment`/`body`, `authorName`/`name`, `created_at`).
 * @param {{reviews:ReadonlyArray<Record<string,unknown>>,summary?:{count?:number,averageRating?:number},emptyText?:string,className?:string}} props
 */
export function ReviewList({ reviews, summary, emptyText = 'هنوز نظری ثبت نشده است.', className = '' }) {
  const rows = Array.isArray(reviews) ? reviews : [];
  return (
    <section className={`grid gap-4 ${className}`} dir="rtl" aria-label="نظرات">
      {summary && Number(summary.count) > 0 ? <div className="flex items-center gap-3"><span className="text-2xl font-bold tabular-nums">{fa(Number(summary.averageRating || 0).toFixed(1))}</span><StarRating value={summary.averageRating} /><span className="text-sm text-muted-foreground">({fa(summary.count)} نظر)</span></div> : null}
      {rows.length === 0 ? <EmptyState title={emptyText} /> : <ul className="grid gap-3">{rows.map((review, index) => (
        <li key={review._id || review.id || index} className="rounded-surface border p-surface">
          <div className="flex flex-wrap items-center justify-between gap-2"><StarRating value={review.rating} /><span className="text-xs text-muted-foreground">{formatDate(review.created_at || review.createdAt)}</span></div>
          {review.title ? <h4 className="mt-2 font-semibold">{review.title}</h4> : null}
          {review.comment || review.body ? <p className="mt-1 text-sm leading-7">{review.comment || review.body}</p> : null}
          {review.authorName || review.name ? <p className="mt-2 text-xs text-muted-foreground">{review.authorName || review.name}</p> : null}
        </li>))}</ul>}
    </section>
  );
}

/**
 * Review submission form. `onSubmit({ rating, title, comment })` should call the
 * reviews client; a thrown error is shown under the form.
 * @param {{onSubmit:(values:{rating:number,title:string,comment:string})=>Promise<unknown>,onSubmitted?:()=>void,submitLabel?:string,successMessage?:string}} props
 */
export function ReviewForm({ onSubmit, onSubmitted, submitLabel = 'ثبت نظر', successMessage = 'نظر شما ثبت شد و پس از تأیید نمایش داده می‌شود.' }) {
  const [done, setDone] = useState(false);
  const form = useFormState({
    initialValues: { rating: 0, title: '', comment: '' },
    schema: (v) => (v.rating >= 1 ? {} : { rating: 'امتیاز را انتخاب کنید.' }),
    onSubmit: async (values) => { await onSubmit(values); setDone(true); onSubmitted?.(); },
  });
  if (done) return <p role="status" className="rounded-surface border p-surface text-center" dir="rtl" data-testid="form-success">{successMessage}</p>;
  return (
    <form onSubmit={form.handleSubmit} className="grid gap-4" dir="rtl" noValidate data-testid="review-form">
      <Field label="امتیاز شما" error={form.errors.rating} required><StarRating value={form.values.rating} onChange={(n) => form.setValue('rating', n)} /></Field>
      <Field label="عنوان"><Input {...form.bind('title')} maxLength={120} /></Field>
      <Field label="نظر شما"><Textarea {...form.bind('comment')} rows={4} maxLength={2000} /></Field>
      {form.submitError ? <p role="alert" className="text-sm text-destructive" data-testid="form-error">{form.submitError}</p> : null}
      <Button type="submit" disabled={form.pending} data-testid="form-submit">{submitLabel}</Button>
    </form>
  );
}

const CONTACT_FIELDS = [
  { name: 'name', label: 'نام', required: true },
  { name: 'phone', label: 'شماره تماس', type: 'tel', required: false },
  { name: 'email', label: 'ایمیل', type: 'email', required: false },
  { name: 'message', label: 'پیام', type: 'textarea', required: true },
];

/**
 * Contact form. `onSubmit(values)` should call the forms client; thrown field
 * errors (`error.details`) are shown beside their fields.
 * @param {{onSubmit:(values:Record<string,string>)=>Promise<unknown>,fields?:ReadonlyArray<{name:string,label:string,type?:string,required?:boolean}>,submitLabel?:string,successMessage?:string}} props
 */
export function ContactForm({ onSubmit, fields = CONTACT_FIELDS, submitLabel = 'ارسال پیام', successMessage = 'پیام شما ارسال شد. به‌زودی پاسخ می‌دهیم.' }) {
  const [done, setDone] = useState(false);
  const form = useFormState({
    initialValues: Object.fromEntries(fields.map((f) => [f.name, ''])),
    schema: (v) => Object.fromEntries(fields.filter((f) => f.required && !String(v[f.name] ?? '').trim()).map((f) => [f.name, 'این فیلد الزامی است.'])),
    onSubmit: async (values) => { await onSubmit(values); setDone(true); },
  });
  if (done) return <p role="status" className="rounded-surface border p-surface text-center" dir="rtl" data-testid="form-success">{successMessage}</p>;
  return (
    <form onSubmit={form.handleSubmit} className="grid gap-4" dir="rtl" noValidate data-testid="contact-form">
      {fields.map((f) => (
        <Field key={f.name} label={f.label} required={f.required} error={form.errors[f.name]}>
          {f.type === 'textarea' ? <Textarea {...form.bind(f.name)} rows={5} data-testid={`form-field-${f.name}`} /> : <Input {...form.bind(f.name)} type={f.type || 'text'} data-testid={`form-field-${f.name}`} />}
        </Field>
      ))}
      {form.submitError ? <p role="alert" className="text-sm text-destructive" data-testid="form-error">{form.submitError}</p> : null}
      <Button type="submit" disabled={form.pending} data-testid="form-submit">{submitLabel}</Button>
    </form>
  );
}

/**
 * A customer's orders as a list. Order rows follow the ecommerce plugin
 * (`orderNumber`/`_id`, `status`, `total`, `currency`, `created_at`, `items`).
 * @param {{orders:ReadonlyArray<Record<string,unknown>>,onSelect?:(order:Record<string,unknown>)=>void,emptyText?:string}} props
 */
export function OrderHistory({ orders, onSelect, emptyText = 'هنوز سفارشی ثبت نکرده‌اید.' }) {
  const rows = Array.isArray(orders) ? orders : [];
  if (!rows.length) return <EmptyState title={emptyText} />;
  return (
    <ul className="grid gap-3" dir="rtl">
      {rows.map((order, index) => {
        const id = order.orderNumber || order._id || order.id;
        const count = Array.isArray(order.items) ? order.items.length : null;
        const body = (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">سفارش {id ? `#${id}` : ''}</span><OrderStatus status={order.status} /></div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground"><span>{formatDate(order.created_at || order.createdAt)}{count != null ? ` · ${fa(count)} کالا` : ''}</span><Price amount={order.total ?? order.grandTotal ?? 0} currency={order.currency} className="font-semibold text-foreground" /></div>
          </>
        );
        return <li key={id || index}>{onSelect ? <button type="button" onClick={() => onSelect(order)} className="w-full rounded-surface border p-surface text-start transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{body}</button> : <div className="rounded-surface border p-surface">{body}</div>}</li>;
      })}
    </ul>
  );
}

/**
 * Search input that reports the query after a pause (and on Enter). It does not
 * fire on mount; clearing the box reports an empty query.
 * @param {{value?:string,defaultValue?:string,onSearch:(query:string)=>void,debounceMs?:number,placeholder?:string,label?:string,className?:string}} props
 */
export function SearchBox({ value, defaultValue = '', onSearch, debounceMs = 350, placeholder = 'جستجو…', label = 'جستجو', className = '' }) {
  const [text, setText] = useState(value ?? defaultValue);
  const last = useRef(text);
  const callback = useRef(onSearch);
  callback.current = onSearch;
  useEffect(() => { if (value !== undefined) { setText(value); last.current = value; } }, [value]);
  useEffect(() => {
    if (text === last.current) return undefined;
    const timer = setTimeout(() => { last.current = text; callback.current(text.trim()); }, debounceMs);
    return () => clearTimeout(timer);
  }, [text, debounceMs]);
  return (
    <form role="search" className={className} onSubmit={(event) => { event.preventDefault(); last.current = text; callback.current(text.trim()); }}>
      <Input type="search" data-testid="search-input" aria-label={label} value={text} placeholder={placeholder} onChange={(event) => setText(event.target.value)} />
    </form>
  );
}

/**
 * Facet filters from the ecommerce `getFacets`/`searchProducts` response:
 * `facets=[{key,label,values:[{value,count}]}]`. `value` maps facet key → selected
 * values; `onChange` receives the next map.
 * @param {{facets:ReadonlyArray<{key:string,label:string,values:ReadonlyArray<{value:string,count?:number}>}>,value:Record<string,string[]>,onChange:(next:Record<string,string[]>)=>void,onClear?:()=>void,clearLabel?:string}} props
 */
export function FilterPanel({ facets, value, onChange, onClear, clearLabel = 'پاک کردن فیلترها' }) {
  const groupId = useId();
  const groups = Array.isArray(facets) ? facets.filter((facet) => facet?.values?.length) : [];
  if (!groups.length) return null;
  const toggle = (key, option, checked) => {
    const current = value?.[key] ?? [];
    const next = checked ? [...new Set([...current, option])] : current.filter((item) => item !== option);
    const merged = { ...value, [key]: next };
    if (!next.length) delete merged[key];
    onChange(merged);
  };
  const active = Object.values(value || {}).some((list) => list?.length);
  return (
    <aside className="grid gap-5" dir="rtl" aria-label="فیلترها">
      {groups.map((facet) => (
        <fieldset key={facet.key} className="grid gap-2">
          <legend className="mb-1 font-semibold">{facet.label}</legend>
          {facet.values.map((option, index) => {
            const id = `${groupId}-${facet.key}-${index}`;
            const checked = (value?.[facet.key] ?? []).includes(option.value);
            return <div key={option.value} className="flex items-center gap-2"><Checkbox id={id} checked={checked} onCheckedChange={(next) => toggle(facet.key, option.value, next === true)} /><label htmlFor={id} className="flex-1 cursor-pointer text-sm">{option.value}</label>{option.count != null ? <span className="text-xs tabular-nums text-muted-foreground">{fa(option.count)}</span> : null}</div>;
          })}
        </fieldset>
      ))}
      {active ? <Button type="button" variant="outline" size="sm" onClick={() => (onClear ? onClear() : onChange({}))}>{clearLabel}</Button> : null}
    </aside>
  );
}
