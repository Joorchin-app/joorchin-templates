// Optional rendered suite. Install the test-only tools under .cache/browser,
// or provide PLAYWRIGHT_MODULE and CHROMIUM_EXECUTABLE_PATH for your local browser.
import { fileURLToPath } from "node:url";
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ||
    new URL(
      "../.cache/browser/node_modules/playwright-core/index.mjs",
      import.meta.url,
    ).href
);
const Chromium = process.env.CHROMIUM_EXECUTABLE_PATH
  ? null
  : (
      await import(
        new URL(
          "../.cache/browser/node_modules/@sparticuz/chromium/build/index.js",
          import.meta.url,
        ).href
      )
    ).default;
import { createServer } from "node:http";
import {
  readFileSync,
  existsSync,
  statSync,
  writeFileSync,
  mkdirSync,
} from "node:fs";
import { resolve, extname } from "node:path";
const root = fileURLToPath(new URL("../", import.meta.url));
const slugs = JSON.parse(readFileSync(resolve(root, "templates.json")))
  .map((t) => t.path)
  .filter((slug) =>
    existsSync(resolve(root, slug, "scripts/template-features.test.mjs")),
  );
const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.CHROMIUM_EXECUTABLE_PATH || (await Chromium.executablePath()),
  args: Chromium?.args || ["--no-sandbox"],
  env: {
    ...process.env,
    LD_LIBRARY_PATH: [
      resolve(root, ".cache/browser/libs/lib"),
      process.env.LD_LIBRARY_PATH || "",
    ].join(":"),
  },
});
const results = [];
mkdirSync(resolve(root, ".cache/validation"), { recursive: true });
const types = {
  ".js": "application/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
for (const [i, slug] of slugs.entries()) {
  const dir = resolve(root, slug, "dist");
  const server = createServer((req, res) => {
    let file = resolve(
      dir,
      "." +
        decodeURIComponent(req.url.split("?")[0]).replace(
          /^\/app\/joorchin-compat/,
          "",
        ),
    );
    if (
      !file.startsWith(dir + "/") ||
      !existsSync(file) ||
      !statSync(file).isFile()
    )
      file = resolve(dir, "index.html");
    res.setHeader(
      "Content-Type",
      types[extname(file)] || "application/octet-stream",
    );
    res.end(readFileSync(file));
  });
  await new Promise((done) => server.listen(5300 + i, "0.0.0.0", done));
  const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    }),
    page = await context.newPage(),
    errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  const base = `http://127.0.0.1:${5300 + i}/app/joorchin-compat/`;
  await context.route("**/*", (route) =>
    new URL(route.request().url()).hostname === "127.0.0.1"
      ? route.continue()
      : route.abort(),
  );
  try {
    await page.goto(base, { waitUntil: "networkidle" });
    await page.locator(".template h1").waitFor({ timeout: 8000 });
    const heading = await page.locator("h1").innerText();
    await page.getByRole("button", { name: "Change language" }).first().click();
    await page.waitForFunction(
      () =>
        document.documentElement.lang === "fa" &&
        document.documentElement.dir === "rtl",
    );
    await page.reload({ waitUntil: "networkidle" });
    if ((await page.locator("html").getAttribute("dir")) !== "rtl")
      throw Error("Language not persisted");
    await page.getByRole("button", { name: "تغییر زبان" }).first().click();
    const cfg = JSON.parse(
      readFileSync(resolve(root, slug, "src/site/config.json")),
    );
    if (cfg.type === "site") {
      const button = page.getByRole("button", {
        name:
          cfg.model === "subscriber"
            ? "Save newsletter preference"
            : "Send request",
        exact: true,
      });
      if (!(await button.isDisabled()))
        throw Error("Unconfigured form is enabled");
      if (
        cfg.kind === "articles" ||
        cfg.kind === "episodes" ||
        cfg.kind === "jobs"
      ) {
        await page
          .getByRole("link", { name: /Read more/ })
          .first()
          .click();
        await page.waitForFunction(
          () =>
            document.querySelectorAll(".detail-grid .story-card").length === 1,
        );
        await page.reload({ waitUntil: "networkidle" });
        await page.locator(".story-card").first().waitFor();
        const profile = page
          .locator(".card-content a")
          .filter({
            hasText: cfg.kind === "articles" ? "Author:" : "Employer:",
          });
        if (cfg.kind !== "episodes") {
          await profile.first().click();
          await page.waitForFunction(
            () => !document.querySelector(".detail-grid"),
          );
          await page.reload({ waitUntil: "networkidle" });
          await page.locator(".story-card").first().waitFor();
        }
      }
      await page.goto(base, { waitUntil: "networkidle" });
      await page.getByRole("searchbox").fill("zzzzzzz");
      if ((await page.locator(".story-card").count()) !== 0)
        throw Error("Search not filtering");
    } else if (cfg.type === "shop") {
      await page
        .getByRole("button", { name: "Add to demo bag", exact: true })
        .first()
        .click();
      if ((await page.locator(".bag-row").count()) < 1)
        throw Error("Bag did not update");
      await page.reload({ waitUntil: "networkidle" });
      if ((await page.locator(".bag-row").count()) < 1)
        throw Error("Bag not persistent");
      if (
        !(await page
          .getByRole("button", { name: "Load live catalog", exact: true })
          .isDisabled())
      )
        throw Error("Unconfigured plugin enabled");
      if (cfg.compare) {
        await page.getByRole("checkbox").first().check();
        if ((await page.locator("table").count()) !== 1)
          throw Error("Compare failed");
      }
      await page.locator(".story-card h3 a").first().click();
      await page.waitForFunction(
        () => document.querySelectorAll(".story-card").length === 1,
      );
      await page.reload({ waitUntil: "networkidle" });
      await page.locator(".story-card").first().waitFor();
    } else {
      if (
        !(await page
          .getByRole("button", { name: "Live owner data", exact: true })
          .isDisabled())
      )
        throw Error("Unconfigured live mode enabled");
      await page
        .getByRole("button", { name: "Add record", exact: true })
        .click();
      await page.locator(".editor input").first().fill("Smoke test record");
      const firstModel = cfg.models[0];
      for (const field of firstModel.fields.slice(1)) {
        const input = page
          .locator(".editor label")
          .filter({ hasText: field.label.en })
          .locator("input,textarea");
        if (field.type === "email") await input.fill("smoke@example.com");
        else if (field.type === "number") await input.fill("12");
        else await input.fill("Smoke test");
      }
      await page.getByRole("button", { name: "Save", exact: true }).click();
      await page
        .getByRole("heading", { name: "Smoke test record", exact: true })
        .waitFor();
      if (cfg.mode === "habits") {
        await page
          .getByRole("button", { name: "Check in today", exact: true })
          .first()
          .click();
        if (
          !(await page
            .getByRole("button", { name: "Check in today", exact: true })
            .first()
            .isDisabled())
        )
          throw Error("Duplicate checkin allowed");
      }
      if (cfg.mode === "kanban") {
        await page.getByRole("button", { name: /Cards/ }).click();
        await page
          .locator(".kanban .record-card select")
          .first()
          .selectOption("demo-column-2");
        if (
          (await page
            .locator(".kanban>section")
            .nth(1)
            .locator(".record-card")
            .count()) !== 1
        )
          throw Error("Move failed");
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Change language" }).first().click();
    await page.screenshot({
      path: resolve(root, `.cache/validation/${slug}-mobile.png`),
      fullPage: true,
    });
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 2,
      )
    )
      throw Error("Mobile horizontal overflow");
    if (errors.length) throw Error(errors.join("\n"));
    results.push({ slug, status: "PASS", heading });
    console.log("PASS", slug);
  } catch (err) {
    results.push({ slug, status: "FAIL", error: String(err), errors });
    console.log("FAIL", slug, String(err), errors);
    await page.screenshot({
      path: resolve(root, `.cache/validation/${slug}-failure.png`),
      fullPage: true,
    });
  }
  await context.close();
  await new Promise((done) => server.close(done));
}
await browser.close();
writeFileSync(
  resolve(root, ".cache/validation/browser.json"),
  JSON.stringify(results, null, 2),
);
if (results.some((r) => r.status === "FAIL")) process.exitCode = 1;
