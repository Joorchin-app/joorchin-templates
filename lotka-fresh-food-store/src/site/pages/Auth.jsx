import AuthForm from "@/site/components/AuthForm";
import PageHero from "@/site/components/PageHero";
function AuthPage() {
  return <div className="mx-auto max-w-[1400px] px-4 py-12">
      <PageHero
    tone="sea"
    eyebrow="حساب کاربری"
    title={<>
            ورود و <span className="outline-kraft">ثبت‌نام</span>
          </>}
    lead="بدون رمز عبور، فقط با کد یک‌بارمصرف — سریع، امن و بدون فراموشی."
  />

      <div className="h-6" />
      <AuthForm />
    </div>;
}
export {
  AuthPage as default
};
