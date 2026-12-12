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
  // Pages render inside the app's own context providers (Layout mounts them
  // around <Routes>); mirror that stack so first frames match the real app.
  const probes = [
    ["/src/site/components/cart-provider.jsx", ["CartProvider"]],
    ["/src/platform/providers/cart-provider.jsx", ["CartProvider"]],
    ["/src/lib/cart-context.js", ["NullCartProvider"]],
    ["/src/lib/danjeh-i18n.jsx", ["DanjehI18nProvider"]],
    ["/src/lib/i18n-context.js", ["I18nProvider", "NullI18nProvider"]],
  ];
  const Wraps = [];
  for (const [probe, names] of probes) {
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
