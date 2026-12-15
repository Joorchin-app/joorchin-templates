import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LoginForm from "@/components/admin/LoginForm";
import Logo from "@/components/site/Logo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "ورود مدیران" };

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* brand plane */}
      <div className="relative hidden overflow-hidden bg-pine lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-counter.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/70 to-pine/30" />
        <div className="relative flex h-full flex-col justify-between p-12 text-kraft">
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" />
            <span className="font-display text-3xl">لوتکا</span>
          </div>
          <div>
            <span className="eyebrow text-persimmon">پنل مدیریت</span>
            <p className="mt-4 max-w-md font-display text-[clamp(1.6rem,2.4vw,2.3rem)] leading-[1.4] text-white">
              هر تغییری که اینجا بدهید، همان لحظه روی پیشخوان عمومی می‌نشیند.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-kraft/75">
              <li>· محصولات، دسته‌ها و موجودی</li>
              <li>· بنرها، متن‌ها و تصاویر صفحهٔ خانه</li>
              <li>· تنظیمات و اطلاعات تماس فروشگاه</li>
            </ul>
          </div>
          <Link
            href="/"
            className="group inline-flex w-fit items-center gap-1.5 text-sm text-kraft/70 hover:text-persimmon"
          >
            <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            بازگشت به سایت عمومی
          </Link>
        </div>
      </div>

      {/* form plane */}
      <div className="paper-grain flex items-center justify-center bg-paper px-5 py-12">
        <div className="w-full max-w-[400px]">
          <div className="mb-7 flex items-center gap-3 lg:hidden">
            <Logo className="h-11 w-11" />
            <span className="font-display text-2xl text-pine">لوتکا</span>
          </div>
          <span className="eyebrow text-persimmon">ورود مدیران</span>
          <h1 className="mt-3 font-display text-[clamp(1.6rem,4vw,2.2rem)] leading-tight text-pine">
            ورود به پنل مدیریت
          </h1>
          <p className="mt-2 mb-7 text-sm leading-7 text-ink-soft">
            احراز هویت از طریق Joorchin انجام می‌شود؛ تا زمان اتصال، با حساب
            محلی فروشگاه.
          </p>
          <LoginForm />
          <Link
            href="/"
            className="mt-8 flex items-center justify-center gap-1.5 text-sm text-ink-faint hover:text-pine lg:hidden"
          >
            <ArrowLeft size={15} />
            بازگشت به سایت
          </Link>
        </div>
      </div>
    </div>
  );
}
