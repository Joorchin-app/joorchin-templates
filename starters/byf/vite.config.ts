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
});
