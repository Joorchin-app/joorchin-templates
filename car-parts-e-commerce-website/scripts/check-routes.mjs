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
  // The real app wraps every route in Layout, which mounts the site CartProvider
  // (and App.jsx mounts the platform capability providers). Pages render their
  // first frame inside that same cart context here.
  let Wrap = ({ children }) => children;
  for (const probe of ["/src/site/components/cart-provider.jsx", "/src/lib/cart-context.js"]) {
    try {
      const mod = await vite.ssrLoadModule(probe);
      const Provider = mod.CartProvider ?? mod.NullCartProvider;
      if (typeof Provider === "function") { Wrap = Provider; break; }
    } catch { /* app has no such context */ }
  }
  for (const file of pages) {
    try {
      const mod = await vite.ssrLoadModule(`/${file.replaceAll("\\", "/")}`);
      if (typeof mod.default !== "function") throw new Error("page has no default export component");
      const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
      renderToString(React.createElement(QueryClientProvider, { client }, React.createElement(MemoryRouter, null, React.createElement(Wrap, null, React.createElement(mod.default)))));
    } catch (error) { failures.push(`${file}: ${error instanceof Error ? error.message.split("\n")[0] : error}`); }
  }
  console.log(`${pages.length - failures.length}/${pages.length} pages rendered a first frame`);
} finally { await vite.close(); }
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
