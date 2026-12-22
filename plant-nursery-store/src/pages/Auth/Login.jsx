import { useEffect, useState, useSyncExternalStore } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { KeyRound, LogOut, MessageSquareText, Phone, ShieldCheck, Sprout } from "lucide-react";
import { normalizeIranianMobile } from "@/api/auth";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import { faNum, pluginPath } from "@/lib/nursery-ui";
import { cn } from "@/lib/utils";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const RESEND_SECONDS = 60;
const emptySubscribe = () => () => {};
const alwaysTrue = () => true;
const alwaysFalse = () => false;
const fieldClass = "h-13 rounded-control border-input bg-background px-4 py-3 focus-visible:ring-2 focus-visible:ring-ring";

function digitsOnly(value) {
  return String(value || "").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[^0-9]/g, "");
}

export default function Login() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const nextPath = safeReturnPath(searchParams.get("next"), "/");

  // Token presence is checked after mount only: the auth SDK reads
  // localStorage, which does not exist during the server first-frame render.
  const mounted = useSyncExternalStore(emptySubscribe, alwaysTrue, alwaysFalse);
  const [loggedOut, setLoggedOut] = useState(false);
  const signedIn = mounted && !loggedOut && hasAuthToken();

  const [mode, setMode] = useState("otp"); // otp | password
  const [stage, setStage] = useState("phone"); // phone | code | reset
  const [phone, setPhone] = useState("");
  const [canonicalPhone, setCanonicalPhone] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return undefined;
    const timer = setTimeout(() => setCountdown((value) => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  function finishLogin() {
    queryClient.invalidateQueries();
    navigate(nextPath, { replace: true });
  }

  function leaveReset() {
    setStage("phone");
    setCode("");
    setNewPassword("");
    setCountdown(0);
  }

  function switchMode(next) {
    if (stage === "reset") leaveReset();
    setMode(next);
    setError("");
    setNotice("");
  }

  function validatePhone() {
    const canonical = normalizeIranianMobile(phone);
    if (!canonical) {
      setError("شماره موبایل معتبر نیست؛ شماره ۱۱ رقمی با ۰۹ را وارد کنید.");
      return null;
    }
    setCanonicalPhone(canonical);
    return canonical;
  }

  async function handleRequestCode(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const canonical = validatePhone();
    if (!canonical) return;
    setBusy(true);
    try {
      await requestOtp(canonical);
      setStage("code");
      setCode("");
      setCountdown(RESEND_SECONDS);
      setNotice("کد ورود پیامک شد. آن را در کادر زیر وارد کنید.");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "ارسال کد ورود انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    if (countdown > 0 || busy || !canonicalPhone) return;
    setError("");
    setBusy(true);
    try {
      await requestOtp(canonicalPhone);
      setCountdown(RESEND_SECONDS);
      setNotice("کد جدید پیامک شد.");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "ارسال دوباره کد انجام نشد. کمی بعد دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function handleVerify(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const otp = digitsOnly(code);
    if (!/^\d{4,8}$/.test(otp)) {
      setError("کد پیامک‌شده را کامل وارد کنید.");
      return;
    }
    setBusy(true);
    try {
      await verifyOtp(canonicalPhone, otp);
      finishLogin();
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "کد واردشده درست نیست یا منقضی شده است. کد تازه بگیرید و دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function handlePasswordLogin(event) {
    event.preventDefault();
    setError("");
    setNotice("");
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
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "ورود با رمز عبور انجام نشد. شماره و رمز را بررسی کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function handleForgot() {
    setError("");
    setNotice("");
    const canonical = validatePhone();
    if (!canonical) return;
    setBusy(true);
    try {
      await forgotPassword(canonical);
      setStage("reset");
      setCode("");
      setPassword("");
      setNewPassword("");
      setCountdown(RESEND_SECONDS);
      setNotice("اگر حسابی با این شماره وجود داشته باشد، کد بازیابی رمز پیامک می‌شود. کد را همراه رمز جدید در کادرهای زیر وارد کنید.");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "ارسال کد بازیابی انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function handleResendReset() {
    if (countdown > 0 || busy || !canonicalPhone) return;
    setError("");
    setBusy(true);
    try {
      await forgotPassword(canonicalPhone);
      setCountdown(RESEND_SECONDS);
      setNotice("اگر حسابی با این شماره وجود داشته باشد، کد بازیابی تازه پیامک می‌شود.");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "ارسال دوباره کد بازیابی انجام نشد. کمی بعد دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function handleReset(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    const otp = digitsOnly(code);
    if (!/^\d{4,8}$/.test(otp)) {
      setError("کد پیامک‌شده را کامل وارد کنید.");
      return;
    }
    if (!newPassword) {
      setError("رمز عبور جدید را وارد کنید.");
      return;
    }
    setBusy(true);
    try {
      // The SDK clears any local token; the visitor signs in again.
      await resetPassword(canonicalPhone, otp, newPassword);
      leaveReset();
      setMode("password");
      setPassword("");
      setNotice("رمز عبور تغییر کرد. اکنون با شماره موبایل و رمز جدید وارد شوید.");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "تغییر رمز عبور انجام نشد. کد و رمز جدید را بررسی کنید.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    try {
      await logout();
    } catch {
      // The local session is cleared by the SDK on logout failure paths too;
      // the header re-reads the profile either way.
    } finally {
      queryClient.invalidateQueries();
      setLoggedOut(true);
      setBusy(false);
    }
  }

  return (
    <>
      <SeoHead
        title="ورود مشتریان | جوانه‌زار"
        description="ورود به حساب مشتریان فروشگاه جوانه‌زار با کد یکبارمصرف پیامکی یا رمز عبور؛ پیگیری سفارش، نشانی‌های ذخیره‌شده و خرید سریع‌تر."
        ogImage={image("greenhouse-hero", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "ورود مشتریان" }]} />

      <section className="container-max px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_460px] lg:gap-12">
          <div className="order-2 lg:order-1">
            <div className="relative hidden h-full min-h-[540px] overflow-hidden rounded-surface lg:block">
              <img
                src={image("greenhouse-hero", { width: 1100, format: "webp" })}
                alt="ردیف گیاهان سبز در گلخانه جوانه‌زار زیر نور ملایم"
                width="1100"
                height="1300"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 via-brand-950/35 to-transparent px-8 pb-8 pt-24 text-brand-50">
                <p className="font-heading text-2xl font-bold leading-snug">گیاه سالم، از نهالستان تا خانه شما</p>
                <p className="max-w-md pt-2 text-sm leading-7 text-brand-100">
                  سفارش‌هایتان را پیگیری کنید، نشانی تحویل را ذخیره کنید و برای گیاه بعدی فقط کافی است وارد شوید.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-surface lg:hidden">
              <img
                src={image("greenhouse-hero", { width: 900, format: "webp" })}
                alt="ردیف گیاهان سبز در گلخانه جوانه‌زار"
                width="900"
                height="500"
                loading="lazy"
                className="aspect-[16/8] w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="rounded-surface border border-border bg-card px-6 py-8 shadow-sm sm:px-9 sm:py-10">
              {signedIn ? (
                <>
                  <span className="grid size-14 place-items-center rounded-full bg-brand-100 text-brand-900" aria-hidden>
                    <Sprout className="size-7" />
                  </span>
                  <h1 className="pt-5 font-heading text-3xl font-bold leading-snug">
                    وارد حساب خود شده‌اید
                  </h1>
                  <p className="pt-3 leading-8 text-muted-foreground">
                    سفارش‌ها و نشانی‌های ذخیره‌شده شما در دسترس است. برای ادامه خرید به فروشگاه برگردید یا سفارش‌های قبلی را پیگیری کنید.
                  </p>
                  <div className="grid gap-3 pt-7">
                    <a
                      href={pluginPath(SHOP_ROUTES.account)}
                      className="inline-flex h-13 items-center justify-center rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      مشاهده حساب و سفارش‌ها
                    </a>
                    <Link
                      to="/shop"
                      className="inline-flex h-13 items-center justify-center rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      ادامه خرید از فروشگاه
                    </Link>
                    <Button type="button" variant="ghost" disabled={busy} onClick={handleLogout} className="justify-center text-muted-foreground">
                      <LogOut className="size-4" aria-hidden />
                      خروج از حساب
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <h1 className="font-heading text-3xl font-bold leading-snug sm:text-4xl">ورود به جوانه‌زار</h1>
                  <p className="pt-3 leading-8 text-muted-foreground">
                    با شماره موبایل و کد یکبارمصرف پیامکی وارد شوید؛ نیازی به رمز عبور نیست و کد، همان لحظه به موبایلتان پیامک می‌شود.
                  </p>

                  <div className="flex gap-2 pt-7" role="tablist" aria-label="روش ورود">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === "otp"}
                      onClick={() => switchMode("otp")}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-pill border px-4 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        mode === "otp" ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background hover:bg-subtle",
                      )}
                    >
                      <MessageSquareText className="size-4" aria-hidden />
                      ورود با پیامک
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === "password"}
                      onClick={() => switchMode("password")}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-pill border px-4 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        mode === "password" ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background hover:bg-subtle",
                      )}
                    >
                      <KeyRound className="size-4" aria-hidden />
                      ورود با رمز عبور
                    </button>
                  </div>

                  {error ? (
                    <p role="alert" className="mt-5 rounded-2xl border border-destructive/40 bg-card px-4 py-3 text-sm leading-7 text-state-error-ink">
                      {error}
                    </p>
                  ) : null}
                  {notice ? (
                    <p role="status" className="mt-5 rounded-2xl border border-border bg-subtle px-4 py-3 text-sm leading-7 text-muted-foreground">
                      {notice}
                    </p>
                  ) : null}

                  {mode === "otp" && stage === "phone" ? (
                    <form onSubmit={handleRequestCode} className="grid gap-4 pt-6" noValidate>
                      <label className="grid gap-1.5 text-sm font-medium">
                        شماره موبایل
                        <span className="relative">
                          <Phone className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
                          <Input
                            type="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
                            inputMode="tel"
                            autoComplete="tel"
                            dir="ltr"
                            className={cn(fieldClass, "pe-12 text-left")}
                            aria-describedby="login-phone-hint"
                          />
                        </span>
                      </label>
                      <p id="login-phone-hint" className="text-xs leading-6 text-muted-foreground">
                        کد ورود فقط به همین شماره پیامک می‌شود؛ شماره باید متعلق به مالک حساب باشد.
                      </p>
                      <Button type="submit" disabled={busy} className="h-13 rounded-pill py-3.5 text-base">
                        {busy ? "در حال ارسال کد…" : "دریافت کد ورود با پیامک"}
                      </Button>
                    </form>
                  ) : null}

                  {mode === "otp" && stage === "code" ? (
                    <form onSubmit={handleVerify} className="grid gap-4 pt-6" noValidate>
                      <p className="text-sm leading-7 text-muted-foreground">
                        کد پیامک‌شده به شماره <span dir="ltr" className="font-bold text-foreground">{canonicalPhone}</span> را وارد کنید.
                      </p>
                      <label className="grid gap-1.5 text-sm font-medium">
                        کد ورود پیامکی
                        <Input
                          value={code}
                          onChange={(event) => setCode(digitsOnly(event.target.value))}
                          placeholder="•••••"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          dir="ltr"
                          maxLength={8}
                          className={cn(fieldClass, "text-center text-xl tracking-[0.4em]")}
                          autoFocus
                        />
                      </label>
                      <Button type="submit" disabled={busy || !code} className="h-13 rounded-pill py-3.5 text-base">
                        {busy ? "در حال بررسی کد…" : "ورود به حساب"}
                      </Button>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <button
                          type="button"
                          onClick={() => { setStage("phone"); setCode(""); setCountdown(0); setError(""); setNotice(""); }}
                          className="rounded-sm font-bold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          تغییر شماره موبایل
                        </button>
                        {countdown > 0 ? (
                          <span className="text-muted-foreground">ارسال دوباره کد تا {faNum(countdown)} ثانیه دیگر</span>
                        ) : (
                          <button
                            type="button"
                            onClick={handleResend}
                            disabled={busy}
                            className="rounded-sm font-bold text-primary underline underline-offset-4 hover:no-underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            کد را دوباره پیامک کنید
                          </button>
                        )}
                      </div>
                    </form>
                  ) : null}

                  {mode === "password" && stage === "reset" ? (
                    <form onSubmit={handleReset} className="grid gap-4 pt-6" noValidate>
                      <p className="text-sm leading-7 text-muted-foreground">
                        بازیابی رمز برای شماره <span dir="ltr" className="font-bold text-foreground">{canonicalPhone}</span>
                      </p>
                      <label className="grid gap-1.5 text-sm font-medium">
                        کد بازیابی پیامکی
                        <Input
                          value={code}
                          onChange={(event) => setCode(digitsOnly(event.target.value))}
                          placeholder="•••••"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          dir="ltr"
                          maxLength={8}
                          className={cn(fieldClass, "text-center text-xl tracking-[0.4em]")}
                          autoFocus
                        />
                      </label>
                      <label className="grid gap-1.5 text-sm font-medium">
                        رمز عبور جدید
                        <Input
                          type="password"
                          value={newPassword}
                          onChange={(event) => setNewPassword(event.target.value)}
                          autoComplete="new-password"
                          dir="ltr"
                          className={cn(fieldClass, "text-left")}
                        />
                      </label>
                      <Button type="submit" disabled={busy || !code || !newPassword} className="h-13 rounded-pill py-3.5 text-base">
                        {busy ? "در حال ثبت رمز جدید…" : "ثبت رمز عبور جدید"}
                      </Button>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <button
                          type="button"
                          onClick={() => switchMode("password")}
                          className="rounded-sm font-bold text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          بازگشت به ورود با رمز
                        </button>
                        {countdown > 0 ? (
                          <span className="text-muted-foreground">ارسال دوباره کد تا {faNum(countdown)} ثانیه دیگر</span>
                        ) : (
                          <button
                            type="button"
                            onClick={handleResendReset}
                            disabled={busy}
                            className="rounded-sm font-bold text-primary underline underline-offset-4 hover:no-underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            کد را دوباره پیامک کنید
                          </button>
                        )}
                      </div>
                    </form>
                  ) : null}

                  {mode === "password" && stage !== "reset" ? (
                    <form onSubmit={handlePasswordLogin} className="grid gap-4 pt-6" noValidate>
                      <label className="grid gap-1.5 text-sm font-medium">
                        شماره موبایل
                        <span className="relative">
                          <Phone className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
                          <Input
                            type="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
                            inputMode="tel"
                            autoComplete="username tel"
                            dir="ltr"
                            className={cn(fieldClass, "pe-12 text-left")}
                          />
                        </span>
                      </label>
                      <label className="grid gap-1.5 text-sm font-medium">
                        رمز عبور
                        <Input
                          type="password"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder="رمز عبور حساب"
                          autoComplete="current-password"
                          dir="ltr"
                          className={cn(fieldClass, "text-left")}
                        />
                      </label>
                      <Button type="submit" disabled={busy} className="h-13 rounded-pill py-3.5 text-base">
                        {busy ? "در حال ورود…" : "ورود با رمز عبور"}
                      </Button>
                      <button
                        type="button"
                        onClick={handleForgot}
                        disabled={busy}
                        className="justify-self-start rounded-sm text-sm font-bold text-primary underline underline-offset-4 hover:no-underline disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        رمز عبور را فراموش کرده‌ام
                      </button>
                    </form>
                  ) : null}

                  <p className="flex items-start gap-2 pt-7 text-xs leading-6 text-muted-foreground">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    ورود فقط روی همین سایت و با کد پیامکی یا رمز عبور انجام می‌شود؛ اطلاعات ورود هرگز با ایمیل یا پیام‌رسان دیگری درخواست نمی‌شود.
                  </p>
                  <p className="pt-3 text-sm leading-7 text-muted-foreground">
                    هنوز گیاهتان را انتخاب نکرده‌اید؟{" "}
                    <Link to="/shop" className="font-bold text-primary underline underline-offset-4 hover:no-underline">
                      فروشگاه را ببینید
                    </Link>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
