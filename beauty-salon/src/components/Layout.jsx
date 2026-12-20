import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Heart, Menu, X } from 'lucide-react';
import { useContactInfo } from '@/api/plugins/contact-info';
import { Brand, Emblem } from './Emblem';
import ContactChannels, { ContactFallback } from './ContactChannels';
import { nav, site } from '@/content/salon';
import '@/styles/salon.css';

function FooterContact() {
  const { channels, loading, error } = useContactInfo();
  const ready = !loading && !error && channels?.length;

  return (
    <div className="footer-col">
      <h2>در تماس باشیم</h2>
      {loading ? (
        <div className="contact-skeleton" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      ) : ready ? (
        <ContactChannels placement="footer" />
      ) : (
        <ContactFallback />
      )}
      <Link className="footer-link" to="/booking">
        از طریق فرم رزرو بنویسید
        <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    document.documentElement.lang = 'fa';
    document.documentElement.dir = 'rtl';
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="mah-site" dir="rtl">
      <a href="#main" className="skip-link">
        {site.skip}
      </a>
      <div className="announcement">
        <span aria-hidden="true">✧</span>
        <span>{site.announcement}</span>
        <Link to="/services" onClick={closeMenu}>
          {site.discover}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <header className="site-header wrap">
        <Brand />
        <nav className="desktop-nav" aria-label="منوی اصلی">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="button button-small header-book" to="/booking" onClick={closeMenu}>
            رزرو وقت
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="منوی موبایل">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={closeMenu}>
              {item.label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </NavLink>
          ))}
          <Link className="button" to="/booking" onClick={closeMenu}>
            رزرو وقت
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </nav>
      )}

      <main id="main" className="page-stage" key={pathname}>
        <Outlet />
      </main>

      <footer className="site-footer wrap">
        <div className="footer-top">
          <Brand />
          <p>
            {site.tagline}
            <small>{site.footerNote}</small>
          </p>
          <button
            type="button"
            className="text-link"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            بازگشت به بالا
            <span aria-hidden="true">↑</span>
          </button>
        </div>
        <div className="footer-grid">
          <div className="footer-col footer-about">
            <Emblem />
            <p>استودیویی آرام در تهران برای آیین‌های زیبایی مخصوص شما؛ بدون عجله، با دقت و عشق.</p>
          </div>
          <nav className="footer-col" aria-label="منوی پاورقی">
            <h2>مسیرها</h2>
            <ul className="footer-links">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/booking">رزرو وقت</Link>
              </li>
            </ul>
          </nav>
          <FooterContact />
        </div>
        <div className="footer-bottom">
          <p>{site.copyright}</p>
          <span>
            {site.madeWith} <Heart size={11} aria-hidden="true" />
          </span>
        </div>
      </footer>
    </div>
  );
}
