import { Link as RouterLink, useLocation } from "react-router-dom";
export default function Link({ href, ...props }) { return <RouterLink to={href} {...props} />; }
export function usePathname() { return useLocation().pathname; }
export function replacePath(target) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  window.history.replaceState(window.history.state, "", base + target);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
