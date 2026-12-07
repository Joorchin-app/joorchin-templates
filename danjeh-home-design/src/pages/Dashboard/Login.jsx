import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  Smartphone,
} from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { getClient, isHosted, resetClient } from "@/lib/joorchin-sdk";

export default function DashboardLogin() {
  const { locale, dir, setLocale } = useLang();
  const isFa = locale === "fa";
  const navigate = useNavigate();

  const [mode, setMode] = useState("password");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  const inputCls =
    "w-full rounded-xl border border-[#DDD3C4] bg-[#FBF9F5] px-4 py-3 text-sm text-[#1D1815] placeholder:text-[#A39689] transition-colors duration-150 ease-out focus:border-[#8C5A3C] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/20";

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const client = await getClient();
      await client.auth.loginStaffWithPassword(phone.trim(), password);
      resetClient();
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err?.message || (isFa ? "شماره موبایل یا رمز عبور نادرست است" : "Invalid phone number or password"));
    } finally {
      setLoading(false);
    }
  };

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const client = await getClient();
      await client.auth.requestStaffOtp(phone.trim());
      setOtpSent(true);
    } catch (err) {
      setError(err?.message || (isFa ? "ارسال کد تایید ناموفق بود" : "Could not send verification code"));
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const client = await getClient();
      await client.auth.loginStaffViaPhoneOtp(phone.trim(), otp.trim());
      resetClient();
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err?.message || (isFa ? "کد تایید نادرست یا منقضی شده است" : "Invalid or expired verification code"));
    } finally {
      setLoading(false);
    }
  };

  const highlights = [
    {
      icon: Layers,
      title: isFa ? "مدیریت پروژه‌ها و پرده‌ها" : "Portfolio & Curtains",
      desc: isFa ? "افزودن، ویرایش و انتشار نمونه‌کارها در چند ثانیه" : "Publish or update projects and collections in seconds",
    },
    {
      icon: ImageIcon,
      title: isFa ? "تغییر تصاویر صفحات سایت" : "Live Site Media",
      desc: isFa ? "آپلود مستقیم تصاویر بنر، استودیو و گالری‌ها" : "Replace hero, studio, and section photography directly",
    },
    {
      icon: Inbox,
      title: isFa ? "صندوق درخواست‌های مشتریان" : "Client Inquiries",
      desc: isFa ? "مشاهده و تماس سریع با درخواست‌های مشاوره و اندازه‌گیری" : "Review consultation and measurement leads in one place",
    },
  ];

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#F4EFE6] lg:grid-cols-12">
      {/* Architectural Brand Panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#1D1815] p-12 text-[#F5EFE6] lg:col-span-5 lg:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #E6D8C5 1px, transparent 1px), linear-gradient(to bottom, #E6D8C5 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8C5A3C] text-sm font-semibold tracking-wide text-white">
              DH
            </div>
            <div>
              <p className="text-sm font-medium text-white">{isFa ? "دانژه هوم" : "Danjeh Home"}</p>
              <p className="text-xs text-[#A89B8C]">{isFa ? "استودیو معماری و طراحی داخلی" : "Architecture & Interior Studio"}</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div className="space-y-3">
            <span className="inline-block rounded-full border border-[#8C5A3C]/50 bg-[#8C5A3C]/15 px-3 py-1 text-xs font-medium text-[#E0B79A]">
              {isFa ? "پنل مدیریت یکپارچه" : "Studio Workspace"}
            </span>
            <h2 className="text-3xl font-medium leading-snug text-white">
              {isFa ? "همه بخش‌های سایت در یک میز کار ساده و دقیق" : "Everything your studio needs in one calm workspace"}
            </h2>
          </div>

          <div className="space-y-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8C5A3C]/25 text-[#E0B79A]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white">{item.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#A89B8C]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 text-xs text-[#7D7165]">
          {isFa ? "ساخته‌شده با Joorchin SDK" : "Powered by Joorchin SDK"}
        </p>
      </aside>

      {/* Login Form Panel */}
      <main className="flex flex-col justify-between px-4 py-8 sm:px-8 lg:col-span-7 lg:px-16">
        <div className="mx-auto flex w-full max-w-md items-center justify-between">
          <Link
            to="/"
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl px-2.5 -ms-2.5 text-xs font-medium text-[#6D6257] transition-colors duration-150 ease-out hover:bg-[#E9E1D4] hover:text-[#1D1815] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/25"
          >
            <BackIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
            {isFa ? "بازگشت به سایت" : "Back to site"}
          </Link>
          <button
            type="button"
            onClick={() => setLocale(isFa ? "en" : "fa")}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD3C4] bg-white px-3 py-1.5 text-xs font-medium text-[#4A4036] transition-colors duration-150 ease-out hover:bg-[#FAF7F2]"
          >
            <Globe className="h-3.5 w-3.5 text-[#8C5A3C]" strokeWidth={1.75} />
            {isFa ? "English" : "فارسی"}
          </button>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          <div className="overflow-hidden rounded-3xl border border-[#E2D8C8] bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-7 space-y-2">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8C5A3C] text-white shadow-xs">
                <Lock className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h1 className="text-2xl font-medium text-[#1D1815]">
                {isFa ? "ورود به پنل مدیریت" : "Sign in to Studio"}
              </h1>
              <p className="text-sm text-[#6D6257]">
                {isFa ? "شماره موبایل مدیریتی خود را وارد کنید" : "Enter your studio administrator credentials"}
              </p>
            </div>

            {!isHosted ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                {isFa
                  ? "شناسه برنامه (VITE_APP_ID) تنظیم نشده است. مقدار آن را در فایل .env وارد کنید."
                  : "VITE_APP_ID is not configured. Set it in .env to connect to the Joorchin backend."}
              </div>
            ) : (
              <>
                <div className="mb-6 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4EFE6] p-1.5">
                  <button
                    type="button"
                    onClick={() => { setMode("password"); setError(""); }}
                    className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/25 ${
                      mode === "password" ? "bg-white text-[#8C5A3C] shadow-xs" : "text-[#6D6257] hover:text-[#1D1815]"
                    }`}
                  >
                    <KeyRound className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {isFa ? "رمز عبور" : "Password"}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMode("otp"); setError(""); }}
                    className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/25 ${
                      mode === "otp" ? "bg-white text-[#8C5A3C] shadow-xs" : "text-[#6D6257] hover:text-[#1D1815]"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" strokeWidth={1.75} />
                    {isFa ? "کد پیامکی" : "SMS Code"}
                  </button>
                </div>

                {mode === "password" ? (
                  <form onSubmit={handlePasswordLogin} className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#4A4036]">{isFa ? "شماره موبایل" : "Mobile number"}</span>
                      <input
                        type="tel"
                        dir="ltr"
                        required
                        autoComplete="tel"
                        placeholder="0912..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputCls}
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#4A4036]">{isFa ? "رمز عبور" : "Password"}</span>
                      <input
                        type="password"
                        dir="ltr"
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={inputCls}
                      />
                    </label>
                    {error ? <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700" role="alert">{error}</p> : null}
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#8C5A3C] px-4 py-3 text-sm font-medium text-white shadow-xs transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/40"
                    >
                      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      {loading ? (isFa ? "در حال ورود..." : "Signing in...") : (isFa ? "ورود به داشبورد" : "Sign in to Dashboard")}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={otpSent ? handleVerifyOtp : handleRequestOtp} className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#4A4036]">{isFa ? "شماره موبایل" : "Mobile number"}</span>
                      <input
                        type="tel"
                        dir="ltr"
                        required
                        disabled={otpSent}
                        autoComplete="tel"
                        placeholder="0912..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`${inputCls} disabled:opacity-60`}
                      />
                    </label>
                    {otpSent ? (
                      <label className="block space-y-1.5">
                        <span className="text-xs font-medium text-[#4A4036]">{isFa ? "کد تایید پیامکی" : "Verification code"}</span>
                        <input
                          type="text"
                          dir="ltr"
                          required
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          className={inputCls}
                        />
                      </label>
                    ) : null}
                    {error ? <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700" role="alert">{error}</p> : null}
                    <div className="flex flex-col gap-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#8C5A3C] px-4 py-3 text-sm font-medium text-white shadow-xs transition-[transform,background-color] duration-150 ease-out hover:bg-[#76492F] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A3C]/40"
                      >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                        {otpSent
                          ? (isFa ? "تایید و ورود" : "Verify & sign in")
                          : (isFa ? "ارسال کد تایید" : "Send code")}
                      </button>
                      {otpSent ? (
                        <button
                          type="button"
                          onClick={() => { setOtpSent(false); setOtp(""); setError(""); }}
                          className="min-h-[36px] cursor-pointer text-xs text-[#6D6257] transition-colors duration-150 ease-out hover:text-[#1D1815]"
                        >
                          {isFa ? "تغییر شماره موبایل" : "Change mobile number"}
                        </button>
                      ) : null}
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>

        <div className="mx-auto w-full max-w-md text-center text-xs text-[#8E8275]">
          {isFa ? "دانژه هوم — استودیو معماری و طراحی داخلی" : "Danjeh Home — Architecture & Interior Design"}
        </div>
      </main>
    </div>
  );
}
