// `node scripts/dev-mock.mjs`: Vite dev server wired to the local mock backend.
// Seed rows (development only, never exported) go in joorchin/seed.mock.json: { "project": [{...}] }.
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createMockBackend } from "./mock-backend.mjs";

const port = Number(process.env.MOCK_PORT || 4010);
const models = JSON.parse(readFileSync("joorchin/models.json", "utf8"));
const seed = existsSync("joorchin/seed.mock.json") ? JSON.parse(readFileSync("joorchin/seed.mock.json", "utf8")) : {};
const { server } = createMockBackend({ models, seed });
server.listen(port, () => {
  console.log(`mock backend on http://localhost:${port} (staff sign-in code 123456)`);
  // PREVIEW_VITE_CONFIG lets sandboxed previews swap in a wrapper config
  // (allowedHosts / 0.0.0.0) without touching the protected Vite configs.
  const viteArgs = ["--config", process.env.PREVIEW_VITE_CONFIG || "vite.standalone.config.js"];
  if (!process.env.PREVIEW_VITE_CONFIG) viteArgs.push("--host", "0.0.0.0");
  if (process.env.PREVIEW_PORT) viteArgs.push("--port", process.env.PREVIEW_PORT);
  const vite = spawn("node_modules/.bin/vite", viteArgs, {
    stdio: "inherit",
    env: { ...process.env, VITE_APP_ID: process.env.VITE_APP_ID || "local-dev", JOORCHIN_LOCAL_API_URL: `http://localhost:${port}` },
  });
  vite.on("exit", (code) => { server.close(); process.exit(code ?? 0); });
});
