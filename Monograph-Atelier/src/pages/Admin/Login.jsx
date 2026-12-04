import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPreviewToken, isOwnerStudioPreview } from "@/api/auth";
import {
  clearAuthToken,
  hasAuthToken,
  loginAdminWithPassword,
  me,
  requestAdminOtp,
  verifyAdminOtp,
} from "@/api/plugins/auth";
import AdminLayout from "@/components/admin/AdminLayout";
import SeoHead from "@/seo/SeoHead";

export default function AdminLogin() {
  const navigate = useNavigate();
  const appId = import.meta.env.VITE_APP_ID || "";
  const configured = Boolean(appId);

  const [mode, setMode] = useState("password"); // password | otp
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(() =>
    Boolean(configured && !(isOwnerStudioPreview() && getPreviewToken()) && hasAuthToken()),
  );
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.body.setAttribute("data-theme", "obsidian");
    return () => {
      document.body.removeAttribute("data-theme");
    };
  }, []);

  useEffect(() => {
    if (!configured) return;

    if (isOwnerStudioPreview() && getPreviewToken()) {
      navigate("/admin", { replace: true });
      return;
    }

    if (!hasAuthToken()) return;

    let active = true;
    me()
      .then(() => {
        if (active) navigate("/admin", { replace: true });
      })
      .catch(() => {
        clearAuthToken();
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, [configured, navigate]);

  async function handlePasswordLogin(event) {
    event.preventDefault();
    if (!configured || loading) return;
    setError("");
    setNotice("");
    setLoading(true);
    try {
      await loginAdminWithPassword(phone.trim(), password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود ناموفق بود. شماره تماس یا رمز عبور را بررسی کنید.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRequestOtp(event) {
    event.preventDefault();
    if (!configured || loading) return;
    setError("");
    setNotice("");
    setLoading(true);
    try {
      await requestAdminOtp(phone.trim());
      setOtpSent(true);
      setNotice("کد تایید به شماره مدیر ارسال شد.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارسال کد تایید ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();
    if (!configured || loading) return;
    setError("");
    setNotice("");
    setLoading(true);
    try {
      await verifyAdminOtp(phone.trim(), otp.trim());
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "کد تایید نادرست یا منقضی است.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout
      title="ورود مدیر آتلیه"
      subtitle="STUDIO ADMIN AUTHENTICATION"
      configured={configured}
      appId={appId}
    >
      <SeoHead title="ورود به پنل مدیریت | MONOGRAPH ATELIER" noindex />

      <div className="admin-login-wrap">
        <div className="admin-login-card">
          <span className="section-kicker">JOORCHIN STUDIO ADMIN</span>
          <h1 className="admin-panel-title" style={{ marginTop: "0.65rem" }}>
            ورود به پنل مدیریت
          </h1>
          <p className="admin-panel-desc">
            برای مدیریت آثار، نسخه‌های چاپی، خدمات، سری‌ها و درخواست‌های مشتریان وارد شوید.
          </p>

          {!configured ? (
            <div className="admin-alert is-warn" style={{ marginTop: "1.2rem" }}>
              متغیر <code>VITE_APP_ID</code> تنظیم نشده است. احراز هویت واقعی و همگام‌سازی با داده‌های جورچین
              فقط در محیط متصل به اپلیکیشن (<code>6b129a6f225aafd52f75867a</code>) فعال می‌شود.
            </div>
          ) : null}

          {checkingSession ? (
            <div className="admin-empty" style={{ padding: "2rem 0" }}>
              در حال بررسی نشست فعال...
            </div>
          ) : (
            <>
              <div className="admin-login-tabs" role="tablist" aria-label="روش ورود مدیر">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "password"}
                  className={`admin-tab-btn ${mode === "password" ? "is-active" : ""}`}
                  onClick={() => {
                    setMode("password");
                    setError("");
                    setNotice("");
                  }}
                >
                  ورود با رمز عبور
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "otp"}
                  className={`admin-tab-btn ${mode === "otp" ? "is-active" : ""}`}
                  onClick={() => {
                    setMode("otp");
                    setError("");
                    setNotice("");
                  }}
                >
                  ورود با کد یک‌بارمصرف
                </button>
              </div>

              {error ? (
                <div className="admin-alert is-error" role="alert">
                  {error}
                </div>
              ) : null}
              {notice ? (
                <div className="admin-alert is-success" role="status">
                  {notice}
                </div>
              ) : null}

              {mode === "password" ? (
                <form className="cms-form" onSubmit={handlePasswordLogin}>
                  <div className="form-field">
                    <label htmlFor="admin-phone">شماره موبایل مدیر</label>
                    <input
                      id="admin-phone"
                      type="tel"
                      dir="ltr"
                      required
                      placeholder="09123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="admin-password">رمز عبور</label>
                    <input
                      id="admin-password"
                      type="password"
                      dir="ltr"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-solid"
                    style={{ width: "100%", marginTop: "0.4rem" }}
                    disabled={!configured || loading}
                  >
                    {loading ? "در حال ورود..." : "ورود به پنل مدیریت"}
                  </button>
                </form>
              ) : (
                <form className="cms-form" onSubmit={otpSent ? handleVerifyOtp : handleRequestOtp}>
                  <div className="form-field">
                    <label htmlFor="admin-otp-phone">شماره موبایل مدیر</label>
                    <input
                      id="admin-otp-phone"
                      type="tel"
                      dir="ltr"
                      required
                      disabled={otpSent}
                      placeholder="09123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  {otpSent ? (
                    <div className="form-field">
                      <label htmlFor="admin-otp-code">کد تایید</label>
                      <input
                        id="admin-otp-code"
                        type="text"
                        dir="ltr"
                        required
                        placeholder="12345"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />
                    </div>
                  ) : null}

                  <div className="cms-form-actions" style={{ marginTop: "0.4rem" }}>
                    <button
                      type="submit"
                      className="btn-solid"
                      style={{ flex: 1 }}
                      disabled={!configured || loading}
                    >
                      {loading ? "لطفاً صبر کنید..." : otpSent ? "تایید کد و ورود" : "ارسال کد تایید"}
                    </button>
                    {otpSent ? (
                      <button
                        type="button"
                        className="btn-ghost"
                        disabled={loading}
                        onClick={() => {
                          setOtpSent(false);
                          setOtp("");
                          setError("");
                          setNotice("");
                        }}
                      >
                        تغییر شماره
                      </button>
                    ) : null}
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
