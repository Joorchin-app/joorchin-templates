import { LoginForm } from "@/components/admin/LoginForm";
import { Logo } from "@/components/Logo";

export function AdminLoginCard() {
  return (
    <div className="grain flex min-h-screen items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-2xl border border-line bg-paper p-7 shadow-[0_24px_60px_-40px_rgba(20,32,28,0.6)]">
          <p className="eyebrow">پنل مدیریت</p>
          <h1 className="mt-2 text-2xl font-bold">ورود مدیر فروشگاه</h1>
          <p className="mt-2 text-sm text-ink-soft">
            فقط برای صاحب فروشگاه و همکاران دعوت‌شده. نشانی شما با نقش و دسترسی‌هایتان روی
            سرور بررسی می‌شود.
          </p>
          <div className="mt-6">
            <LoginForm />
          </div>
        </div>

        <p className="mt-5 text-center text-[0.78rem] text-ink-soft">
          <a href={import.meta.env.BASE_URL} className="transition hover:text-deep">
            بازگشت به سایت
          </a>
        </p>
      </div>
    </div>
  );
}
