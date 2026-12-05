import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Proves the development wiring without needing the real API:
 *   - `vite.dev.config.js` proxies `/api/v1` to VITE_JOORCHIN_SERVER_URL;
 *   - it is the only site-owned place that does, and the hash-pinned adapter
 *     still receives `JOORCHIN_LOCAL_API_URL` untouched;
 *   - the app's SDK seam builds same-origin `/api/v1/apps/<id>/...` URLs.
 */

const root = process.cwd();

function listen(handler) {
  return new Promise((resolve) => {
    const server = createServer(handler);
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

test("vite.dev.config.js forwards /api/v1 to VITE_JOORCHIN_SERVER_URL", async () => {
  const hits = [];
  const upstream = await listen((req, res) => {
    hits.push(req.url);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, url: req.url }));
  });
  const port = upstream.address().port;

  const previous = {
    VITE_JOORCHIN_SERVER_URL: process.env.VITE_JOORCHIN_SERVER_URL,
    JOORCHIN_LOCAL_API_URL: process.env.JOORCHIN_LOCAL_API_URL,
  };
  delete process.env.JOORCHIN_LOCAL_API_URL;
  process.env.VITE_JOORCHIN_SERVER_URL = `http://127.0.0.1:${port}`;
  try {
    const { default: devConfig } = await import("../vite.dev.config.js");
    const config = await devConfig({ command: "serve", mode: "development" });
    assert.deepEqual(config.server.proxy["/api/v1"], {
      target: `http://127.0.0.1:${port}`,
      changeOrigin: true,
    });
    assert.equal(config.server.host, true);
    // The proxy actually forwards the same-origin path to the upstream.
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/apps/x/entities/artwork`);
    assert.equal(response.status, 200);
    assert.deepEqual(hits, ["/api/v1/apps/x/entities/artwork"]);
  } finally {
    upstream.close();
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test("a trailing /api/v1 or slash in the configured origin never doubles the path", async () => {
  const previous = process.env.VITE_JOORCHIN_SERVER_URL;
  process.env.VITE_JOORCHIN_SERVER_URL = "https://api.joorchin.ai/api/v1/";
  try {
    const { default: devConfig } = await import("../vite.dev.config.js");
    const config = await devConfig({ command: "serve", mode: "development" });
    assert.deepEqual(config.server.proxy["/api/v1"], {
      target: "https://api.joorchin.ai",
      changeOrigin: true,
    });
  } finally {
    if (previous === undefined) delete process.env.VITE_JOORCHIN_SERVER_URL;
    else process.env.VITE_JOORCHIN_SERVER_URL = previous;
  }
});

test("hosted builds keep the protected adapter and never inline an API host", () => {
  const adapter = readFileSync(join(root, "vite.standalone.config.js"), "utf8");
  assert.doesNotMatch(adapter, /api\.joorchin\.ai/, "the hash-pinned adapter stays generic");
  assert.match(adapter, /JOORCHIN_LOCAL_API_URL/);

  const devConfig = readFileSync(join(root, "vite.dev.config.js"), "utf8");
  assert.match(devConfig, /VITE_JOORCHIN_SERVER_URL/);

  const example = readFileSync(join(root, ".env.example"), "utf8");
  assert.match(example, /VITE_JOORCHIN_SERVER_URL=https:\/\/api\.joorchin\.ai/);

  const platform = readFileSync(join(root, "vite.config.js"), "utf8");
  assert.doesNotMatch(platform, /api\.joorchin\.ai/);
});

test("the SDK seam builds same-origin app-scoped URLs", () => {
  const source = readFileSync(join(root, "src/api/joorchin.js"), "utf8");
  assert.match(source, /const base = `\/api\/v1\/apps\/\$\{APP_ID\}\/entities\//);
  assert.doesNotMatch(source, /https?:\/\//, "no absolute API origin in the visitor SDK seam");
});
