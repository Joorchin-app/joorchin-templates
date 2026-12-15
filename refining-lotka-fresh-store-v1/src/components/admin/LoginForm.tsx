"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
import { Field, Notice, TextInput, inputClass } from "@/components/admin/ui";

type Mode = "local" | "joorchin";

export function LoginForm({ hint }: { hint: { phone: string; password: string } }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("local");
  const [phone, setPhone] = useState(hint.phone);
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [useCode, setUseCode] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    api<{ mode: Mode }>("/api/auth/session")
      .then((res) => alive && setMode(res.mode))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const requestCode = async () => {
    setError("");
    setBusy(true);
    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ phone, action: "request-code" }),
      });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارسال کد ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(useCode ? { phone, code } : { phone, password }),
      });
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود ناموفق بود.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Notice tone="error">{error}</Notice>

      <Field label="شمارهٔ موبایل" required>
        <TextInput
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          autoComplete="username"
          required
          className="num"
          placeholder="۰۹۱۲…"
        />
      </Field>

      {mode === "joorchin" ? (
        <div>
          <div className="mb-2 flex gap-4 text-[0.8rem]">
            <button
              type="button"
              onClick={() => setUseCode(false)}
              className={useCode ? "text-ink-soft" : "font-bold text-deep underline underline-offset-4"}
            >
              گذرواژه
            </button>
            <button
              type="button"
              onClick={() => setUseCode(true)}
              className={useCode ? "font-bold text-deep underline underline-offset-4" : "text-ink-soft"}
            >
              کد یک‌بارمصرف
            </button>
          </div>

          {useCode ? (
            <div className="space-y-3">
              <Field label="کد تأیید" required={sent}>
                <TextInput
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  inputMode="numeric"
                  className="num"
                  placeholder="۶ رقم"
                  disabled={!sent}
                  required={sent}
                />
              </Field>
              <button
                type="button"
                onClick={requestCode}
                disabled={busy || !phone}
                className="w-full rounded-lg border border-deep py-2.5 text-sm font-bold text-deep transition hover:bg-deep hover:text-ice disabled:opacity-60"
              >
                {sent ? "ارسال دوبارهٔ کد" : busy ? "در حال ارسال…" : "ارسال کد تأیید"}
              </button>
            </div>
          ) : (
            <Field label="گذرواژه" required>
              <TextInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </Field>
          )}
        </div>
      ) : (
        <Field label="گذرواژه" required hint="حساب مدیر محلیِ این فروشگاه">
          <TextInput
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </Field>
      )}

      <button
        type="submit"
        disabled={busy || (useCode && !code) || (!useCode && !password)}
        className="w-full rounded-full bg-deep py-3.5 text-sm font-bold text-ice transition hover:bg-ink disabled:opacity-60"
      >
        {busy ? "در حال ورود…" : "ورود به داشبورد"}
      </button>

      {mode === "local" ? (
        <div className="rounded-lg border border-dashed border-line bg-ice/60 p-3 text-[0.75rem] leading-relaxed text-ink-soft">
          <strong className="font-heading text-ink">حالت محلی</strong> — شناسهٔ جورچین
          (NEXT_PUBLIC_JOORCHIN_APP_ID) تنظیم نشده، بنابراین ورود با حساب مدیرِ همین
          پایگاه‌داده انجام می‌شود.
          <span className="num mt-1 block" dir="ltr">
            {hint.phone} / {hint.password}
          </span>
        </div>
      ) : null}
    </form>
  );
}
