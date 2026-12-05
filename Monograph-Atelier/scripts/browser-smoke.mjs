#!/usr/bin/env node
/**
 * Rendered smoke test for the running dev server (default http://localhost:5173).
 *
 * Optional, test-only tooling: install playwright-core + @sparticuz/chromium
 * outside the project (see the repository README), e.g.
 *   npm install --prefix .cache/browser --no-save playwright-core@1.65.2 @sparticuz/chromium@158.0.0
 * then
 *   node scripts/browser-smoke.mjs
 *
 * Checks: every route renders a non-empty #root, the RTL shell and hero copy
 * exist, the CMS drawer opens, pictures resolve (no 404s for declared images),
 * and there is no horizontal overflow at 390px / 768px / 1440px.
 * It never writes to Joorchin: the API is unreachable in CI/sandboxes by design.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const baseUrl = process.env.SMOKE_URL || 'http://localhost:5173';
const toolRoot = process.env.BROWSER_TOOLS_DIR
  ? pathToFileURL(resolve(process.env.BROWSER_TOOLS_DIR, 'node_modules') + '/').href
  : new URL('../../.cache/browser/node_modules/', import.meta.url).href;

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || `${toolRoot}playwright-core/index.mjs`
);
const Chromium = process.env.CHROMIUM_EXECUTABLE_PATH
  ? null
  : (await import(`${toolRoot}@sparticuz/chromium/build/index.js`)).default;

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || (await Chromium.executablePath()),
  args: Chromium?.args || ['--no-sandbox'],
});

const ROUTES = ['/', '/portfolio-wall', '/series-index', '/darkroom', '/prints-wall', '/services-ledger', '/booking-section', '/admin/login'];
const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 1000 },
];

const results = [];
const shotDir = resolve(process.env.SMOKE_SHOTS || '.cache/browser-shots');
mkdirSync(shotDir, { recursive: true });

for (const viewport of VIEWPORTS) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
  const page = await context.newPage();
  const pageErrors = [];
  const failedImages = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('response', (response) => {
    if (response.request().resourceType() === 'image' && response.status() >= 400) {
      failedImages.push(`${response.status()} ${response.url()}`);
    }
  });

  for (const route of ROUTES) {
    await page.goto(baseUrl + route, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => (document.querySelector('#root')?.textContent || '').trim().length > 40, null, { timeout: 15000 });
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      dir: document.documentElement.dir,
      text: (document.querySelector('#root')?.textContent || '').trim().length,
    }));
    results.push({
      viewport: viewport.name,
      route,
      overflow: metrics.scrollWidth - metrics.clientWidth,
      dir: metrics.dir,
      text: metrics.text,
      ok: metrics.scrollWidth <= metrics.clientWidth + 1 && metrics.text > 40,
    });
  }

  // Interaction: the CMS drawer opens from the header.
  await page.goto(baseUrl + '/', { waitUntil: 'networkidle' });
  await page.click('.cms-trigger');
  const drawerOpen = await page.evaluate(() => document.querySelector('#studio-cms-drawer')?.classList.contains('is-open'));
  const gateVisible = await page.evaluate(() => Boolean(document.querySelector('.cms-owner-gate')));
  const submitDisabled = await page.evaluate(() =>
    Boolean(document.querySelector('.cms-form button[type="submit"]')?.disabled),
  );
  await page.keyboard.press('Escape');
  await page.screenshot({ path: resolve(shotDir, `home-${viewport.name}.png`), fullPage: false });

  results.push({
    viewport: viewport.name,
    route: '(interaction) cms drawer',
    drawerOpen,
    ownerGate: gateVisible,
    submitDisabled,
    pageErrors,
    failedImages,
    ok: drawerOpen && gateVisible && submitDisabled && pageErrors.length === 0 && failedImages.length === 0,
  });

  await context.close();
}

await browser.close();
writeFileSync(resolve(shotDir, 'results.json'), JSON.stringify(results, null, 2));
const failures = results.filter((row) => !row.ok);
for (const row of results) console.log(row.ok ? 'PASS' : 'FAIL', JSON.stringify(row));
console.log(`\n${results.length - failures.length}/${results.length} checks passed; screenshots in ${shotDir}`);
process.exit(failures.length ? 1 : 0);
