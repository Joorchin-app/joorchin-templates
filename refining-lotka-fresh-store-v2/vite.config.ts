import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const dir = path.dirname(fileURLToPath(import.meta.url));

// Joorchin previews serve the app under /app/<id>/ and pass VITE_BASE.
// Never hardcode "/" here and never use vite-plugin-singlefile.
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(dir, "src") } },
  // Dev/preview servers run behind the Joorchin/Arena preview proxies, whose
  // hostnames Vite would otherwise reject (403). This only affects the local
  // dev servers; production builds are static assets and unaffected.
  server: { allowedHosts: true },
  preview: { allowedHosts: true },
});
