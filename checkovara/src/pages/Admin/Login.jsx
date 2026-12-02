import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  forgotPassword, loginAdminWithPassword, requestAdminOtp, resetPassword, verifyAdminOtp,
} from '@/api/plugins/auth';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('otp');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function switchMode(next) {
    setMode(next);
    setSent(false);
    setOtp('');
    setPassword('');
    setError('');
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (mode === 'password') {
        await loginAdminWithPassword(phone, password);
        navigate('/admin', { replace: true });
      } else if (mode === 'reset') {
        if (!sent) {
          await forgotPassword(phone);
          setSent(true);
        } else {
          await resetPassword(phone, otp, password);
          switchMode('password');
          setError('رمز عبور ثبت شد. اکنون وارد شوید.');
        }
      } else if (!sent) {
        await requestAdminOtp(phone);
        setSent(true);
      } else {
        await verifyAdminOtp(phone, otp);
        navigate('/admin', { replace: true });
      }
    } catch (cause) {
      setError(cause?.message || 'درخواست انجام نشد');
    } finally {
      setBusy(false);
    }
  }

  return <main dir="rtl" className="grid min-h-screen place-items-center p-6">
    <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl border p-6">
      <h1 className="text-2xl font-bold">{mode === 'reset' ? 'بازیابی رمز عبور' : 'ورود مدیر سایت'}</h1>
      {mode !== 'reset' && <div className="flex gap-2" role="group" aria-label="روش ورود">
        <button type="button" aria-pressed={mode === 'otp'} onClick={() => switchMode('otp')} className="rounded-lg border px-3 py-2">ورود با کد</button>
        <button type="button" aria-pressed={mode === 'password'} onClick={() => switchMode('password')} className="rounded-lg border px-3 py-2">ورود با رمز</button>
      </div>}
      <label className="block">شماره همراه<input required inputMode="tel" autoComplete="tel" disabled={sent || busy} value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label>
      {sent && <label className="block">کد تأیید<input required inputMode="numeric" autoComplete="one-time-code" minLength={6} maxLength={6} value={otp} onChange={(event) => setOtp(event.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label>}
      {(mode === 'password' || (mode === 'reset' && sent)) && <label className="block">{mode === 'reset' ? 'رمز عبور جدید' : 'رمز عبور'}<input required type="password" autoComplete={mode === 'reset' ? 'new-password' : 'current-password'} minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border p-3" /></label>}
      {mode === 'reset' && sent && <p className="text-sm">کد ارسال‌شده و رمز عبور جدید را وارد کنید.</p>}
      {error && <p role={error.startsWith('رمز عبور ثبت شد') ? 'status' : 'alert'} className="text-sm">{error}</p>}
      <button disabled={busy} className="w-full rounded-lg border p-3">{busy ? 'لطفاً صبر کنید…' : mode === 'password' ? 'ورود با رمز' : mode === 'reset' ? sent ? 'ثبت رمز جدید' : 'دریافت کد بازیابی' : sent ? 'تأیید و ورود' : 'دریافت کد'}</button>
      {mode !== 'reset' ? <button type="button" onClick={() => switchMode('reset')} className="text-sm underline">فراموشی یا تنظیم رمز عبور</button> : <button type="button" onClick={() => switchMode('password')} className="text-sm underline">بازگشت به ورود</button>}
    </form>
  </main>;
}
