"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Check, Loader2, LogOut, Package, ShieldCheck } from "lucide-react";
import { fa, faNum } from "@/lib/format";
import Link from "next/link";

type User = { id?: string; phone: string; fullName?: string | null };
type Order = {
  orderNumber: string;
  total: number;
  status: string;
  createdAt: string;
};

export default function AuthForm() {
  const [step, setStep] = useState<"phone" | "otp" | "in">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [fullName, setFullName] = useState("");
  const [devCode, setDevCode] = useState<string | null>(null);
  const [mode, setMode] = useState<"local" | "live">("local");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetch("/api/joorchin/status")
      .then((r) => r.json())
      .then((d) => setMode(d?.mode === "live" ? "live" : "local"))
      .catch(() => undefined);
    refresh();
  }, []);

  async function refresh() {
    try {
      const res = await fetch("/api/auth/me");
      if (!res.ok) return;
      const data = await res.json();
      setUser(data.user ?? null);
      setOrders(data.orders ?? []);
      if (data.user) setStep("in");
    } catch {
      /* نامشخص */
    }
  }

  async function requestOtp(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "ارسال کد ناموفق بود");
      setDevCode(data.devCode ?? null);
      setMode(data.mode === "live" ? "live" : "local");
      setStep("otp");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp, fullName }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "کد درست نیست");
      setUser(data.user);
      setStep("in");
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOrders([]);
    setStep("phone");
    setOtp("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="card-counter p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-3xl text-pine">
            {step === "phone" && "ورود / ثبت‌نام"}
            {step === "otp" && "کد تأیید"}
            {step === "in" && "حساب شما"}
          </h2>
          <span className="stamp stamp-dashed text-sage">
            {mode === "live" ? "جورچین: متصل" : "جورچین: آماده"}
          </span>
        </div>

        {step === "phone" && (
          <form onSubmit={requestOtp} className="mt-6">
            <p className="text-sm leading-8 text-ink/70">
              شمارهٔ موبایل را وارد کنید تا کد یک‌بارمصرف بفرستیم. با ورود،
              سفارش‌های شما ذخیره می‌شود و امتیاز باشگاه مشتریان فعال می‌شود.
            </p>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[0.78rem] font-bold text-ink/70">
                شمارهٔ موبایل
              </span>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
                inputMode="numeric"
                placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                className="w-full border border-pine/40 bg-[#fbf7ee] px-4 py-3 text-lg outline-none focus:border-pine"
              />
            </label>
            {error && <p className="mt-3 text-[0.82rem] text-persimmon-600">{error}</p>}
            <button type="submit" disabled={busy} className="btn btn-fire mt-5 w-full">
              {busy ? <Loader2 size={16} className="animate-spin" /> : null}
              ارسال کد تأیید
              <ArrowLeft size={16} />
            </button>
          </form>
        )}

        {step === "otp" && (
          <form onSubmit={verify} className="mt-6">
            {devCode && mode === "local" && (
              <p className="mb-4 border-2 border-dashed border-persimmon/60 bg-persimmon/10 px-4 py-3 text-[0.84rem] text-persimmon-600">
                پیامک در حالت نمایش ارسال نمی‌شود؛ کد یک‌بارمصرف شما:{" "}
                <b className="font-display text-2xl tracking-widest">{fa(devCode)}</b>
              </p>
            )}
            <p className="text-sm leading-8 text-ink/70">
              کد ارسال‌شده به {fa(phone)} را وارد کنید.
            </p>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[0.78rem] font-bold text-ink/70">کد تأیید</span>
              <input
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^\d]/g, ""))}
                inputMode="numeric"
                maxLength={6}
                placeholder="۱۲۳۴۵۶"
                className="w-full border border-pine/40 bg-[#fbf7ee] px-4 py-3 text-center text-2xl tracking-[0.5em] outline-none focus:border-pine"
              />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-[0.78rem] font-bold text-ink/70">
                نام و نام خانوادگی (برای ثبت‌نام)
              </span>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثلاً بهزاد امیری"
                className="w-full border border-pine/40 bg-[#fbf7ee] px-4 py-3 text-sm outline-none focus:border-pine"
              />
            </label>
            {error && <p className="mt-3 text-[0.82rem] text-persimmon-600">{error}</p>}
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="submit" disabled={busy} className="btn btn-fire">
                {busy ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                تأیید و ورود
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setStep("phone")}>
                ویرایش شماره
              </button>
            </div>
          </form>
        )}

        {step === "in" && user && (
          <div className="mt-6">
            <div className="flex items-center gap-3 border-b border-dashed border-pine/30 pb-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-pine font-display text-2xl text-kraft">
                {(user.fullName || "م").slice(0, 1)}
              </span>
              <span>
                <span className="block font-bold text-pine">
                  {user.fullName || "کاربر لوتکا"}
                </span>
                <span className="block text-[0.8rem] text-ink/60 tabular-nums">
                  {fa(user.phone)}
                </span>
              </span>
              <button onClick={logout} className="btn btn-ghost mr-auto !py-1.5 !text-[0.8rem]">
                <LogOut size={14} />
                خروج
              </button>
            </div>

            <h3 className="mt-5 flex items-center gap-2 text-xl text-pine">
              <Package size={17} /> آخرین سفارش‌ها
            </h3>
            {orders.length === 0 ? (
              <p className="mt-3 text-sm text-ink/60">
                هنوز سفارشی ثبت نکرده‌اید.{" "}
                <Link href="/products" className="font-bold text-persimmon-600">
                  از پیشخوان شروع کنید
                </Link>
                .
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {orders.slice(0, 5).map((o) => (
                  <li
                    key={o.orderNumber}
                    className="flex items-center justify-between gap-3 border border-pine/25 bg-[#fbf7ee] px-3 py-2.5 text-[0.82rem]"
                  >
                    <span className="font-bold text-pine tabular-nums">{o.orderNumber}</span>
                    <span className="text-ink/60">{faNum(o.total)} تومان</span>
                    <span
                      className={`stamp !text-[0.66rem] ${
                        o.status === "paid" || o.status === "delivered"
                          ? "text-pine"
                          : "text-persimmon-600"
                      }`}
                    >
                      {o.status === "paid"
                        ? "پرداخت‌شده"
                        : o.status === "delivered"
                          ? "تحویل‌شده"
                          : o.status === "awaiting_payment"
                            ? "در انتظار پرداخت"
                            : "در حال آماده‌سازی"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <aside className="paper-grain border-2 border-pine bg-pine p-6 text-kraft sm:p-8">
        <ShieldCheck size={28} className="text-persimmon" />
        <h2 className="mt-3 text-3xl text-white">چرا حساب لوتکا؟</h2>
        <ul className="mt-5 space-y-4 text-[0.88rem] leading-7 text-kraft/80">
          <li>
            <b className="text-white">پیگیری سفارش:</b> وضعیت آماده‌سازی، تحویل به
            پیک و رسید پرداخت همه در یک جا.
          </li>
          <li>
            <b className="text-white">باشگاه مشتریان:</b> از سومین سفارش، ۵ درصد
            تخفیف پایدار و امتیاز برای سفارش بعدی.
          </li>
          <li>
            <b className="text-white">سرعت:</b> نشانی و شماره ذخیره می‌شود؛ سفارش
            بعدی در ۳۰ ثانیه ثبت می‌شود.
          </li>
          <li>
            <b className="text-white">امنیت:</b> ورود با کد یک‌بارمصرف و نشست
            امنِ سمت سرور؛ اطلاعات شما هرگز در مرورگر نگه داشته نمی‌شود.
          </li>
        </ul>
        <div className="mt-6 border-t border-kraft/25 pt-5 text-[0.8rem] text-kraft/65">
          سرویس هویت و پرداخت لوتکا روی زیرساخت{" "}
          <b className="text-kraft">جورچین (Joorchin)</b> پیکربندی شده است؛ در
          حالت نمایش، کد یک‌بارمصرف و درگاه به‌صورت محلی عمل می‌کنند.
        </div>
      </aside>
    </div>
  );
}
