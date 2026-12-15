import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, LogOut, PackageCheck, ShieldCheck } from "lucide-react";
import { listOrders } from "@/api/plugins/ecommerce";
import { APP_ID, hasAuthToken, useCustomerProfile, logout, requestOtp, verifyOtp } from "@/api/plugins/auth";
import { useSiteLanguage } from "@/site/lib/i18n";
import { displayMoney } from "@/site/lib/commerce";

const OTP_DIGITS = 6;

function hasCustomerSession() {
  if (!APP_ID || typeof window === "undefined") return false;
  try {
    return hasAuthToken();
  } catch {
    return false;
  }
}

function customerPhone(user) {
  return String(user?.phoneNumber ?? user?.phone ?? user?.mobile ?? "");
}

function orderStatusLabel(status, t) {
  const key = String(status ?? "unknown").toLowerCase().replace(/[^a-z0-9_]/g, "") || "unknown";
  const translationKey = `order.statusLabels.${key}`;
  const label = t(translationKey);
  return label === translationKey ? key.replaceAll("_", " ") : label;
}

export default function AuthForm() {
  const { locale, t, dir } = useSiteLanguage();
  const [hasSession, setHasSession] = useState(hasCustomerSession);
  const profile = useCustomerProfile({ enabled: hasSession });
  const [verifiedUser, setVerifiedUser] = useState(null);
  const profileUser = profile.data?.user ?? profile.data?.data?.user ?? null;
  const user = hasSession ? profileUser ?? verifiedUser : null;
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [ordersResult, setOrdersResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;
  const phoneOfUser = customerPhone(user);
  const orderOwner = user ? String(user._id ?? user.id ?? user.sub ?? phoneOfUser) : "";
  const currentOrders = ordersResult?.owner === orderOwner ? ordersResult : null;
  const orders = currentOrders?.items ?? [];
  const ordersBusy = Boolean(orderOwner) && !currentOrders;
  const ordersError = Boolean(currentOrders?.error);
  const activeStep = user ? "in" : step;

  useEffect(() => {
    if (!orderOwner) return undefined;
    let active = true;
    listOrders({ limit: 10, sort: "-created_at" })
      .then((result) => {
        if (active) setOrdersResult({ owner: orderOwner, items: Array.isArray(result) ? result : result?.items ?? [], error: false });
      })
      .catch(() => {
        if (active) setOrdersResult({ owner: orderOwner, items: [], error: true });
      });
    return () => { active = false; };
  }, [orderOwner]);

  async function sendCode(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await requestOtp(phone.trim());
      setStep("otp");
      setNotice(t("auth.codeSent"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("auth.loginError"));
    } finally {
      setBusy(false);
    }
  }

  async function signIn(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const session = await verifyOtp(phone.trim(), otp.trim());
      let signedInUser = session?.user ?? session?.data?.user ?? null;
      if (!signedInUser) {
        const refreshed = await profile.refetch();
        signedInUser = refreshed.data?.user ?? refreshed.data?.data?.user ?? null;
      }
      if (!signedInUser) throw new Error(t("auth.loginError"));
      setVerifiedUser(signedInUser);
      setHasSession(true);
      setStep("in");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("auth.loginError"));
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    setError("");
    try {
      await logout();
      setHasSession(false);
      setVerifiedUser(null);
      setOrdersResult(null);
      setStep("phone");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("auth.loginError"));
    } finally {
      setBusy(false);
    }
  }

  if (hasSession && profile.isPending && !profile.data && !verifiedUser) {
    return <section className="site-shell page-content auth-state" dir={dir} aria-live="polite"><Loader2 className="animate-spin" size={24} /><p>{t("common.loading")}</p></section>;
  }

  return (
    <section className="site-shell page-content auth-layout" dir={dir}>
      <div className="auth-panel">
        <header className="auth-panel-heading">
          <span className="auth-emblem"><ShieldCheck size={22} /></span>
          <div><p className="section-kicker"><span className="kicker-line" />{t("auth.eyebrow")}</p><h2>{activeStep === "in" ? t("auth.signedInAs") : activeStep === "otp" ? t("auth.otp") : t("auth.title")}</h2></div>
        </header>

        {activeStep === "phone" ? <form className="auth-form" onSubmit={sendCode}>
          <p className="auth-lead">{t("auth.lead")}</p>
          <label className="form-field"><span>{t("auth.phone")}</span><input required type="tel" autoComplete="tel" inputMode="tel" maxLength={24} value={phone} onChange={(event) => setPhone(event.target.value)} dir="ltr" placeholder={t("auth.phonePlaceholder")} /></label>
          {error ? <p className="form-message form-message-error" role="alert">{error}</p> : null}
          <button className="button button-fire auth-submit" type="submit" disabled={busy || !phone.trim()}>{busy ? <Loader2 className="animate-spin" size={17} /> : null}{busy ? t("auth.requesting") : t("auth.requestCode")}<Arrow size={17} /></button>
        </form> : null}

        {activeStep === "otp" ? <form className="auth-form" onSubmit={signIn}>
          <p className="auth-lead">{notice || t("auth.codeSent")} <strong dir="ltr">{phone}</strong></p>
          <label className="form-field"><span>{t("auth.otp")}</span><input required autoComplete="one-time-code" inputMode="numeric" pattern="[0-9۰-۹٠-٩]{4,6}" minLength={4} maxLength={OTP_DIGITS} value={otp} onChange={(event) => setOtp(event.target.value.replace(/[^0-9۰-۹٠-٩]/g, ""))} dir="ltr" className="auth-otp-input" /></label>
          {error ? <p className="form-message form-message-error" role="alert">{error}</p> : null}
          <div className="auth-form-actions"><button className="button button-fire auth-submit" type="submit" disabled={busy || otp.trim().length < 4}>{busy ? <Loader2 className="animate-spin" size={17} /> : <Check size={17} />}{busy ? t("auth.verifying") : t("auth.verify")}<Arrow size={17} /></button><button className="button button-outline" type="button" disabled={busy} onClick={() => { setStep("phone"); setOtp(""); setError(""); setNotice(""); }}>{t("auth.editPhone")}</button></div>
        </form> : null}

        {activeStep === "in" && user ? <div className="auth-account">
          <div className="auth-identity"><span className="auth-avatar" aria-hidden="true">{(String(user.fullName ?? user.name ?? phoneOfUser).trim()[0] ?? "L").toLocaleUpperCase(locale)}</span><div><p>{t("auth.signedInAs")}</p><strong>{user.fullName ?? user.name ?? phoneOfUser}</strong>{phoneOfUser && phoneOfUser !== user.fullName && phoneOfUser !== user.name ? <span dir="ltr">{phoneOfUser}</span> : null}</div><button className="button button-outline auth-signout" type="button" onClick={signOut} disabled={busy}>{busy ? <Loader2 className="animate-spin" size={15} /> : <LogOut size={15} />}{t("auth.signOut")}</button></div>
          <div className="auth-orders-heading"><h3><PackageCheck size={19} />{t("auth.orders")}</h3><span>{orders.length}</span></div>
          {ordersBusy ? <p className="auth-empty" aria-live="polite">{t("common.loading")}</p> : ordersError ? <p className="form-message form-message-error" role="alert">{t("auth.ordersError")}</p> : orders.length === 0 ? <p className="auth-empty">{t("auth.noOrders")}</p> : <ul className="auth-order-list">{orders.map((order, index) => <li className="auth-order-item" key={order._id ?? order.orderNumber ?? index}><span className="auth-order-id" dir="ltr">{order.orderNumber ?? order._id}</span><span className="auth-order-total">{displayMoney(order.total ?? order.totalAmount ?? 0, order.currency, locale)}</span><span className={`auth-order-status auth-order-status-${String(order.status ?? "").toLowerCase()}`}>{orderStatusLabel(order.status, t)}</span></li>)}</ul>}
        </div> : null}

        {error && activeStep === "in" ? <p className="form-message form-message-error" role="alert">{error}</p> : null}
        <p className="auth-staff-note">{t("auth.staffNote")} <a href="/admin/login">{t("auth.staffLogin")}<Arrow size={14} /></a></p>
      </div>
      <aside className="auth-aside"><ShieldCheck size={31} /><h3>{locale === "fa" ? "حساب مشتری، امن و ساده" : "A secure, simple customer account"}</h3><p>{locale === "fa" ? "ورود با کد یک‌بارمصرف جورچین انجام می‌شود. وضعیت سفارش‌های شما فقط از سرویس فروشگاه خوانده می‌شود." : "Sign in with a one-time Joorchin code and view order history directly from the shop service."}</p></aside>
    </section>
  );
}
