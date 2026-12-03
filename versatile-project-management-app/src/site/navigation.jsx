import { Link as NativeLink, useLocation, useParams as nativeParams } from "react-router-dom";
export { useParams } from "react-router-dom";
export const ParamsProvider = ({children}) => children;
export const RouterProvider = ({children}) => children;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export function parseHash() { const path = window.location.pathname.slice(base.length) || "/"; return { path, segments:path.split("/").filter(Boolean), query:new URLSearchParams(window.location.search) }; }
export function navigate(to, opts = {}) { if (/^(https?:|mailto:|tel:)/.test(to)) { window.location.assign(to); return; } const target = to.replace(/^#(?=\/)/, ""); window.history.pushState({}, "", base + (target.startsWith("/") ? target : "/"+target)); window.dispatchEvent(new PopStateEvent("popstate")); if (opts.scroll !== false) window.scrollTo({top:0}); }
export function useRoute() { const location = useLocation(); return {path:location.pathname, segments:location.pathname.split("/").filter(Boolean), query:new URLSearchParams(location.search)}; }
export const useRouteValue = useRoute;
export const useCurrentPath = () => useRoute().path;
export const usePathname = useCurrentPath;
export const useSearchParams = () => useRoute().query;
export const useRouter = () => ({push:navigate, replace:navigate, navigate, refresh:() => window.dispatchEvent(new Event("site:refresh"))});
export function scrollToId(id) { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); }
let pendingSection = null;
export function consumePendingSection() { const id=pendingSection; pendingSection=null; return id; }
export function goToSection(id) { if (parseHash().path === "/") scrollToId(id); else {pendingSection=id; navigate("/");} }
export function Link({href, to, children, onClick, ...props}) { const target=to ?? href ?? "/"; if (/^(https?:|mailto:|tel:)/.test(target)) return <a href={target} onClick={onClick} {...props}>{children}</a>; return <NativeLink to={target.replace(/^#(?=\/)/, "")} onClick={e=>{onClick?.(e); if (!e.defaultPrevented && target.startsWith("/#")) {e.preventDefault(); goToSection(target.slice(2));}}} {...props}>{children}</NativeLink>; }


export default Link;
export function redirect(path) { throw {redirect:path}; }
export function notFound() { throw new Error("The requested record was not found."); }

