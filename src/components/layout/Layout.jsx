import { useState } from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import { Home, ListChecks, PlusCircle, Settings, Landmark } from 'lucide-react';
import SeoHead from '@/seo/SeoHead';
import { hasAuthToken } from '@/api/plugins/auth';
import NotificationBell from '@/components/notifications/NotificationBell';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

const BRAND_LOGO_URL = siteConfig.logoUrl;

const TABS = [
  { to: '/', label: 'خانه', icon: Home, end: true },
  { to: '/cheques', label: 'چک‌ها', icon: ListChecks, end: true },
  { to: '/cheques/new', label: 'افزودن', icon: PlusCircle, end: true },
  { to: '/settings', label: 'تنظیمات', icon: Settings, end: true },
];

function tabClass({ isActive }) {
  return cn(
    'flex flex-col items-center justify-center gap-1 min-h-14 flex-1 text-xs font-medium rounded-xl focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-600',
    isActive ? 'text-brand-700' : 'text-muted',
  );
}

export default function Layout() {
  const [logoSrc, setLogoSrc] = useState(BRAND_LOGO_URL);
  const [logoOk, setLogoOk] = useState(true);
  const handleLogoError = () => {
    if (logoSrc !== siteConfig.fallbackUrl) setLogoSrc(siteConfig.fallbackUrl);
    else setLogoOk(false);
  };
  return (
    <div className="cheque-app flex flex-col" dir="rtl">
      <SeoHead
        title={`${siteConfig.name} | مدیریت و یادآوری چک`}
        description={siteConfig.description}
        ogImage={BRAND_LOGO_URL}
      />

      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
          <Link to="/" className="cheque-heading flex min-h-11 items-center gap-2 font-bold text-brand-700">
            {logoOk ? (
              <img
                src={logoSrc}
                alt=""
                width="32"
                height="32"
                className="size-8 rounded-xl object-contain"
                onError={handleLogoError}
              />
            ) : (
              <Landmark className="size-6" aria-hidden="true" />
            )}
            <span>{siteConfig.name}</span>
          </Link>
          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 md:flex">
            {TABS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'inline-flex min-h-11 items-center rounded-xl px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-brand-600',
                    isActive ? 'bg-brand-100 text-brand-800' : 'text-ink hover:bg-neutral-100',
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          {hasAuthToken() ? (
            <div className="cheque-bell">
              <NotificationBell />
            </div>
          ) : (
            <Link
              to="/auth/login"
              className="inline-flex min-h-11 items-center rounded-xl bg-brand-600 px-4 text-sm font-semibold text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              ورود
            </Link>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-28 md:pb-10">
        <Outlet />
      </main>

      <footer className="hidden border-t border-neutral-200 bg-white md:block">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-5 text-sm text-muted">
          {logoOk ? (
            <img
              src={logoSrc}
              alt=""
              width="24"
              height="24"
              loading="lazy"
              className="size-6 rounded-xl object-contain"
              onError={handleLogoError}
            />
          ) : null}
          <span>{siteConfig.name} — مدیریت چک‌های دریافتنی و پرداختنی با یادآوری پیامکی و تلگرام</span>
        </div>
      </footer>

      <nav
        aria-label="ناوبری موبایل"
        className="cheque-bottom-bar fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white md:hidden"
      >
        <div className="mx-auto flex max-w-md items-stretch px-2">
          {TABS.map((tab) => (
            <NavLink key={tab.to} to={tab.to} end={tab.end} className={tabClass}>
              <tab.icon className="size-5" aria-hidden="true" />
              <span>{tab.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
