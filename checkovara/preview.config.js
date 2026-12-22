import standaloneConfig from "./vite.standalone.config.js";

// Live-preview wrapper: the standalone app unchanged, except the dev server
// accepts proxied preview hostnames (workspace live previews). The package
// scripts keep using vite.standalone.config.js; hosted previews use vite.config.js.
export default async function previewConfig(env) {
  const config = await standaloneConfig(env);
  config.server = { ...config.server, allowedHosts: true };
  return config;
}
