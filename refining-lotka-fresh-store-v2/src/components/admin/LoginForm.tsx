import { initializeOnLogin } from "@/lib/staff";
import { getClient, asset } from "@/lib/joorchin";
import { useState } from "react";
import { Eye, EyeOff, Loader2, Lock, Phone, ShieldCheck } from "lucide-react";
import Logo from "@/components/site/Logo";

export default function LoginForm() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      await getClient().auth.loginStaffWithPassword(phone, password);
      try {
        await initializeOnLogin();
        window.location.replace(asset("admin"));
      } catch {
        window.location.replace(asset("admin?setup=incomplete"));
      }
    } catch (err) {
      // One generic message for credential failures: distinct SDK errors
      // would let anyone probe which phone numbers have staff accounts.
      console.error("Staff login failed", err);
      const status = (err as { status?: number })?.status;
      setError(
        status === 401 || status === 403
          ? "شمارهٔ موبایل یا رمز عبور درست نیست"
          : "ورود ناموفق بود؛ دوباره تلاش کنید",
      );
      setState("idle");
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4" noValidate>
      <label className="grid gap-1.5">
        <span className="eyebrow text-ink-faint">شمارهٔ موبایل مدیر</span>
        <div className="relative">
          <Phone
            size={16}
            className="pointer-events-none absolute inset-y-0 right-3 my-auto text-ink-faint"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            dir="ltr"
            inputMode="tel"
            autoComplete="username"
            required
            className="field pr-9 text-left"
            placeholder="09…"
          />
        </div>
      </label>

      <label className="grid gap-1.5">
        <span className="eyebrow text-ink-faint">رمز عبور</span>
        <div className="relative">
          <Lock
            size={16}
            className="pointer-events-none absolute inset-y-0 right-3 my-auto text-ink-faint"
          />
          <input
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            className="field pl-12 pr-9"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "پنهان کردن رمز" : "نمایش رمز"}
            className="absolute inset-y-0 left-1 my-auto grid h-11 w-11 place-items-center text-ink-faint hover:text-pine"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </label>

      {error && (
        <p
          role="alert"
          className="border-r-4 border-danger bg-danger/10 px-3 py-2 text-sm text-danger"
        >
          {error}
        </p>
      )}

      <button type="submit" disabled={state === "sending"} className="btn-solid w-full">
        {state === "sending" ? (
          <>
            <Loader2 size={17} className="animate-spin" /> در حال ورود…
          </>
        ) : (
          <>
            <ShieldCheck size={17} /> ورود به پنل مدیریت
          </>
        )}
      </button>

      <div className="flex items-center gap-2 text-[0.78rem] text-ink-faint">
        <Logo className="h-6 w-6" />
        <span>فقط اعضای تیم لوتکا به این بخش دسترسی دارند.</span>
      </div>
    </form>
  );
}
