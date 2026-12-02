import standalone from "./vite.standalone.config.js";

/**
 * Local sandbox preview config — wraps the platform standalone config and only
 * overrides the dev server binding so the Arena preview can reach it. Platform
 * build/export scripts and the protected vite configs are untouched.
 */
export default async function previewConfig(env) {
  const config = await standalone(env);
  config.server = {
    ...(config.server || {}),
    host: "0.0.0.0",
    port: 8001,
    strictPort: true,
    allowedHosts: true,
  };
  return config;
}
