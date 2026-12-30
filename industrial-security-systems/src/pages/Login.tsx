import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  Eye,
  EyeOff,
  FileText,
  Info,
  LifeBuoy,
  Lock,
  Package,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { ROUTES } from "@/lib/nav";
import { Logo } from "@/components/glyphs";

type AuthMode = "otp" | "password";
type AlertState = { type: "error" | "success" | "info"; message: string } | null;

function toEnglishDigits(str: string): string {
  return str
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/\D/g, "");
}

function formatCountdown(totalSeconds: number): string {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("otp");
  const [otpStep, setOtpStep] = useState<"phone" | "verify">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [secondsRemaining, setSecondsRemaining] = useState(120);
  const [timerActive, setTimerActive] = useState(false);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [alert, setAlert] = useState<AlertState>(null);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  /* 2-minute OTP countdown */
  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive]);

  function startCountdown() {
    setSecondsRemaining(120);
    setTimerActive(true);
  }

  function switchAuthMode(next: AuthMode) {
    setAlert(null);
    setMode(next);
    if (next === "otp") {
      setOtpStep("phone");
    }
  }

  function handlePhoneSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAlert(null);
    const normalized = toEnglishDigits(phone.trim());
    setPhone(normalized);

    if (!/^09\d{9}$/.test(normalized)) {
      setAlert({
        type: "error",
        message: "لطفاً یک شماره موبایل معتبر ۱۱ رقمی (شروع با 09) وارد کنید.",
      });
      phoneInputRef.current?.focus();
      return;
    }

    setOtp(["", "", "", "", "", ""]);
    setOtpStep("verify");
    startCountdown();
    setAlert({
      type: "success",
      message: "کد تایید ۶ رقمی با موفقیت به شماره شما ارسال شد.",
    });
    window.setTimeout(() => otpRefs.current[0]?.focus(), 30);
  }

  function backToPhoneStep() {
    setTimerActive(false);
    setAlert(null);
    setOtpStep("phone");
    window.setTimeout(() => phoneInputRef.current?.focus(), 30);
  }

  function resendOtp() {
    if (secondsRemaining > 0) return;
    startCountdown();
    setAlert({ type: "success", message: "کد تایید جدید مجدداً ارسال شد." });
    otpRefs.current[0]?.focus();
  }

  function handleOtpChange(idx: number, raw: string) {
    const val = toEnglishDigits(raw).slice(-1);
    setOtp((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
    if (val && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  }

  function handleOtpKeyDown(idx: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = toEnglishDigits(e.clipboardData.getData("text")).slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setOtp(next);
    const nextFocus = Math.min(pasted.length, 5);
    otpRefs.current[nextFocus]?.focus();
  }

  function handleVerifySubmit(e: React.FormEvent) {
    e.preventDefault();
    setAlert(null);
    const code = otp.join("");
    if (code.length < 6) {
      setAlert({
        type: "error",
        message: "لطفاً هر ۶ رقم کد تایید را به‌طور کامل وارد کنید.",
      });
      return;
    }
    setAlert({
      type: "success",
      message: "ورود با موفقیت انجام شد. در حال انتقال به پنل کاربری...",
    });
    window.setTimeout(() => navigate(ROUTES.profile), 600);
  }

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAlert(null);
    if (!identifier.trim() || password.length < 6) {
      setAlert({
        type: "error",
        message: "لطفاً نام کاربری (موبایل یا ایمیل) و رمز عبور معتبر (حداقل ۶ کاراکتر) وارد کنید.",
      });
      return;
    }
    setAlert({
      type: "success",
      message: "احراز هویت با موفقیت انجام شد. در حال انتقال به پنل کاربری...",
    });
    window.setTimeout(() => navigate(ROUTES.profile), 600);
  }

  function openForgotPassword() {
    setMode("otp");
    setOtpStep("phone");
    setAlert({
      type: "info",
      message: "برای بازیابی دسترسی، کافیست با شماره موبایل و کد تایید پیامکی وارد شوید.",
    });
    window.setTimeout(() => phoneInputRef.current?.focus(), 30);
  }

  const inputCls =
    "w-full h-12 rounded-lg border border-gray-300 bg-brand-light/50 text-left text-sm text-brand-graphite placeholder:text-gray-400 transition-[border-color,box-shadow,background-color] duration-200 focus:border-brand-graphite focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-brand-yellow/30";

  return (
    <div className="flex min-h-screen flex-col antialiased selection:bg-brand-yellow selection:text-brand-graphite lg:flex-row">
      {/* ==================== RIGHT PANEL: AUTH FORM (RTL PRIMARY) ==================== */}
      <main className="relative z-10 flex min-h-screen w-full flex-col justify-between bg-white px-6 py-8 shadow-xl sm:px-12 lg:w-1/2 lg:px-14 lg:shadow-none xl:w-[46%] xl:px-20">
        {/* Top Bar: Brand & Back Link */}
        <header className="flex items-center justify-between border-b border-brand-light pb-5">
          <Link to={ROUTES.home} className="group flex items-center gap-3">
            <Logo size={40} />
            <div>
              <div className="text-lg leading-none font-extrabold tracking-tight text-brand-graphite">ایمن صنعت</div>
              <div className="mt-1 text-[11px] font-medium text-brand-steel">سیستم‌های نظارت تصویری</div>
            </div>
          </Link>

          <Link
            to={ROUTES.home}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-steel transition-colors hover:text-brand-graphite"
          >
            <span>بازگشت به فروشگاه</span>
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </header>

        {/* Center Form Container */}
        <div className="mx-auto my-10 w-full max-w-md">
          {/* Heading */}
          <div className="mb-7">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded border border-brand-yellow/40 bg-brand-yellow/20 px-2.5 py-1 text-[11px] font-bold text-brand-graphite">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-graphite" />
              حساب کاربری و پنل همکاران
            </span>
            <h1 className="text-2xl font-black tracking-tight text-brand-graphite sm:text-3xl">
              ورود به حساب کاربری
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-brand-steel">
              برای پیگیری سفارش‌ها، ثبت گارانتی ۳۶ ماهه و دریافت پیش‌فاکتور وارد شوید.
            </p>
          </div>

          {/* Auth Method Tabs */}
          <div className="mb-6 grid grid-cols-2 rounded-lg border border-gray-200/70 bg-brand-light p-1">
            <button
              type="button"
              onClick={() => switchAuthMode("otp")}
              className={cn(
                "cursor-pointer rounded-md py-2.5 text-xs transition-all sm:text-sm",
                mode === "otp"
                  ? "bg-white font-bold text-brand-graphite shadow-sm"
                  : "font-semibold text-brand-steel hover:text-brand-graphite",
              )}
            >
              ورود با کد تایید (پیامک)
            </button>
            <button
              type="button"
              onClick={() => switchAuthMode("password")}
              className={cn(
                "cursor-pointer rounded-md py-2.5 text-xs transition-all sm:text-sm",
                mode === "password"
                  ? "bg-white font-bold text-brand-graphite shadow-sm"
                  : "font-semibold text-brand-steel hover:text-brand-graphite",
              )}
            >
              ورود با رمز عبور
            </button>
          </div>

          {/* Alert / Status Box */}
          {alert && (
            <div
              role="status"
              className={cn(
                "mb-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs font-medium",
                alert.type === "error" && "border-red-200 bg-red-50 text-red-700",
                alert.type === "success" && "border-emerald-200 bg-emerald-50 text-emerald-800",
                alert.type === "info" && "border-amber-200 bg-amber-50 text-amber-800",
              )}
            >
              <span className="mt-0.5 shrink-0">
                {alert.type === "error" && <AlertTriangle className="h-4 w-4" />}
                {alert.type === "success" && <CheckCircle2 className="h-4 w-4" />}
                {alert.type === "info" && <Info className="h-4 w-4" />}
              </span>
              <span className="leading-relaxed">{alert.message}</span>
            </div>
          )}

          {/* MODE 1: OTP STEP 1 (PHONE NUMBER) */}
          {mode === "otp" && otpStep === "phone" && (
            <form onSubmit={handlePhoneSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="phoneInput" className="mb-2 block text-xs font-bold text-brand-graphite">
                  شماره موبایل
                </label>
                <div className="relative">
                  <input
                    ref={phoneInputRef}
                    id="phoneInput"
                    type="tel"
                    inputMode="numeric"
                    maxLength={11}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09123456789"
                    dir="ltr"
                    required
                    className={cn(inputCls, "pr-4 pl-12 font-semibold tracking-wider")}
                  />
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-brand-steel">
                    <Smartphone className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-brand-steel">
                  کد تایید ۶ رقمی به این شماره پیامک خواهد شد. در صورت نداشتن حساب، ثبت‌نام به‌صورت خودکار انجام
                  می‌شود.
                </p>
              </div>

              <button
                type="submit"
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-yellow text-sm font-extrabold text-brand-graphite shadow-sm transition-all hover:bg-brand-yellow-hover active:scale-[0.99]"
              >
                <span>دریافت کد تایید</span>
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </form>
          )}

          {/* MODE 1: OTP STEP 2 (VERIFY CODE) */}
          {mode === "otp" && otpStep === "verify" && (
            <form onSubmit={handleVerifySubmit} className="space-y-5" noValidate>
              <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-brand-light px-3.5 py-2.5">
                <div className="text-xs text-brand-steel">
                  کد تایید برای{" "}
                  <strong className="font-bold text-brand-graphite" dir="ltr">
                    {phone}
                  </strong>{" "}
                  ارسال شد.
                </div>
                <button
                  type="button"
                  onClick={backToPhoneStep}
                  className="cursor-pointer text-xs font-bold text-brand-graphite underline hover:text-brand-steel"
                >
                  ویرایش شماره
                </button>
              </div>

              <div>
                <label className="mb-2.5 block text-xs font-bold text-brand-graphite">
                  کد ۶ رقمی ارسال‌شده را وارد کنید
                </label>
                <div className="grid grid-cols-6 gap-2 sm:gap-2.5" dir="ltr">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      onPaste={handleOtpPaste}
                      aria-label={`رقم ${idx + 1} کد تایید`}
                      className="tnum h-12 rounded-lg border border-gray-300 bg-brand-light/40 text-center text-lg font-extrabold text-brand-graphite transition focus:border-brand-graphite focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-brand-yellow/35 sm:h-14"
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-brand-steel">
                  ارسال مجدد کد تا{" "}
                  <strong className="tnum font-bold text-brand-graphite" dir="ltr">
                    {formatCountdown(secondsRemaining)}
                  </strong>{" "}
                  دیگر
                </span>
                <button
                  type="button"
                  onClick={resendOtp}
                  disabled={secondsRemaining > 0}
                  className={cn(
                    "font-bold transition-colors",
                    secondsRemaining > 0
                      ? "cursor-not-allowed text-brand-steel opacity-50"
                      : "cursor-pointer text-brand-graphite underline hover:text-brand-steel",
                  )}
                >
                  ارسال مجدد کد
                </button>
              </div>

              <button
                type="submit"
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-yellow text-sm font-extrabold text-brand-graphite shadow-sm transition-all hover:bg-brand-yellow-hover active:scale-[0.99]"
              >
                <span>تایید و ورود به پنل</span>
              </button>
            </form>
          )}

          {/* MODE 2: PASSWORD LOGIN */}
          {mode === "password" && (
            <form onSubmit={handlePasswordSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="loginIdentifier" className="mb-2 block text-xs font-bold text-brand-graphite">
                  شماره موبایل یا ایمیل
                </label>
                <input
                  id="loginIdentifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="09123456789 یا name@company.ir"
                  dir="ltr"
                  required
                  className={cn(inputCls, "px-4 font-medium")}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="passwordInput" className="block text-xs font-bold text-brand-graphite">
                    رمز عبور
                  </label>
                  <button
                    type="button"
                    onClick={openForgotPassword}
                    className="cursor-pointer text-[11px] font-bold text-brand-steel transition-colors hover:text-brand-graphite"
                  >
                    رمز عبور را فراموش کرده‌اید؟
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="passwordInput"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    dir="ltr"
                    required
                    className={cn(inputCls, "pr-4 pl-12 font-medium")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label="نمایش یا مخفی کردن رمز عبور"
                    className="absolute inset-y-0 left-0 flex cursor-pointer items-center pl-3.5 text-brand-steel transition-colors hover:text-brand-graphite"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" strokeWidth={1.8} />
                    ) : (
                      <Eye className="h-5 w-5" strokeWidth={1.8} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="inline-flex cursor-pointer select-none items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-brand-graphite"
                  />
                  <span className="text-xs font-medium text-brand-steel">مرا در این دستگاه به خاطر بسپار</span>
                </label>
              </div>

              <button
                type="submit"
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand-yellow text-sm font-extrabold text-brand-graphite shadow-sm transition-all hover:bg-brand-yellow-hover active:scale-[0.99]"
              >
                <span>ورود به حساب کاربری</span>
                <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </form>
          )}

          {/* Terms Note */}
          <p className="mt-6 text-center text-[11px] leading-relaxed text-brand-steel">
            ورود شما به معنای پذیرش{" "}
            <Link
              to={ROUTES.consultation}
              className="font-bold text-brand-graphite underline decoration-brand-yellow decoration-2 underline-offset-4"
            >
              شرایط و قوانین ایمن صنعت
            </Link>{" "}
            و{" "}
            <Link
              to={ROUTES.consultation}
              className="font-bold text-brand-graphite underline decoration-brand-yellow decoration-2 underline-offset-4"
            >
              حریم خصوصی
            </Link>{" "}
            است.
          </p>
        </div>

        {/* Bottom Security & Support Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-light pt-5 text-[11px] text-brand-steel">
          <div className="flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-emerald-600" />
            <span>اتصال امن و رمزنگاری‌شده SSL</span>
          </div>
          <div>
            پشتیبانی فنی:{" "}
            <a href="tel:02188888888" className="font-bold text-brand-graphite" dir="ltr">
              ۰۲۱-۸۸۸۸۸۸۸۸
            </a>
          </div>
        </footer>
      </main>

      {/* ==================== LEFT PANEL: INDUSTRIAL BRAND SHOWCASE ==================== */}
      <aside className="bg-arch-grid relative hidden flex-col justify-between overflow-hidden p-12 text-white lg:flex lg:w-1/2 xl:w-[54%] xl:p-16">
        {/* Subtle Architectural Crosshairs */}
        <div className="pointer-events-none absolute top-10 left-10 font-mono text-xl text-white/15 select-none">+</div>
        <div className="pointer-events-none absolute top-10 right-10 font-mono text-xl text-white/15 select-none">+</div>
        <div className="pointer-events-none absolute bottom-10 left-10 font-mono text-xl text-white/15 select-none">+</div>
        <div className="pointer-events-none absolute bottom-10 right-10 font-mono text-xl text-white/15 select-none">+</div>

        {/* Subtle Radial Glow */}
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-yellow/10 blur-3xl" />

        {/* Top Technical Tag */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded border border-white/10 bg-brand-surface/70 px-3 py-1.5 text-xs font-medium text-gray-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-yellow" />
            <span>سامانه یکپارچه مشتریان و نصابان حرفه‌ای</span>
          </div>
          <span className="font-mono text-[11px] tracking-widest text-brand-steel" dir="ltr">
            SEC-PORTAL // V2.4
          </span>
        </div>

        {/* Main Industrial Value Proposition */}
        <div className="relative z-10 my-auto max-w-xl">
          <div className="mb-6 h-1 w-12 bg-brand-yellow" />
          <h2 className="text-3xl leading-tight font-black tracking-tight xl:text-4xl">
            مدیریت هوشمند تجهیزات امنیتی و <span className="text-brand-yellow">پروژه‌های نظارتی</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-300/90 xl:text-base">
            با ورود به پنل اختصاصی ایمن صنعت، به تمامی سوابق خرید، کارت‌های گارانتی، پیش‌فاکتورهای رسمی و مشاوره تخصصی
            مهندسان ما دسترسی مستقیم خواهید داشت.
          </p>

          {/* 4 Structured Industrial Feature Cards */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-brand-surface/60 p-4 transition-colors hover:border-brand-yellow/40">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-yellow/15 text-brand-yellow">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <h3 className="text-sm font-bold text-white">ثبت و استعلام گارانتی ۳۶ ماهه</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-400">
                پیگیری وضعیت گارانتی و خدمات پس از فروش با شماره سریال
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-brand-surface/60 p-4 transition-colors hover:border-brand-yellow/40">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-yellow/15 text-brand-yellow">
                <FileText className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <h3 className="text-sm font-bold text-white">صدور آنی پیش‌فاکتور رسمی</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-400">ویژه شرکت‌ها، سازمان‌ها و خریدهای پروژه‌ای</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-brand-surface/60 p-4 transition-colors hover:border-brand-yellow/40">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-yellow/15 text-brand-yellow">
                <Package className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <h3 className="text-sm font-bold text-white">رهگیری لحظه‌ای سفارش‌ها</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-400">
                مشاهده وضعیت بسته‌بندی، ارسال و زمان‌بندی نصب
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-brand-surface/60 p-4 transition-colors hover:border-brand-yellow/40">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-yellow/15 text-brand-yellow">
                <LifeBuoy className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <h3 className="text-sm font-bold text-white">پشتیبانی فنی ۲۴ ساعته</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-400">
                ارتباط مستقیم با تیم مهندسی و رفع اشکال از راه دور
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Trust Metrics Bar */}
        <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
          <div>
            <div className="tnum text-2xl font-black text-brand-yellow">+۱,۵۰۰</div>
            <div className="mt-0.5 text-xs text-gray-400">پروژه نصب موفق</div>
          </div>
          <div>
            <div className="text-2xl font-black text-brand-yellow">۳۶ ماه</div>
            <div className="mt-0.5 text-xs text-gray-400">گارانتی معتبر تعویض</div>
          </div>
          <div>
            <div className="tnum text-2xl font-black text-brand-yellow">۱۰۰٪</div>
            <div className="mt-0.5 text-xs text-gray-400">تضمین اصالت کالا</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
