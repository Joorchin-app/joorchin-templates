import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(REDUCE_QUERY).matches
  );
}

export function scrollToId(id, behavior) {
  const element = document.getElementById(id);
  if (!element) return;
  const mode = behavior ?? (prefersReducedMotion() ? "auto" : "smooth");
  element.scrollIntoView({ behavior: mode, block: "start" });
}

export function isHomePath(pathname) {
  return pathname === "/" || pathname === "";
}

/**
 * Navigate to a home section from anywhere. Already on the home page: scroll.
 * Elsewhere: route home with a request the home page honours once mounted.
 * Works the same under the platform's BrowserRouter and a hash-based preview router.
 */
export function useGoToSection() {
  const navigate = useNavigate();
  const location = useLocation();
  return useCallback(
    (id) => {
      if (isHomePath(location.pathname)) scrollToId(id);
      else navigate("/", { state: { scrollTo: id } });
    },
    [location.pathname, navigate]
  );
}

/** Scroll-spy: the last section whose top has passed the upper part of the viewport. */
export function useScrollSpy(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = null;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}

export function lisbonTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", hour: "2-digit", minute: "2-digit" }).format(
      new Date()
    );
  } catch {
    return "";
  }
}

export function useLisbonTime() {
  const [time, setTime] = useState(lisbonTime);
  useEffect(() => {
    const id = window.setInterval(() => setTime(lisbonTime()), 20000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export const SECTION_IDS = ["work", "about", "services", "contact"];
