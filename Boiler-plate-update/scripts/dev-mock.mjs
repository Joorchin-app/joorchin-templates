// `node scripts/dev-mock.mjs`: Vite dev server wired to the local mock backend.
// Seed rows (development only, never exported) go in joorchin/seed.mock.json: { "project": [{...}] }.
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createMockBackend, DEFAULT_MOCK_APP_ID, MOCK_OTP } from "./mock-backend.mjs";

const port = Number(process.env.MOCK_PORT || 4010);
const appId = process.env.VITE_APP_ID || DEFAULT_MOCK_APP_ID;
const models = JSON.parse(readFileSync("joorchin/models.json", "utf8"));
const seed = existsSync("joorchin/seed.mock.json") ? JSON.parse(readFileSync("joorchin/seed.mock.json", "utf8")) : {};
const { server } = createMockBackend({ models, seed, appId });
server.listen(port, () => {
  console.log(`mock backend on http://localhost:${port} for app ${appId} (OTP ${MOCK_OTP})`);
  const viteBin = resolve("node_modules/vite/bin/vite.js");
  const vite = spawn(process.execPath, [viteBin, "--config", "vite.standalone.config.js"], {
    stdio: "inherit",
    env: {
      ...process.env,
      VITE_APP_ID: appId,
      JOORCHIN_DEV_LOCAL_IMAGES: process.env.JOORCHIN_DEV_LOCAL_IMAGES || "1",
      JOORCHIN_LOCAL_API_URL: `http://localhost:${port}`,
    },
  });
  vite.on("exit", (code) => { server.close(); process.exit(code ?? 0); });
});
