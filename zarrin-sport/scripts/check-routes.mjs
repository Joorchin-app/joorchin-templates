// `node scripts/check-routes.mjs`: every authored page must load and render its first frame
// without throwing. Uses Vite's SSR loader with the real aliases and a router/query provider,
// so it catches broken imports, undefined components and render-time crashes. Data effects do
// not run on the server, so this does not prove data or layout: verify those on a Joorchin preview.
import { createServer } from "vite";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const walk = (dir, out = []) => { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); e.isDirectory() ? walk(p, out) : /\.jsx$/.test(e.name) && out.push(p); } return out; };
// No app id on purpose: managed images then resolve to their local files.
delete process.env.VITE_APP_ID;
// Browser storage exists in every real browser session. The SSR smoke render
// gets an in-memory stand-in so delivered SDK modules may read it at render
// time (e.g. auth headers inside a query key) without crashing the frame.
for (const key of ["localStorage", "sessionStorage"]) {
  if (typeof globalThis[key] === "undefined") {
    const store = new Map();
    globalThis[key] = {
      getItem: (k) => (store.has(String(k)) ? store.get(String(k)) : null),
      setItem: (k, v) => void store.set(String(k), String(v)),
      removeItem: (k) => void store.delete(String(k)),
      clear: () => store.clear(),
    };
  }
}
const vite = await createServer({
  configFile: "vite.standalone.config.js", server: { middlewareMode: true }, appType: "custom", logLevel: "error",
  // Share one copy of these libraries between this script and the pages.
  ssr: { external: ["react", "react-dom", "react-router-dom", "@tanstack/react-query"], noExternal: [] },
});
const failures = [];
try {
  const { default: React } = await import("react");
  const { renderToString } = await import("react-dom/server");
  const { MemoryRouter } = await import("react-router-dom");
  const { QueryClient, QueryClientProvider } = await import("@tanstack/react-query");
  const pages = walk("src/pages");
  // Layouts mount app contexts (i18n, nav, cart, site) around <Routes>; mirror
  // that stack so first frames match the real app. Missing probes are skipped.
  const Wraps = [];
  for (const [probe, names] of [
    ["/src/lib/i18n-context.js", ["I18nProvider", "NullI18nProvider"]],
    ["/src/platform/providers/i18n-provider.jsx", ["I18nProvider"]],
    ["/src/site/i18n/I18nProvider.jsx", ["I18nProvider"]],
    ["/src/content/i18n.jsx", ["LangProvider"]],
    ["/src/components/nav.jsx", ["NavProvider"]],
    ["/src/components/site/locale.jsx", ["SiteProvider"]],
    ["/src/lib/haven-i18n.jsx", ["HavenI18nProvider"]],
    ["/src/lib/danjeh-i18n.jsx", ["DanjehI18nProvider"]],
    ["/src/site/components/language-provider.jsx", ["LanguageProvider"]],
    ["/src/site/components/storefront.jsx", ["StoreProvider", "CartProvider"]],
    ["/src/site/components/CartProvider.jsx", ["CartProvider"]],
    ["/src/site/components/cart-provider.jsx", ["CartProvider"]],
    ["/src/lib/cart-context.js", ["NullCartProvider"]],
  ]) {
    try {
      const mod = await vite.ssrLoadModule(probe);
      const Provider = names.map((n) => mod[n]).find((v) => typeof v === "function");
      if (Provider) Wraps.push(Provider);
    } catch { /* app has no such context */ }
  }
  const nest = (node, list) =>
    list.reduceRight((child, Provider) => React.createElement(Provider, null, child), node);
  for (const file of pages) {
    try {
      const mod = await vite.ssrLoadModule(`/${file.replaceAll("\\", "/")}`);
      if (typeof mod.default !== "function") throw new Error("page has no default export component");
      const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
      renderToString(React.createElement(QueryClientProvider, { client }, React.createElement(MemoryRouter, null, nest(React.createElement(mod.default), Wraps))));
    } catch (error) { failures.push(`${file}: ${error instanceof Error ? error.message.split("\n")[0] : error}`); }
  }
  console.log(`${pages.length - failures.length}/${pages.length} pages rendered a first frame`);
} finally { await vite.close(); }
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
