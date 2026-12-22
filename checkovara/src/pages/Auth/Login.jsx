/**
 * ورود و ثبت‌نام مشتریان چکوارا — کد پیامکی، رمز عبور و بازیابی رمز.
 * با افزونهٔ auth (site_user) کار می‌کند؛ ورود کارکنان در /admin/login می‌ماند.
 */

import { useEffect, useState, useSyncExternalStore } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, ShieldCheck } from "lucide-react";
import { formatIranianMobile, normalizeIranianMobile, toLatinDigits } from "@/api/auth";
import {
  forgotPassword,
  hasAuthToken,
  loginWithPassword,
  logout,
  requestOtp,
  resetPassword,
  safeReturnPath,
  verifyOtp,
} from "@/api/plugins/auth";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { faNum } from "@/lib/fa-num";
import { usePageTitle } from "@/lib/use-page-title";
import { cn } from "@/lib/utils";

const RESEND_SECONDS = 60;

// `hasAuthToken()` reads localStorage, which does not exist during the
// first-frame render, so the signed-in state is decided after mount.
const emptySubscribe = () => () => {};
const alwaysTrue = () => true;
const alwaysFalse = () => false;

function errText(cause, fallback) {
  return cause instanceof Error && cause.message ? cause.message : fallback;
}

function digitsOnly(value) {
  return toLatinDigits(value).replace(/\D/g, "");
}

function PhoneField({ value, onChange, disabled, id = "auth-phone" }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>شمارهٔ موبایل</Label>
      <Input
        id={id}
        dir="ltr"
        inputMode="tel"
        autoComplete="tel"
        disabled={disabled}
        value={value}
        onChange={(event) => onChange(toLatinDigits(event.target.value))}
        className="tabular-nums"
      />
    </div>
  );
}

