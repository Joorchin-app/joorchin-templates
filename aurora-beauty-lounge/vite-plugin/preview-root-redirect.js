/** Normalize the preview root before Vite's base middleware can reject it. */
export function previewRootRedirectPlugin() {
  return {
    name: "joorchin-preview-root-redirect",
    apply: "serve",
    configureServer(server) {
      const base = server.config.base;
      if (base === "/" || !base.startsWith("/") || !base.endsWith("/")) return;
      const slashless = base.slice(0, -1);
      server.middlewares.use((req, res, next) => {
        if (req.method !== "GET" && req.method !== "HEAD") return next();
        const url = req.url || "";
        const queryIndex = url.indexOf("?");
        const pathname = queryIndex < 0 ? url : url.slice(0, queryIndex);
        if (pathname !== slashless) return next();
        res.statusCode = 308;
        res.setHeader("Location", base + (queryIndex < 0 ? "" : url.slice(queryIndex)));
        res.end();
      });
    },
  };
}
