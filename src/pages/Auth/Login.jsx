import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Landmark, Loader2 } from 'lucide-react';
import {
  requestOtp,
  verifyOtp,
  loginWithPassword,
  forgotPassword,
  resetPassword,
  safeReturnPath,
} from '@/api/plugins/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toLatinDigits } from '@/lib/cheque';
import { siteConfig } from '@/config/site';

const PHONE_RE = /^09\d{9}$/;

function roleOf(result) {
  const r = result && typeof result === 'object' ? result : {};
  return r.role || r.user?.role || r.data?.role || r.data?.user?.role || '';
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-state-error-ink">
      {message}
    </p>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const returnTo = params.get('return') || params.get('next');

  // mode: otp | password | forgot | reset
  const [mode, setMode] = useState('otp');
  const [step, setStep] = useState('phone'); // phone | code (otp mode)
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  const normPhone = toLatinDigits(phone).replace(/\s/g, '');

  const goAfter = (result) => {
    if (roleOf(result) === 'admin') navigate('/admin', { replace: true });
    else navigate(safeReturnPath(returnTo, '/'), { replace: true });
  };

  const switchMode = (next) => {
    setMode(next);
    setStep('phone');
    setCode('');
    setPassword('');
    setNewPassword('');
    setErrors({});
    setInfo('');
  };

  const checkPhone = () => {
    if (!PHONE_RE.test(normPhone)) {
      setErrors({ phone: 'شماره موبایل را با فرمت ۰۹۱۲۱۲۳۴۵۶۷ وارد کنید.' });
      return false;
    }
    return true;
  };

  const run = async (fn, fieldOnError) => {
    setBusy(true);
    setErrors({});
    setInfo('');
    try {
      await fn();
    } catch (err) {
      setErrors({ [fieldOnError]: err?.message || 'درخواست انجام نشد. دوباره تلاش کنید.' });
    } finally {
      setBusy(false);
    }
  };

  const sendCode = (e) => {
    e?.preventDefault();
    if (!checkPhone()) return;
    run(async () => {
      await requestOtp(normPhone);
      setStep('code');
      setInfo('کد تأیید پیامک شد.');
    }, 'phone');
  };

  const submitOtp = (e) => {
    e.preventDefault();
    const c = toLatinDigits(code).trim();
    if (!c) {
      setErrors({ code: 'کد تأیید را وارد کنید.' });
      return;
    }
    run(async () => {
      const result = await verifyOtp(normPhone, c);
      goAfter(result);
    }, 'code');
  };

  const submitPassword = (e) => {
    e.preventDefault();
    if (!checkPhone()) return;
    if (!password) {
      setErrors({ password: 'رمز عبور را وارد کنید.' });
      return;
    }
    run(async () => {
      const result = await loginWithPassword(normPhone, password);
      goAfter(result);
    }, 'password');
  };

  const submitForgot = (e) => {
    e.preventDefault();
    if (!checkPhone()) return;
    run(async () => {
      await forgotPassword(normPhone);
      setMode('reset');
      setInfo('اگر این شماره ثبت شده باشد، کد بازیابی پیامک می‌شود.');
    }, 'phone');
  };

  const submitReset = (e) => {
    e.preventDefault();
    const c = toLatinDigits(code).trim();
    const next = {};
    if (!c) next.code = 'کد بازیابی را وارد کنید.';
    if (newPassword.length < 6) next.newPassword = 'رمز جدید حداقل ۶ نویسه باشد.';
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    run(async () => {
      await resetPassword(normPhone, c, newPassword);
      setMode('password');
      setCode('');
      setNewPassword('');
      setPassword('');
      setInfo('رمز عبور تغییر کرد. اکنون با رمز جدید وارد شوید.');
    }, 'code');
  };

  const phoneField = (disabled) => (
    <div>
      <Label htmlFor="login-phone">شماره موبایل</Label>
      <Input
        id="login-phone"
        name="phone"
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        dir="ltr"
        placeholder="09121234567"
        value={phone}
        disabled={disabled || busy}
        onChange={(e) => setPhone(e.target.value)}
        aria-invalid={errors.phone ? 'true' : undefined}
        aria-describedby={errors.phone ? 'login-phone-err' : undefined}
        className="mt-1 min-h-11 text-start"
      />
      <FieldError id="login-phone-err" message={errors.phone} />
    </div>
  );

  const codeField = (label) => (
    <div>
      <Label htmlFor="login-code">{label}</Label>
      <Input
        id="login-code"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        dir="ltr"
        value={code}
        disabled={busy}
        onChange={(e) => setCode(e.target.value)}
        aria-invalid={errors.code ? 'true' : undefined}
        aria-describedby={errors.code ? 'login-code-err' : undefined}
        className="mt-1 min-h-11 text-start"
      />
      <FieldError id="login-code-err" message={errors.code} />
    </div>
  );

  const submitLabel = (text) =>
    busy ? (
      <>
        <Loader2 className="size-4 animate-spin" aria-hidden="true" /> در حال انجام…
      </>
    ) : (
      text
    );

  const linkBtn =
    'min-h-11 rounded-lg px-2 text-sm font-medium text-brand-700 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600';

  return (
    <div className="mx-auto w-full max-w-md space-y-6 py-4">
      <div className="space-y-2 text-center">
        {logoOk ? (
          <img
            src={siteConfig.logoUrl}
            alt=""
            width="64"
            height="64"
            className="mx-auto size-16 rounded-xl object-contain"
            onError={() => setLogoOk(false)}
          />
        ) : (
          <Landmark className="mx-auto size-12 text-brand-700" aria-hidden="true" />
        )}
        <h1 className="cheque-heading text-2xl font-bold text-ink">
          {mode === 'forgot' || mode === 'reset' ? 'بازیابی رمز عبور' : 'ورود به چک‌یار'}
        </h1>
        <p className="text-sm text-muted">با شماره موبایل وارد شوید تا چک‌های شما فقط برای خودتان نمایش داده شود.</p>
      </div>

      <div className="rounded-xl border border-neutral-300 bg-white p-5">
        {info ? (
          <p role="status" className="mb-4 rounded-lg bg-brand-50 p-3 text-sm text-brand-900">
            {info}
          </p>
        ) : null}

        {mode === 'otp' && step === 'phone' ? (
          <form onSubmit={sendCode} className="space-y-4" noValidate>
            {phoneField(false)}
            <Button type="submit" className="min-h-11 w-full" disabled={busy}>
              {submitLabel('ارسال کد تأیید')}
            </Button>
          </form>
        ) : null}

        {mode === 'otp' && step === 'code' ? (
          <form onSubmit={submitOtp} className="space-y-4" noValidate>
            {phoneField(true)}
            {codeField('کد تأیید پیامک‌شده')}
            <Button type="submit" className="min-h-11 w-full" disabled={busy}>
              {submitLabel('ورود')}
            </Button>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button type="button" className={linkBtn} disabled={busy} onClick={sendCode}>
                ارسال دوباره کد
              </button>
              <button
                type="button"
                className={linkBtn}
                disabled={busy}
                onClick={() => {
                  setStep('phone');
                  setCode('');
                  setErrors({});
                  setInfo('');
                }}
              >
                ویرایش شماره
              </button>
            </div>
          </form>
        ) : null}

        {mode === 'password' ? (
          <form onSubmit={submitPassword} className="space-y-4" noValidate>
            {phoneField(false)}
            <div>
              <Label htmlFor="login-password">رمز عبور</Label>
              <Input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                dir="ltr"
                value={password}
                disabled={busy}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={errors.password ? 'true' : undefined}
                aria-describedby={errors.password ? 'login-password-err' : undefined}
                className="mt-1 min-h-11 text-start"
              />
              <FieldError id="login-password-err" message={errors.password} />
            </div>
            <Button type="submit" className="min-h-11 w-full" disabled={busy}>
              {submitLabel('ورود')}
            </Button>
            <button type="button" className={linkBtn} onClick={() => switchMode('forgot')}>
              رمز عبور را فراموش کرده‌ام
            </button>
          </form>
        ) : null}

        {mode === 'forgot' ? (
          <form onSubmit={submitForgot} className="space-y-4" noValidate>
            {phoneField(false)}
            <Button type="submit" className="min-h-11 w-full" disabled={busy}>
              {submitLabel('ارسال کد بازیابی')}
            </Button>
          </form>
        ) : null}

        {mode === 'reset' ? (
          <form onSubmit={submitReset} className="space-y-4" noValidate>
            {phoneField(true)}
            {codeField('کد بازیابی')}
            <div>
              <Label htmlFor="login-new-password">رمز عبور جدید</Label>
              <Input
                id="login-new-password"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                dir="ltr"
                value={newPassword}
                disabled={busy}
                onChange={(e) => setNewPassword(e.target.value)}
                aria-invalid={errors.newPassword ? 'true' : undefined}
                aria-describedby={errors.newPassword ? 'login-new-password-err' : undefined}
                className="mt-1 min-h-11 text-start"
              />
              <FieldError id="login-new-password-err" message={errors.newPassword} />
            </div>
            <Button type="submit" className="min-h-11 w-full" disabled={busy}>
              {submitLabel('تغییر رمز عبور')}
            </Button>
          </form>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 border-t border-neutral-200 pt-4">
          {mode !== 'otp' ? (
            <button type="button" className={linkBtn} onClick={() => switchMode('otp')}>
              ورود با کد یکبارمصرف
            </button>
          ) : null}
          {mode !== 'password' && mode !== 'reset' ? (
            <button type="button" className={linkBtn} onClick={() => switchMode('password')}>
              ورود با رمز عبور
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
