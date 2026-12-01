/* eslint-disable react-refresh/only-export-components -- provider, link and
   helpers form one navigation module; splitting them fragments the wipe logic. */
/**
 * Client navigation with the editorial page-wipe transition.
 * Layout owns the overlay; AppLink triggers cover → navigate → leave.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";

const NavContext = createContext(null);

/** BASE_URL-aware href so middle-click/open-in-new works under /app/<id>/. */
export function withBase(to) {
  const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
  if (/^[a-z]+:/i.test(to)) return to; // external / mailto / tel
  return `${base}${to.startsWith("/") ? to : `/${to}`}`;
}

export function NavProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [wipe, setWipe] = useState("idle"); // idle | cover | leave
  const [label, setLabel] = useState("");
  const timers = useRef([]);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const go = useCallback(
    (to, targetLabel = "") => {
      const current = `${location.pathname}${location.search}${location.hash}`;
      if (to === current) return;
      clearTimers();
      if (reduced.current) {
        navigate(to);
        return;
      }
      setLabel(targetLabel);
      setWipe("cover");
      timers.current.push(
        setTimeout(() => {
          navigate(to);
          setWipe("leave");
          timers.current.push(
            setTimeout(() => setWipe("idle"), 880),
          );
        }, 660),
      );
    },
    [navigate, location.pathname, location.search, location.hash, clearTimers],
  );

  const value = { wipe, label, go };
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used within <NavProvider>");
  return ctx;
}

/**
 * Internal link that plays the wipe, then navigates. `label` is shown on the
 * transition panel (localized page name). Modifier clicks fall through to the
 * browser so open-in-new still works.
 */
export function AppLink({
  to,
  label = "",
  onClick,
  children,
  ...rest
}) {
  const { go } = useNav();
  return (
    <a
      href={withBase(to)}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        go(to, label);
      }}
    >
      {children}
    </a>
  );
}
