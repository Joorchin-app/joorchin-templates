import { initializeOnLogin } from "@/lib/staff";
import { getClient, asset } from "@/lib/joorchin";
import { useState } from "react";

import { Field, Notice, TextInput } from "@/components/admin/ui";

export function LoginForm() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [useCode, setUseCode] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const requestCode = async () => {
    setError("");
    setBusy(true);
    try {
      await getClient().auth.requestStaffOtp(phone);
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
      const { auth } = getClient();
      if (useCode) await auth.loginStaffViaPhoneOtp(phone, code);
      else await auth.loginStaffWithPassword(phone, password);
      try {
        await initializeOnLogin();
        window.location.replace(asset("admin"));
      } catch {
        window.location.replace(asset("admin?setup=incomplete"));
      }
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
      <button
        type="submit"
        disabled={busy || (useCode && !code) || (!useCode && !password)}
        className="w-full rounded-full bg-deep py-3.5 text-sm font-bold text-ice transition hover:bg-ink disabled:opacity-60"
      >
        {busy ? "در حال ورود…" : "ورود به داشبورد"}
      </button>

    </form>
  );
}
