"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2, Lock, Phone, ShieldCheck } from "lucide-react";
import Logo from "@/components/site/Logo";

type Info = { defaultPhone: string; hasCustomPassword: boolean };

export default function LoginForm() {
  const router = useRouter();
  const [info, setInfo] = useState<Info | null>(null);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((j) => {
        if (j?.data?.user) router.replace("/admin");
      })
      .catch(() => undefined);
    fetch("/api/auth/login")
      .then((r) => r.json())
      .then((j) => {
        const d = j?.data as Info | undefined;
        if (d) {
          setInfo(d);
          setPhone((p) => p || d.defaultPhone);
        }
      })
      .catch(() => undefined);
  }, [router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "ورود ناموفق بود");
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود ناموفق بود");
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
            className="field pr-9"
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
            className="field pr-9 pl-10"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "پنهان کردن رمز" : "نمایش رمز"}
            className="absolute inset-y-0 left-2 my-auto grid h-8 w-8 place-items-center text-ink-faint hover:text-pine"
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

      {info && !info.hasCustomPassword && (
        <p className="border border-dashed border-kraft-line bg-kraft/60 px-3 py-2.5 text-[0.78rem] leading-6 text-ink-soft">
          این محیط به Joorchin متصل نیست؛ ورود با حساب محلی انجام می‌شود. شمارهٔ
          پیش‌فرض <span className="num font-bold" dir="ltr">{info.defaultPhone}</span>{" "}
          و رمز پیش‌فرض از متغیر <code className="num">ADMIN_INITIAL_PASSWORD</code>{" "}
          خوانده می‌شود.
        </p>
      )}

      <div className="flex items-center gap-2 text-[0.78rem] text-ink-faint">
        <Logo className="h-6 w-6" />
        <span>
          فقط اعضای تیم {`{`}{`لوتکا`}{`}`} به این بخش دسترسی دارند.
        </span>
      </div>
    </form>
  );
}
