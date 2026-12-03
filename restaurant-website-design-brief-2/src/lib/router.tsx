import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ */
/* Hash router — supports [locale]-prefixed routes.                   */
/* Routes: /en  /fa  /en/menu  /fa/menu  /en/reservations  /fa/...   */
/* ------------------------------------------------------------------ */

export type Route = { path: string };

const RouteCtx = createContext<Route>({ path: "/en" });

export function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, "");
  const path = raw && raw !== "" ? raw : "/fa";
  return { path };
}

export function navigate(to: string) {
  if (window.location.hash === `#${to}`) return;
  window.location.hash = to;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top, behavior: "smooth" });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? { path: "/fa" } : parseHash(),
  );

  useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      setRoute(next);
      if (next.path !== route.path) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return route;
}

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
      scrollToId(href.slice(1));
    } else {
      navigate(href);
    }
  };

  return (
    <a href={href.startsWith("#") ? href : `#${href}`} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const route = useRoute();
  const value = useMemo(() => route, [route]);
  return <RouteCtx.Provider value={value}>{children}</RouteCtx.Provider>;
}

export function useCurrentPath(): string {
  return useContext(RouteCtx).path;
}
