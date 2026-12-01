import { afterAll, beforeAll, expect, test } from "bun:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "vite";
import joorchinVitePlugin from "./index.js";
import { previewRootRedirectPlugin } from "./preview-root-redirect.js";

const base = "/app/6ac71528eb8046c94c5d9cbf/";
let root;
let server;
let origin;

beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), "preview-root-redirect-"));
  await writeFile(join(root, "index.html"), "<html><body>preview fixture</body></html>");
  server = await createServer({
    configFile: false,
    root,
    base,
    plugins: [previewRootRedirectPlugin()],
    server: { host: "127.0.0.1", port: 0 },
  });
  await server.listen();
  origin = server.resolvedUrls.local[0].replace(base, "");
});

afterAll(async () => {
  await server?.close();
  if (root) await rm(root, { recursive: true, force: true });
});

test("the generated-site plugin registers the redirect", () => {
  expect(joorchinVitePlugin().some((plugin) => plugin.name === "joorchin-preview-root-redirect")).toBe(true);
});

for (const method of ["GET", "HEAD"]) {
  for (const query of ["", "?preview_token=a%2Fb%3D&route=%2Fshop&route=%2Fcart"]) {
    test(`${method} slashless preview redirects and preserves ${query || "an empty query"}`, async () => {
      const response = await fetch(origin + base.slice(0, -1) + query, { method, redirect: "manual" });
      expect(response.status).toBe(308);
      expect(response.headers.get("location")).toBe(base + query);
      const canonical = await fetch(origin + response.headers.get("location"), { method, redirect: "manual" });
      expect(canonical.status).toBe(200);
      expect(canonical.headers.get("location")).toBeNull();
      if (method === "GET") expect(await canonical.text()).toContain("preview fixture");
    });
  }
}

test("nested routes and sibling app ids are not redirected to this app's root", async () => {
  const nested = await fetch(origin + base + "shop?sort=price", { redirect: "manual" });
  expect(nested.status).toBe(200);
  expect(await nested.text()).toContain("preview fixture");
  const sibling = await fetch(origin + base.slice(0, -2) + "0", { redirect: "manual" });
  expect(sibling.status).toBe(404);
  expect(sibling.headers.get("location")).toBeNull();
});

test("root-based local previews install no redirect middleware", () => {
  let registered = false;
  previewRootRedirectPlugin().configureServer({
    config: { base: "/" },
    middlewares: { use() { registered = true; } },
  });
  expect(registered).toBe(false);
});

test("unsafe methods pass through without a redirect", () => {
  let middleware;
  previewRootRedirectPlugin().configureServer({
    config: { base },
    middlewares: { use(handler) { middleware = handler; } },
  });
  let continued = false;
  middleware({ method: "POST", url: base.slice(0, -1) }, {}, () => { continued = true; });
  expect(continued).toBe(true);
});
