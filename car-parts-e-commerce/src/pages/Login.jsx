import { createElement, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion as M } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Car,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Lock,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { image } from '@/lib/images';
import '@/styles/apex.css';

const EASE = [0.22, 1, 0.36, 1];

const MEMBER_PERKS = [
  {
    icon: Car,
    title: 'گاراژ اختصاصی خودرو',
    desc: 'ثبت مدل خودرو برای مشاهده خودکار قطعات سازگار',
  },
  {
    icon: ShieldCheck,
    title: 'پیگیری لحظه‌ای و گارانتی',
    desc: 'دسترسی به سریال اصالت قطعات و وضعیت ارسال سفارش‌ها',
  },
  {
    icon: Sparkles,
    title: 'تخفیف‌های اعضای کلاب اپکس',
    desc: 'اولویت در پکیج‌های تیونینگ و کلکسیون‌های محدود کربن',
  },
];

function normalizeDigits(value) {
  return String(value || '')
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
}

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function Login() {
  // 'otp' | 'password'
  const [loginMethod, setLoginMethod] = useState('otp');

  // OTP Flow State
  const [phone, setPhone] = useState('');
  const [otpStep, setOtpStep] = useState('phone'); // 'phone' | 'verify'
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '']);
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef([]);

  // Password Flow State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Submission & Feedback State
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // OTP Resend Countdown
  useEffect(() => {
    if (countdown <= 0) return undefined;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const switchMethod = (method) => {
    setLoginMethod(method);
    setError('');
    setNotice('');
  };

  // Step 1: Send OTP (wire to @/api/plugins/auth when Auth plugin is installed)
  const handleSendOtp = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const cleaned = normalizeDigits(phone).replace(/\s+/g, '');
    if (!/^09\d{9}$/.test(cleaned)) {
      setError('لطفاً شماره موبایل معتبر ۱۱ رقمی (شروع با ۰۹) وارد کنید.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setOtpStep('verify');
      setCountdown(60);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    }, 700);
  };

  // OTP Input Handlers
  const handleOtpChange = (index, value) => {
    const normalized = normalizeDigits(value).replace(/\D/g, '');
    if (!normalized) {
      const updated = [...otpDigits];
      updated[index] = '';
      setOtpDigits(updated);
      return;
    }

    // Support pasting full 5-digit code
    if (normalized.length > 1) {
      const chars = normalized.slice(0, 5).split('');
      const updated = ['', '', '', '', ''];
      chars.forEach((c, i) => {
        updated[i] = c;
      });
      setOtpDigits(updated);
      setError('');
      const nextIndex = Math.min(chars.length, 4);
      otpRefs.current[nextIndex]?.focus();
      return;
    }

    const updated = [...otpDigits];
    updated[index] = normalized.slice(-1);
    setOtpDigits(updated);
    setError('');

    if (index < 4) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Step 2: Verify OTP (wire to @/api/plugins/auth when Auth plugin is installed)
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    const code = otpDigits.join('');
    if (code.length < 5) {
      setError('لطفاً کد ۵ رقمی ارسال‌شده را به‌طور کامل وارد کنید.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 800);
  };

  // Email & Password Login (wire to @/api/plugins/auth when Auth plugin is installed)
  const handlePasswordLogin = (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    if (!email.trim() || !password.trim()) {
      setError('لطفاً ایمیل و رمز عبور خود را وارد کنید.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('لطفاً یک آدرس ایمیل معتبر وارد کنید.');
      return;
    }
    if (password.length < 6) {
      setError('رمز عبور باید حداقل ۶ کاراکتر باشد.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 800);
  };

  const handleResendOtp = () => {
    setError('');
    setOtpDigits(['', '', '', '', '']);
    setCountdown(60);
    setNotice('کد تایید جدید ارسال شد.');
    setTimeout(() => otpRefs.current[0]?.focus(), 80);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="min-h-screen w-full bg-[#070709] text-white grid grid-cols-1 lg:grid-cols-12 selection:bg-[#FF5A1F]/30"
        style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
      >
        {/* ==========================================
            RIGHT SIDE (RTL): AUTH FORM COLUMN
        ========================================== */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between p-6 sm:p-10 lg:p-14 relative overflow-hidden">
          {/* Subtle top-right glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FF5A1F]/12 blur-[110px]"
          />

          {/* Top Bar: Brand + Back to Home */}
          <div className="relative flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-[#FF5A1F] flex items-center justify-center shadow-[0_0_24px_rgba(255,90,31,0.45)] group-hover:shadow-[0_0_32px_rgba(255,90,31,0.65)] transition-shadow">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-white fill-none stroke-current stroke-[2.2]"
                >
                  <path d="M12 4L4 19h16L12 4z" />
                  <path d="M12 11v4" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="text-base font-extrabold text-white">
                  اپکس موتور
                </div>
                <div className="text-[10px] font-semibold tracking-[0.22em] text-[#FF5A1F]">
                  APEX MOTOR
                </div>
              </div>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <span>بازگشت به فروشگاه</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Center Auth Card */}
          <div className="relative w-full max-w-md mx-auto my-12">
            {isSuccess ? (
              <M.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="p-8 rounded-3xl bg-[#111114] border border-white/[0.08] text-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-xl font-extrabold text-white mb-2">
                  خوش آمدید!
                </h2>
                <p className="text-sm text-zinc-400 mb-7 leading-relaxed">
                  ورود شما به حساب کاربری اپکس موتور در پیش‌نمایش با موفقیت انجام شد.
                </p>
                <div className="space-y-3">
                  <Link
                    to="/profile"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-sm font-bold transition-colors"
                  >
                    <span>ورود به پروفایل کاربری</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white text-sm font-bold transition-colors"
                  >
                    <span>مشاهده فروشگاه قطعات</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setOtpStep('phone');
                      setOtpDigits(['', '', '', '', '']);
                      setPassword('');
                      setError('');
                      setNotice('');
                    }}
                    className="w-full py-2.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    خروج و بازگشت به فرم ورود
                  </button>
                </div>
              </M.div>
            ) : (
              <M.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <div className="mb-7">
                  <h1 className="text-3xl font-black text-white tracking-tight mb-2">
                    ورود به حساب کاربری
                  </h1>
                  <p className="text-sm text-zinc-400">
                    برای پیگیری سفارش‌ها، مدیریت گاراژ و دسترسی به تخفیف‌ها وارد
                    شوید.
                  </p>
                </div>

                {/* Method Switcher Tabs */}
                <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#111114] border border-white/[0.08] mb-6">
                  <button
                    type="button"
                    onClick={() => switchMethod('otp')}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      loginMethod === 'otp'
                        ? 'bg-[#FF5A1F] text-white shadow-[0_6px_20px_rgba(255,90,31,0.3)]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>شماره موبایل</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMethod('password')}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      loginMethod === 'password'
                        ? 'bg-[#FF5A1F] text-white shadow-[0_6px_20px_rgba(255,90,31,0.3)]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>ایمیل و رمز عبور</span>
                  </button>
                </div>

                {/* Error Banner */}
                <AnimatePresence>
                  {error && (
                    <M.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mb-5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300"
                    >
                      {error}
                    </M.div>
                  )}
                </AnimatePresence>

                {/* Info Notice Banner */}
                <AnimatePresence>
                  {notice && !error && (
                    <M.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mb-5 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 flex items-center gap-2"
                    >
                      <Info className="w-4 h-4 shrink-0" />
                      <span>{notice}</span>
                    </M.div>
                  )}
                </AnimatePresence>

                {/* FORM BODY */}
                <AnimatePresence mode="wait">
                  {loginMethod === 'otp' ? (
                    otpStep === 'phone' ? (
                      <M.form
                        key="otp-phone"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.25 }}
                        onSubmit={handleSendOtp}
                        className="space-y-5"
                      >
                        <div>
                          <label
                            htmlFor="apex-login-phone"
                            className="block text-xs text-zinc-400 mb-2"
                          >
                            شماره موبایل
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              id="apex-login-phone"
                              type="tel"
                              dir="ltr"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="0912 345 6789"
                              className="w-full h-12 pr-11 pl-4 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left placeholder:text-zinc-600 transition-colors"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full h-12 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(255,90,31,0.3)] cursor-pointer"
                        >
                          {isLoading ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <span>دریافت کد تایید</span>
                              <ArrowLeft className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </M.form>
                    ) : (
                      <M.form
                        key="otp-verify"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.25 }}
                        onSubmit={handleVerifyOtp}
                        className="space-y-5"
                      >
                        <div className="flex items-center justify-between text-xs text-zinc-400">
                          <span>
                            کد ۵ رقمی به{' '}
                            <span dir="ltr" className="text-white font-semibold">
                              {phone}
                            </span>{' '}
                            ارسال شد
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setOtpStep('phone');
                              setOtpDigits(['', '', '', '', '']);
                              setError('');
                              setNotice('');
                            }}
                            className="text-[#FF5A1F] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                            ویرایش
                          </button>
                        </div>

                        {/* 5-Digit OTP Inputs (LTR) */}
                        <div dir="ltr" className="grid grid-cols-5 gap-2.5">
                          {otpDigits.map((digit, i) => (
                            <input
                              key={i}
                              ref={(el) => {
                                otpRefs.current[i] = el;
                              }}
                              type="text"
                              inputMode="numeric"
                              maxLength={5}
                              aria-label={`رقم ${i + 1} کد تایید`}
                              value={digit}
                              onChange={(e) => handleOtpChange(i, e.target.value)}
                              onKeyDown={(e) => handleOtpKeyDown(i, e)}
                              className="h-14 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-center text-xl font-bold text-white transition-colors"
                            />
                          ))}
                        </div>

                        {/* Resend Timer */}
                        <div className="text-center text-xs text-zinc-400">
                          {countdown > 0 ? (
                            <span>
                              ارسال مجدد کد تا{' '}
                              <span className="text-white font-mono">
                                {formatTimer(countdown)}
                              </span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={handleResendOtp}
                              className="inline-flex items-center gap-1.5 text-[#FF5A1F] hover:underline cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              ارسال مجدد کد تایید
                            </button>
                          )}
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full h-12 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(255,90,31,0.3)] cursor-pointer"
                        >
                          {isLoading ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <span>تایید و ورود</span>
                          )}
                        </button>
                      </M.form>
                    )
                  ) : (
                    <M.form
                      key="password-form"
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 14 }}
                      transition={{ duration: 0.25 }}
                      onSubmit={handlePasswordLogin}
                      className="space-y-5"
                    >
                      <div>
                        <label
                          htmlFor="apex-login-email"
                          className="block text-xs text-zinc-400 mb-2"
                        >
                          ایمیل
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="apex-login-email"
                            type="email"
                            dir="ltr"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="w-full h-12 pr-11 pl-4 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left placeholder:text-zinc-600 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label
                            htmlFor="apex-login-password"
                            className="text-xs text-zinc-400"
                          >
                            رمز عبور
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setError('');
                              setNotice(
                                'برای بازیابی رمز عبور، از تب «شماره موبایل» وارد شوید یا با پشتیبانی تماس بگیرید.'
                              );
                            }}
                            className="text-xs text-[#FF5A1F] hover:underline cursor-pointer"
                          >
                            فراموشی رمز عبور؟
                          </button>
                        </div>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="apex-login-password"
                            type={showPassword ? 'text' : 'password'}
                            dir="ltr"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full h-12 pr-11 pl-11 rounded-xl bg-[#111114] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left placeholder:text-zinc-600 transition-colors"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label="نمایش رمز عبور"
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      <label className="flex items-center gap-2.5 text-xs text-zinc-400 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="accent-[#FF5A1F] w-4 h-4 rounded"
                        />
                        <span>مرا در این دستگاه به خاطر بسپار</span>
                      </label>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-12 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(255,90,31,0.3)] cursor-pointer"
                      >
                        {isLoading ? (
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>ورود به حساب</span>
                            <ArrowLeft className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </M.form>
                  )}
                </AnimatePresence>

                {/* Divider */}
                <div className="relative my-7">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/[0.08]" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-3 bg-[#070709] text-zinc-500">یا</span>
                  </div>
                </div>

                {/* Google Auth Button */}
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setNotice(
                      'ورود با حساب گوگل پس از فعال‌سازی افزونه احراز هویت در پنل سایت در دسترس خواهد بود.'
                    );
                  }}
                  className="w-full h-12 rounded-xl bg-[#111114] hover:bg-white/[0.06] border border-white/10 text-xs font-semibold text-zinc-200 flex items-center justify-center gap-3 transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 5.04c1.94 0 3.68.67 5.05 1.98l3.78-3.78C18.54 1.19 15.55 0 12 0 7.31 0 3.25 2.69 1.28 6.61l4.41 3.42C6.73 6.91 9.15 5.04 12 5.04z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.87 3c2.26-2.09 3.55-5.17 3.55-8.82z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.69 14.97a7.17 7.17 0 0 1 0-4.94L1.28 6.61a12 12 0 0 0 0 10.78l4.41-3.42z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3c-1.08.72-2.45 1.16-4.06 1.16-2.85 0-5.27-1.87-6.31-4.28l-4.41 3.42C3.25 21.31 7.31 24 12 24z"
                    />
                  </svg>
                  <span>ادامه با حساب گوگل</span>
                </button>

                {/* Register Link */}
                <p className="text-center text-xs text-zinc-400 mt-7">
                  حساب کاربری ندارید؟{' '}
                  <button
                    type="button"
                    onClick={() => {
                      switchMethod('otp');
                      setOtpStep('phone');
                      setNotice(
                        'با وارد کردن شماره موبایل، حساب کاربری جدید شما به‌صورت خودکار ایجاد می‌شود.'
                      );
                    }}
                    className="text-[#FF5A1F] font-bold hover:underline cursor-pointer"
                  >
                    ساخت حساب جدید
                  </button>
                </p>
              </M.div>
            )}
          </div>

          {/* Footer Legal */}
          <div className="relative text-center text-[11px] text-zinc-500">
            ورود شما به معنای پذیرش{' '}
            <Link to="/about" className="text-zinc-300 hover:text-white">
              قوانین و مقررات
            </Link>{' '}
            و{' '}
            <Link to="/about" className="text-zinc-300 hover:text-white">
              حریم خصوصی
            </Link>{' '}
            اپکس موتور است.
          </div>
        </div>

        {/* ==========================================
            LEFT SIDE (RTL): AUTOMOTIVE VISUAL PANEL
        ========================================== */}
        <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 relative overflow-hidden bg-[#0c0c10] border-r border-white/[0.06] p-12 xl:p-16 flex-col justify-between">
          {/* Background Photo (managed local asset) */}
          <img
            src={image('cockpitHotspot')}
            alt="کابین اسپرت فیبرکربن اپکس موتور"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/65 to-[#070709]/40" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#070709]/80 via-transparent to-transparent" />

          {/* Top Tag */}
          <div className="relative z-10 flex justify-end">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-medium text-zinc-200">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
              <span>کلاب اعضای اپکس موتور</span>
            </span>
          </div>

          {/* Bottom Copy & Member Perks */}
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl xl:text-4xl font-black text-white leading-snug mb-4">
              تجربه شخصی‌سازی خودرو، دقیق‌تر و سریع‌تر از همیشه.
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed mb-8">
              با عضویت در اپکس موتور، قطعات سازگار با خودروی خود را در یک نگاه
              ببینید و از خدمات نصب تخصصی و گارانتی رسمی بهره‌مند شوید.
            </p>

            <div className="space-y-3.5">
              {MEMBER_PERKS.map(({ icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-black/55 backdrop-blur-xl border border-white/[0.08]"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 flex items-center justify-center shrink-0">
                    {createElement(icon, { className: 'w-5 h-5 text-[#FF5A1F]' })}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{title}</div>
                    <div className="text-xs text-zinc-400 mt-0.5">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
