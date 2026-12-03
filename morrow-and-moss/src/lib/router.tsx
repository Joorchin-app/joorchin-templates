import {
  createContext,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

/** Route params of the matched page. Same call shape as react-router's `useParams()`. */
const ParamsContext = createContext<Readonly<Record<string, string>>>({});
export const ParamsProvider = ParamsContext.Provider;
export function useParams<T extends Record<string, string> = Record<string, string>>(): T {
  return useContext(ParamsContext) as T;
}

export interface Route {
  path: string;
  segments: string[];
  query: URLSearchParams;
}

export function parseHash(hash: string = window.location.hash): Route {
  const raw = hash.replace(/^#/, "") || "/";
  const qIndex = raw.indexOf("?");
  const pathPart = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
  const queryPart = qIndex >= 0 ? raw.slice(qIndex + 1) : "";
  const path = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
  const segments = path.split("/").filter(Boolean);
  return { path, segments, query: new URLSearchParams(queryPart) };
}

function toTarget(to: string) {
  return to.startsWith("/") ? to : `/${to}`;
}

export function navigate(to: string) {
  const target = toTarget(to);
  if (window.location.hash === `#${target}`) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.location.hash = target;
}

let pendingSection: string | null = null;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 92;
  window.scrollTo({ top, behavior: "smooth" });
}

/** Scroll to a section on the homepage from anywhere (navigating home first if needed). */
export function goToSection(id: string) {
  if (parseHash().path === "/") {
    scrollToId(id);
  } else {
    pendingSection = id;
    navigate("/");
  }
}

export function consumePendingSection(): string | null {
  const s = pendingSection;
  pendingSection = null;
  return s;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash());
  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

/**
 * Next-style `<Link href="/shop?category=Ceramics">` translated to a hash route.
 * `href="/#section"` scrolls to a section on the homepage.
 */
export function Link({ href, children, ...rest }: LinkProps) {
  if (href.startsWith("/#")) {
    const id = href.slice(2);
    return (
      <a
        href={`#/`}
        onClick={(e) => {
          e.preventDefault();
          goToSection(id);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <a href={`#${toTarget(href)}`} {...rest}>
      {children}
    </a>
  );
}
