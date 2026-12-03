import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ */
/* Hash router — mirrors the pilot's minimal SPA router.                */
/* Routes: /  /menu  /reservations                                     */
/* ------------------------------------------------------------------ */

export type Route = { path: string; query: URLSearchParams };

const RouteCtx = createContext<Route>({ path: "/", query: new URLSearchParams() });

export function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, "");
  const [pathPart, queryPart] = raw.split("?");
  const path = pathPart && pathPart !== "" ? pathPart : "/";
  return { path, query: new URLSearchParams(queryPart ?? "") };
}

export function navigate(to: string) {
  if (window.location.hash === `#${to}`) return;
  window.location.hash = to;
}

/** Scroll to a section id, handling the fixed header offset. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top, behavior: "smooth" });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined"
      ? { path: "/", query: new URLSearchParams() }
      : parseHash(),
  );

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      const { path } = parseHash();
      // Scroll to top on path change (not on in-page anchor scrolls).
      if (path !== route.path) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return route;
}

/** Anchor link that navigates via hash, with optional in-page scroll target. */
export function Link({
  href,
  onClick,
  children,
  className,
  ...rest
}: {
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)
      return;
    e.preventDefault();
    if (href.startsWith("#") && href.length > 1) {
      // In-page anchor: just scroll.
      scrollToId(href.slice(1));
    } else {
      navigate(href);
    }
  };

  return (
    <a
      href={href.startsWith("#") ? href : `#${href}`}
      onClick={handleClick}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Provider so components can read the current route via context. */
export function RouterProvider({ children }: { children: ReactNode }) {
  const route = useRoute();
  const value = useMemo(() => route, [route]);
  return <RouteCtx.Provider value={value}>{children}</RouteCtx.Provider>;
}

export function useCurrentPath(): string {
  return useContext(RouteCtx).path;
}
