// `node scripts/dev-mock.mjs`: Vite dev server wired to the local mock backend.
// Seed rows (development only, never exported) go in joorchin/seed.mock.json: { "project": [{...}] }.
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createMockBackend, DEFAULT_MOCK_APP_ID, MOCK_OTP } from "./mock-backend.mjs";

const port = Number(process.env.MOCK_PORT || 4010);
const appId = process.env.VITE_APP_ID || DEFAULT_MOCK_APP_ID;
const assetsMap = existsSync("src/joorchin-assets.generated.json")
  ? JSON.parse(readFileSync("src/joorchin-assets.generated.json", "utf8"))
  : { appId: null, assets: {} };
if (assetsMap.appId !== appId) {
  console.warn(
    `[dev-mock] NOTE: src/joorchin-assets.generated.json is not mapped for app ${appId}. ` +
    "Because src/lib/images.js is kept at the official platform baseline, pages using image() " +
    "will throw when VITE_APP_ID is set. Run without VITE_APP_ID for local images, or import into Joorchin first."
  );
}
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
      JOORCHIN_LOCAL_API_URL: `http://localhost:${port}`,
    },
  });
  vite.on("exit", (code) => { server.close(); process.exit(code ?? 0); });
});
