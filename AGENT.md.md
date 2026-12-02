# AI Agent Implementation & Screenshot Generation Guide (`AGENT.md`)

This specification is designed for an **AI Coding Agent** to accurately reproduce the **PetCare (پت‌کر)** Persian pet shop landing page and generate a high-resolution full-page screenshot (`petcare-full-landing.png`).

---

## 1. Mandatory Implementation Rules

1. **Language & Directionality:**
   - The root HTML tag must be `<html lang="fa" dir="rtl">`.
   - Load the `Vazirmatn` font from Google Fonts and apply it globally to `body`.
   - All user-facing copy, labels, buttons, prices, and modals must be written in natural, friendly Persian.

2. **Color Tokens & Styling:**
   - Strictly follow `DESIGN.md` for all hex colors, border radii, and elevation shadows.
   - Page background must be `#FBF8F3` (warm cream) and primary CTA buttons must use `#F39237` (soft brand orange).
   - All CTA buttons and search inputs must use full pill rounding (`rounded-full`).

3. **Exact Image Assets:**
   - Use the exact Unsplash URLs listed in **Section 5 of `DESIGN.md`**.
   - Include a safe `onerror` fallback on every `<img>` tag so layouts never break if an external image fails to load.

4. **Required Interactive Features (Client-Side State):**
   - **Live Search Dropdown:** Typing in the header search bar must dynamically filter products and show instant results below the input.
   - **Smart Pet Food Finder:** Changing any of the 3 `<select>` dropdowns (Pet Type, Age Group, Nutritional Goal) must dynamically update the recommended bundle title, description, image, and price.
   - **Product Filtering & Carousel:** Clicking category circles or filter tabs must filter the product grid; left/right arrow buttons must cycle the visible product order.
   - **Monthly PetBox Toggle:** Switching between `"پت‌باکس سگ"` and `"پت‌باکس گربه"` must update the box title and bulleted items list.
   - **Slide-Over Shopping Cart:** Must include a dynamic free-shipping progress bar (threshold: `1,500,000` Toman), quantity increment/decrement buttons, and live total calculation.
   - **Live Countdown Timer:** The 50% Special Offer banner must run a live ticking countdown (hours, minutes, seconds).

---

## 2. Full-Page Screenshot Generation Script

To render the entire 12-section landing page at desktop width (`1440px`) and capture a crisp Retina full-page screenshot (`petcare-full-landing.png`), execute the following **Playwright** script:

### Prerequisites
```bash
npm init -y
npm install playwright
npx playwright install chromium
```

### Script (`capture.js`)
```javascript
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2 // 2x Retina scale for crisp Persian typography
  });

  // Path to the landing page HTML file
  const filePath = 'file://' + path.resolve(__dirname, 'petshop-concepts.html');
  await page.goto(filePath, { waitUntil: 'networkidle' });

  // Wait for Vazirmatn font and all Unsplash images to finish loading
  await page.evaluate(async () => {
    await document.fonts.ready;
    const images = Array.from(document.querySelectorAll('img'));
    await Promise.all(images.map(img => {
      if (img.complete) return Promise.resolve();
      return new Promise(resolve => {
        img.addEventListener('load', resolve);
        img.addEventListener('error', resolve);
      });
    }));
  });

  // Brief pause for CSS animations to settle
  await page.waitForTimeout(1000);

  // Capture full-page screenshot from top bar to footer
  await page.screenshot({
    path: 'petcare-full-landing.png',
    fullPage: true
  });

  console.log('Full-page landing screenshot saved: petcare-full-landing.png');
  await browser.close();
})();
```

### Run Command
```bash
node capture.js
```

---

## 3. Final QA Checklist

- [ ] `Vazirmatn` Persian font renders cleanly across all headings, badges, and buttons.
- [ ] Hero warm orange radial gradient and line-art doodles appear behind `"سلام دوست پشمالو!"`.
- [ ] The 6 circular category thumbnails sit inside a floating card overlapping the bottom edge of the Hero section.
- [ ] All 12 sections render without horizontal overflow (`overflow-x: hidden`) across mobile (`375px`) and desktop (`1440px`) viewports.
- [ ] `petcare-full-landing.png` is generated cleanly with all external images loaded.