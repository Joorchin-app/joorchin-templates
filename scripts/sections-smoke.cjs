const { chromium, expect } = require('@playwright/test');
const fs = require('node:fs');

(async () => {
  fs.mkdirSync('artifacts', { recursive: true });
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, locale: 'en-GB', reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    for (const id of ['categories', 'meal-plans', 'freshness-care', 'recipes']) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator('.category-discovery-card')).toHaveCount(3);
    await expect(page.locator('.recipe-idea-card')).toHaveCount(3);
    await page.getByRole('button', { name: 'Browse fish & seafood', exact: true }).click();
    await expect(page.locator('.product-card')).toHaveCount(4);
    await expect(page.locator('.category-tab.selected')).toHaveText('Fish & seafood');

    await expect(page.locator('.plan-total strong')).toHaveText('156 AED');
    await page.locator('.plan-choice-group').getByRole('button', { name: 'Family', exact: true }).click();
    await expect(page.locator('.plan-total strong')).toHaveText('287 AED');
    await expect(page.locator('.plan-product-list li')).toHaveCount(3);
    await expect(page.locator('.plan-total')).toContainText('qualifies for free delivery');
    await page.locator('#meal-plans').screenshot({ path: 'artifacts/meal-plans-desktop.png' });
    await page.getByRole('button', { name: 'Add this plan to my bag', exact: true }).click();
    await expect(page.getByRole('dialog')).toContainText('Salmon Family Box');
    await expect(page.locator('.cart-item')).toHaveCount(3);
    await expect(page.locator('.drawer-footer .total-row')).toContainText('287 AED');
    await page.getByRole('button', { name: 'Close bag', exact: true }).click();
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('.bag-count')).toHaveText('3');

    await page.locator('.care-choice-group').getByRole('button', { name: 'In the fridge', exact: true }).click();
    await expect(page.locator('.care-guide-content')).toContainText('0–4°C');
    await page.locator('.care-choice-group').getByRole('button', { name: 'In the kitchen', exact: true }).click();
    await expect(page.locator('.care-guide-content')).toContainText('74°C');
    await page.locator('#freshness-care').screenshot({ path: 'artifacts/freshness-care-desktop.png' });
    await page.locator('.care-guide-footer').getByRole('button', { name: 'Need a little help?', exact: true }).click();
    await expect(page.getByRole('dialog')).toContainText("We're here for the good stuff");
    await page.getByRole('button', { name: 'Close', exact: true }).click();

    await page.locator('.recipe-card-bottom').getByRole('button', { name: 'Get the recipe', exact: true }).first().click();
    await expect(page.getByRole('dialog')).toContainText('Lemon & dill salmon');
    await expect(page.locator('.recipe-ingredients input[type=checkbox]')).toHaveCount(6);
    await page.locator('.recipe-ingredients input').first().check();
    await expect(page.locator('.recipe-ingredients input').first()).toBeChecked();
    await expect(page.locator('.recipe-method')).toContainText('63°C');
    await page.screenshot({ path: 'artifacts/recipe-dialog-desktop.png' });
    await page.getByRole('button', { name: 'Add Atlantic Salmon Fillet from this recipe', exact: true }).click();
    await expect(page.locator('.bag-count')).toHaveText('4');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.locator('#categories').screenshot({ path: 'artifacts/categories-desktop.png' });
    await page.locator('#recipes').screenshot({ path: 'artifacts/recipes-desktop.png' });

    await page.getByRole('button', { name: 'تغییر زبان به فارسی', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('#categories')).toContainText('امروز چی می‌پزیم؟');
    await expect(page.locator('.plan-total strong')).toHaveText('۱۵۶ درهم');
    await page.locator('.plan-choice-group').getByRole('button', { name: 'خانوادگی', exact: true }).click();
    await expect(page.locator('.plan-total strong')).toHaveText('۲۸۷ درهم');
    await page.locator('.care-choice-group').getByRole('button', { name: 'در آشپزخانه', exact: true }).click();
    await expect(page.locator('.care-guide-content')).toContainText('۷۴');
    await page.locator('.recipe-idea-photo > button').first().click();
    await expect(page.getByRole('dialog')).toContainText('سالمون با لیمو و شوید');
    await expect(page.locator('.recipe-method')).toContainText('۶۳ درجه');
    await page.getByRole('button', { name: 'بستن دستور پخت', exact: true }).click();

    for (const lang of ['fa', 'en']) {
      await page.getByRole('button', { name: lang === 'en' ? 'Switch to English' : 'تغییر زبان به فارسی', exact: true }).click();
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const dimensions = await page.evaluate(() => ({ viewport: innerWidth, page: document.documentElement.scrollWidth }));
        expect(dimensions.page, `${lang} overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#meal-plans').screenshot({ path: 'artifacts/meal-plans-mobile.png' });
    await page.locator('#freshness-care').screenshot({ path: 'artifacts/freshness-care-mobile.png' });
    await page.locator('#recipes').screenshot({ path: 'artifacts/recipes-mobile.png' });
    await page.getByRole('button', { name: 'تغییر زبان به فارسی', exact: true }).click();
    await page.locator('#meal-plans').screenshot({ path: 'artifacts/meal-plans-persian-mobile.png' });
    expect(errors).toEqual([]);
    console.log('PASS: category links, live plan pricing, free-delivery qualification, batch add, persisted cart, care panels, support link, recipe checklist, recipe-to-cart, EN/FA copy, and responsive layouts at 320–1440px.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
