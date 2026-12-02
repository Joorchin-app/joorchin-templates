// Local preview helper — wraps the platform's protected standalone config and
// only relaxes the dev-server host allowlist so the workspace preview proxy can
// reach it. No protected file is modified; production builds use vite.config.js.
import { resolve } from "node:path";
import { default as standalone } from "./vite.standalone.config.js";

export default async function previewConfig(env) {
  const config = await standalone(env);
  config.server = {
    ...config.server,
    host: "0.0.0.0",
    allowedHosts: true,
    proxy: {
      ...(config.server?.proxy || {}),
      "/api/v1": { target: process.env.JOORCHIN_LOCAL_API_URL || "http://localhost:8090", changeOrigin: true },
    },
  };
  config.resolve.alias = { "@": resolve(import.meta.dirname, "src") };
  return config;
}
