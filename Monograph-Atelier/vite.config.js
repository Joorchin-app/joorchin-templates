import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import process from "node:process";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { VitePWA } from "vite-plugin-pwa";
import joorchinVitePlugin from "./vite-plugin/index.js";
import { pwaConfig } from "./src/config/pwa.js";

const packageDependencies = Object.keys(
  createRequire(import.meta.url)("./package.json").dependencies,
).filter((name) => !name.startsWith("@babel/") && name !== "@joorchin/site-ui");
const optimizedDependencies = [
  ...packageDependencies,
  "react-dom/client",
  "react/jsx-runtime",
];

export default defineConfig(async ({ command, mode }) => {
  const env = loadEnv(mode || "development", process.cwd(), "");
  const localSiteUi = process.env.APP_ENV === "development"
    ? "/opt/joorchin-site-ui/src"
    : null;
  const base = process.env.VITE_BASE || "/";
  const apiProxyTarget = (
    process.env.JOORCHIN_LOCAL_API_URL ||
    process.env.VITE_JOORCHIN_SERVER_URL ||
    env.JOORCHIN_LOCAL_API_URL ||
    env.VITE_JOORCHIN_SERVER_URL ||
    ""
  )
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/api\/v1$/i, "");

  return {
    base,
    define: {},
    ...(process.env.MODAL_SANDBOX_ID ? { cacheDir: "/tmp/.vite" } : {}),
    // Pre-bundle the core runtime libs at server boot in a single optimize
    // pass. Without this, Vite lazily re-optimizes react-router-dom (and other
    // deps) on first navigation, producing mixed `?v=<hash>` chunks where
    // react-router-dom loads against a stale/null React instance — the page
    // throws "Cannot read properties of null (reading 'useRef')" at
    // BrowserRouter and the preview blanks until a manual reload. Including
    // them here makes the bundle deterministic and kills the first-load race.
    optimizeDeps: {
      include: optimizedDependencies,
      noDiscovery: true,
    },
    build: {
      // Published sites stream browser errors into run-time telemetry
      // (public/runtime-telemetry.js -> POST /apps/:id/telemetry). Without
      // maps every frame arrives as `index-a1b2c3.js:1:48210`, which no one can
      // act on. "hidden" writes the .map files next to each chunk but omits the
      // `//# sourceMappingURL` comment, so nothing advertises them in devtools
      // while a symbolicator can still fetch `/assets/<chunk>.js.map` directly.
      // Cost: the .map files ship in the prod image alongside dist/.
      sourcemap: "hidden",
      rollupOptions: {
        input: {
          main: resolve(import.meta.dirname, "index.html"),
          miniapp: resolve(import.meta.dirname, "miniapp/index.html"),
        },
      },
    },
    resolve: {
      dedupe: ["react", "react-dom"],
      alias: localSiteUi ? {
        "@joorchin/site-ui/telegram": resolve(localSiteUi, "telegram.jsx"),
        "@joorchin/site-ui": resolve(localSiteUi, "index.jsx"),
        "@": resolve(import.meta.dirname, "src"),
      } : { "@": resolve(import.meta.dirname, "src") },
    },
    server: {
      ...(apiProxyTarget ? {
        proxy: {
          "/api/v1": {
            target: apiProxyTarget,
            changeOrigin: true,
          },
        },
      } : {}),
      fs: {
        ...(localSiteUi ? { allow: [resolve(import.meta.dirname), localSiteUi] } : {}),
        deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.joorchin/**"],
      },
      ...(localSiteUi ? { watch: { usePolling: true } } : {}),
    },
    plugins: [
      react(),
      // Vite resolves dynamic imports before eliminating the PROD branch in
      // main.jsx. Disabled PWA deliberately provides no virtual module, so
      // preview and disabled-PWA builds need an explicit inert registration.
      ...((command === "serve" || pwaConfig.enabled === false) ? [{
        name: "joorchin-pwa-registration-disabled",
        enforce: "pre",
        resolveId(id) { return id === "virtual:pwa-register" ? "\0joorchin:pwa-disabled" : undefined; },
        load(id) { return id === "\0joorchin:pwa-disabled" ? "export const registerSW = () => () => Promise.resolve();" : undefined; },
      }] : []),
      // Vendored, base44-free plugin (see ./vite-plugin/index.js). The runtime
      // injection scripts are served from public/, so no path rewriting is needed.
      ...joorchinVitePlugin({
        hmrNotifier: true,
      }),
      VitePWA({
        // Preview uses `vite` (dev). This plugin only emits a SW on `vite build`.
        disable: pwaConfig.enabled === false,
        registerType: "autoUpdate",
        // Registration is website-entry code below; never inject it into miniapp/index.html.
        injectRegister: null,
        devOptions: { enabled: false },
        includeAssets: [
          "icons/icon-192.png",
          "icons/icon-512.png",
          "offline.html",
        ],
        manifest: {
          name: pwaConfig.name || "My Site",
          short_name: pwaConfig.shortName || "Site",
          description: pwaConfig.description || "Built with Joorchin",
          theme_color: pwaConfig.themeColor || "#99002e",
          background_color: pwaConfig.backgroundColor || "#ffffff",
          display: pwaConfig.display || "standalone",
          lang: pwaConfig.lang || "fa",
          dir: pwaConfig.dir || "rtl",
          start_url: pwaConfig.startUrl || "/",
          scope: pwaConfig.scope || "/",
          icons: [
            {
              src: "icons/icon-192.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "icons/icon-512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any maskable",
            },
          ],
        },
        workbox: {
          // Platform push handlers (public/push-sw.js) run inside this worker
          // so precaching and navigation fallback stay vite-plugin-pwa's.
          importScripts: ["push-sw.js"],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallback: "/index.html",
          navigateFallbackDenylist: [/^\/api\//, /^\/miniapp(?:\/|$)/],
          globPatterns: ["**/*.{js,css,html,ico,png,svg,woff2,webmanifest}"],
        },
      }),
    ],
  };
});
