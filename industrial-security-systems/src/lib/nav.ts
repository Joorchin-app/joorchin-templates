import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** Route table for the shared header / footer navigation. */
export const ROUTES = {
  home: "/",
  products: "/products",
  packages: "/packages",
  solutions: "/solutions",
  technology: "/technology",
  process: "/process",
  blog: "/blog",
  consultation: "/consultation",
  search: "/search",
  login: "/login",
  profile: "/profile",
} as const;

export const NAV_ITEMS: { label: string; hint: string; to: string }[] = [
  { label: "صفحه اصلی", hint: "خانه", to: ROUTES.home },
  { label: "محصولات", hint: "کاتالوگ تجهیزات", to: ROUTES.products },
  { label: "پکیج‌های امنیتی", hint: "ست‌های آماده", to: ROUTES.packages },
  { label: "راهکارهای نظارتی", hint: "بر اساس محیط", to: ROUTES.solutions },
  { label: "فناوری‌ها", hint: "ColorVu، AI و IP", to: ROUTES.technology },
  { label: "مراحل اجرا", hint: "از بازدید تا تحویل", to: ROUTES.process },
  { label: "مجله ایمن", hint: "راهنمای خرید", to: ROUTES.blog },
];

/** Sections that live on the landing page (used by in-page CTAs). */
export const HOME_SECTIONS = {
  categories: "categories",
  solutions: "solutions",
  packages: "packages",
  technology: "technology",
  process: "process",
  bestsellers: "bestsellers",
  consultation: "consultation",
  blog: "blog",
  finder: "finder",
  top: "top",
} as const;

export function scrollToId(id: string, offset = 96) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

/**
 * Jumps to a landing-page section from any route:
 * navigates home first when needed, then smooth-scrolls once mounted.
 */
export function useJump() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (section: string) => {
      if (pathname !== "/") {
        navigate("/");
        window.setTimeout(() => scrollToId(section), 120);
      } else {
        scrollToId(section);
      }
    },
    [navigate, pathname],
  );
}