export default function AuthLogin() {
  usePageTitle("ورود و ثبت‌نام");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const nextPath = safeReturnPath(searchParams.get("next"), "/");

  const mounted = useSyncExternalStore(emptySubscribe, alwaysTrue, alwaysFalse);
  const [loggedOut, setLoggedOut] = useState(false);
  const signedIn = mounted && !loggedOut && hasAuthToken();

  const [mode, setMode] = useState("otp"); // "otp" | "password"
  const [stage, setStage] = useState("phone"); // "phone" | "code" | "reset"
  const [phone, setPhone] = useState("");
  const [canonicalPhone, setCanonicalPhone] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return undefined;
    const timer = setTimeout(() => setCountdown((value) => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  function clearFeedback() {
    setError("");
    setNotice("");
  }

  function resetFields() {
    setCode("");
    setPassword("");
    clearFeedback();
  }

  function switchMode(next) {
    if (next === mode && stage === "phone") return;
    setMode(next);
    setStage("phone");
    resetFields();
  }

  function finishLogin() {
    queryClient.invalidateQueries();
    navigate(nextPath, { replace: true });
  }

  function validatePhone() {
    const canonical = normalizeIranianMobile(phone);
    if (!canonical) {
      setError("شمارهٔ موبایل معتبر نیست؛ شمارهٔ ۱۱ رقمی با ۰۹ را وارد کنید.");
      return null;
    }
    setCanonicalPhone(canonical);
    return canonical;
  }

  async function requestCode(event) {
    event?.preventDefault();
    clearFeedback();
    const canonical = validatePhone();
    if (!canonical) return;
    setBusy(true);
    try {
      await requestOtp(canonical);
      setStage("code");
      setCode("");
      setCountdown(RESEND_SECONDS);
      setNotice("کد تأیید پیامک شد؛ آن را در کادر زیر وارد کنید.");
    } catch (cause) {
      setError(errText(cause, "ارسال کد تأیید انجام نشد. کمی بعد دوباره تلاش کنید."));
    } finally {
      setBusy(false);
    }
  }

  async function resendCode() {
    if (busy || countdown > 0 || !canonicalPhone) return;
    clearFeedback();
    setBusy(true);
    try {
      await requestOtp(canonicalPhone);
      setCountdown(RESEND_SECONDS);
      setNotice("کد تازه پیامک شد.");
    } catch (cause) {
      setError(errText(cause, "ارسال دوبارهٔ کد انجام نشد. کمی بعد دوباره تلاش کنید."));
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(event) {
    event.preventDefault();
    clearFeedback();
    const otp = digitsOnly(code);
    if (!/^\d{4,8}$/.test(otp)) {
      setError("کد پیامک‌شده را کامل وارد کنید.");
      return;
    }
    setBusy(true);
    try {
      await verifyOtp(canonicalPhone, otp);
      finishLogin();
    } catch (cause) {
      setError(errText(cause, "کد واردشده درست نیست یا منقضی شده است؛ کد تازه بگیرید."));
    } finally {
      setBusy(false);
    }
  }

  async function passwordLogin(event) {
    event.preventDefault();
    clearFeedback();
    const canonical = validatePhone();
    if (!canonical) return;
    if (!password) {
      setError("رمز عبور را وارد کنید.");
      return;
    }
    setBusy(true);
    try {
      await loginWithPassword(canonical, password);
      finishLogin();
    } catch (cause) {
      setError(errText(cause, "ورود با رمز عبور انجام نشد؛ شماره و رمز را بررسی کنید."));
    } finally {
      setBusy(false);
    }
  }

  async function sendResetCode() {
    clearFeedback();
    const canonical = validatePhone();
    if (!canonical) return;
    setBusy(true);
    try {
      await forgotPassword(canonical);
      setStage("reset");
      setCode("");
      setPassword("");
      setCountdown(RESEND_SECONDS);
      setNotice("اگر حسابی با این شماره وجود داشته باشد، کد بازیابی پیامک می‌شود.");
    } catch (cause) {
      setError(errText(cause, "ارسال کد بازیابی انجام نشد. کمی بعد دوباره تلاش کنید."));
    } finally {
      setBusy(false);
    }
  }

  async function submitReset(event) {
    event.preventDefault();
    clearFeedback();
    const canonical = normalizeIranianMobile(phone);
    const otp = digitsOnly(code);
    if (!canonical) {
      setError("شمارهٔ موبایل معتبر نیست.");
      return;
    }
    if (!/^\d{4,8}$/.test(otp)) {
      setError("کد بازیابی را کامل وارد کنید.");
      return;
    }
    if (!password) {
      setError("رمز عبور جدید را وارد کنید.");
      return;
    }
    setBusy(true);
    try {
      await resetPassword(canonical, otp, password);
      setMode("password");
      setStage("phone");
      resetFields();
      setNotice("رمز عبور ثبت شد؛ اکنون وارد شوید.");
    } catch (cause) {
      setError(errText(cause, "بازیابی رمز عبور انجام نشد؛ کد و رمز جدید را بررسی کنید."));
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    try {
      await logout();
    } catch {
      // افزونهٔ auth نشست محلی را در همهٔ مسیرهای خروج پاک می‌کند.
    } finally {
      queryClient.invalidateQueries();
      setLoggedOut(true);
      setBusy(false);
    }
  }

  if (signedIn) {
    return (
      <section className="mx-auto w-full max-w-md px-4 py-12 sm:px-6">
        <div className="rounded-[1.75rem] border border-border/70 bg-white p-6 text-center shadow-sm sm:p-8">
          <span
            aria-hidden="true"
            className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"
          >
            <ShieldCheck className="size-7" />
          </span>
          <h1 className="mt-4 text-2xl font-black tracking-tight">وارد حساب خود شده‌اید</h1>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            چک‌های شما در داشبورد، فهرست و تقویم سررسید در دسترس است.
          </p>
          <div className="mt-6 grid gap-3">
            <Link to="/" className={cn(buttonVariants(), "h-11 w-full rounded-full")}>
              ادامه در داشبورد
            </Link>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={handleLogout}
              className="h-11 w-full rounded-full"
            >
              <LogOut aria-hidden="true" className="size-4" />
              {busy ? "در حال خروج…" : "خروج از حساب"}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-[1.75rem] border border-border/70 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold text-white">
          <ShieldCheck aria-hidden="true" className="size-3.5 text-brand-300" />
          حساب چکوارا
        </span>
        <h1 className="mt-4 text-2xl font-black tracking-tight">ورود و ثبت‌نام</h1>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          چک‌ها و اسناد مالی فقط در حساب خودتان ذخیره می‌شود. با شماره موبایل وارد شوید؛ اگر هنوز حساب
          ندارید، همان ورود برایتان حساب می‌سازد.
        </p>

        {stage !== "reset" ? (
          <div
            role="group"
            aria-label="روش ورود"
            className="mt-6 grid grid-cols-2 gap-1 rounded-2xl border border-border/70 bg-neutral-50 p-1"
          >
            {[
              { key: "otp", label: "کد پیامکی" },
              { key: "password", label: "رمز عبور" },
            ].map((option) => (
              <button
                key={option.key}
                type="button"
                aria-pressed={mode === option.key}
                onClick={() => switchMode(option.key)}
                className={cn(
                  "rounded-xl px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  mode === option.key
                    ? "bg-white text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}

        {notice ? (
          <p role="status" className="mt-4 rounded-xl bg-brand-50 px-3.5 py-2.5 text-sm font-bold text-brand-700">
            {notice}
          </p>
        ) : null}
        {error ? (
          <p
            role="alert"
            className="mt-4 rounded-xl bg-state-error/10 px-3.5 py-2.5 text-sm font-bold text-state-error-ink"
          >
            {error}
          </p>
        ) : null}

        {stage === "phone" && mode === "otp" ? (
          <form onSubmit={requestCode} className="mt-5 space-y-4">
            <PhoneField value={phone} onChange={setPhone} disabled={busy} />
            <Button type="submit" disabled={busy} className="h-11 w-full rounded-full">
              {busy ? "در حال ارسال…" : "دریافت کد تأیید و ورود"}
            </Button>
          </form>
        ) : null}

        {stage === "code" ? (
          <form onSubmit={verifyCode} className="mt-5 space-y-4">
            <p className="text-sm leading-7 text-muted-foreground">
              کد تأیید به شمارهٔ{" "}
              <span dir="ltr" className="font-bold tabular-nums">
                {formatIranianMobile(canonicalPhone)}
              </span>{" "}
              پیامک شد.
            </p>
            <div className="space-y-2">
              <Label htmlFor="auth-code">کد تأیید</Label>
              <Input
                id="auth-code"
                dir="ltr"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                placeholder="123456"
                disabled={busy}
                value={code}
                onChange={(event) => setCode(toLatinDigits(event.target.value))}
                className="text-center text-base font-black tabular-nums"
              />
            </div>
            <Button type="submit" disabled={busy} className="h-11 w-full rounded-full">
              {busy ? "در حال بررسی…" : "ورود"}
            </Button>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <button
                type="button"
                disabled={busy || countdown > 0}
                onClick={resendCode}
                className="font-bold text-brand-700 underline underline-offset-4 disabled:text-muted-foreground disabled:no-underline"
              >
                {countdown > 0 ? `ارسال دوباره (${faNum(countdown)})` : "ارسال دوبارهٔ کد"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStage("phone");
                  resetFields();
                }}
                className="text-muted-foreground underline underline-offset-4"
              >
                تغییر شماره
              </button>
            </div>
            <p className="text-center text-xs leading-6 text-muted-foreground">
              حساب ندارید؟ همین کد، حساب شما را می‌سازد.
            </p>
          </form>
        ) : null}

        {stage === "phone" && mode === "password" ? (
          <form onSubmit={passwordLogin} className="mt-5 space-y-4">
            <PhoneField value={phone} onChange={setPhone} disabled={busy} />
            <div className="space-y-2">
              <Label htmlFor="auth-password">رمز عبور</Label>
              <Input
                id="auth-password"
                type="password"
                autoComplete="current-password"
                disabled={busy}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <Button type="submit" disabled={busy} className="h-11 w-full rounded-full">
              {busy ? "در حال ورود…" : "ورود با رمز عبور"}
            </Button>
            <button
              type="button"
              onClick={sendResetCode}
              className="block w-full text-center text-sm font-bold text-brand-700 underline underline-offset-4"
            >
              فراموشی رمز عبور
            </button>
          </form>
        ) : null}

        {stage === "reset" ? (
          <form onSubmit={submitReset} className="mt-5 space-y-4">
            <p className="text-sm leading-7 text-muted-foreground">
              کد بازیابی به شمارهٔ{" "}
              <span dir="ltr" className="font-bold tabular-nums">
                {formatIranianMobile(phone)}
              </span>{" "}
              پیامک شد؛ کد و رمز جدید را وارد کنید.
            </p>
            <div className="space-y-2">
              <Label htmlFor="auth-reset-code">کد بازیابی</Label>
              <Input
                id="auth-reset-code"
                dir="ltr"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                placeholder="123456"
                disabled={busy}
                value={code}
                onChange={(event) => setCode(toLatinDigits(event.target.value))}
                className="text-center text-base font-black tabular-nums"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="auth-new-password">رمز عبور جدید</Label>
              <Input
                id="auth-new-password"
                type="password"
                autoComplete="new-password"
                minLength={6}
                disabled={busy}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <Button type="submit" disabled={busy} className="h-11 w-full rounded-full">
              {busy ? "در حال ثبت…" : "ثبت رمز جدید و ورود"}
            </Button>
            <button
              type="button"
              onClick={() => {
                setMode("otp");
                setStage("phone");
                resetFields();
              }}
              className="block w-full text-center text-sm font-bold text-brand-700 underline underline-offset-4"
            >
              بازگشت به ورود
            </button>
          </form>
        ) : null}
      </div>
    </section>
  );
}
