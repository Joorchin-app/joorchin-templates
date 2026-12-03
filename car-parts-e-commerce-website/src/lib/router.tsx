import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Route = {
  path: string;
  query: URLSearchParams;
};

const RouterContext = createContext<Route>({ path: "/", query: new URLSearchParams() });

export function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, "");
  const [pathPart, queryPart] = raw.split("?");
  const path = pathPart || "/";
  const query = new URLSearchParams(queryPart || "");
  return { path, query };
}

export function navigate(to: string, opts?: { scroll?: boolean }) {
  const target = to.startsWith("#") ? to : `#${to}`;
  if (window.location.hash === target) {
    if (opts?.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.location.hash = target;
  if (opts?.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window !== "undefined" ? parseHash() : { path: "/", query: new URLSearchParams() },
  );
  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

export function useCurrentPath(): string {
  return useRoute().path;
}

export function usePathname(): string {
  return useCurrentPath();
}

export function useSearchParams(): URLSearchParams {
  return useRoute().query;
}

export function useRouter() {
  return {
    push: navigate,
    navigate,
    refresh: () => {},
  };
}

export function Link({
  href,
  children,
  className,
  onClick,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };
  return (
    <a href={`#${href}`} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() =>
    typeof window !== "undefined" ? parseHash() : { path: "/", query: new URLSearchParams() },
  );
  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return <RouterContext.Provider value={route}>{children}</RouterContext.Provider>;
}

export function useRouteValue(): Route {
  return useContext(RouterContext);
}
