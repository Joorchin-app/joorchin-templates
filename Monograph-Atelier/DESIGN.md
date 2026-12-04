# DESIGN.md — MONOGRAPH ATELIER (آتلیه مونوگراف)
**Version:** 1.0  
**Aesthetic Direction:** Museum-Grade Editorial Photography, Brutalist Minimalism, Swiss Grid Typography  
**Directionality:** RTL (`dir="rtl"`, `lang="fa"`) with LTR Monospace/Serif Technical Metadata (`font-mono`, `font-serif`)

---

## 1. Visual Philosophy & Core Aesthetic
The interface is engineered to feel like an **archival photography monograph book** combined with an **optical medium-format camera viewfinder**. 
- **Zero-Card Brutalism:** No rounded drop-shadow cards (`border-radius: 0px` across structural plates, inputs, drawers, and buttons, except for the floating pill theme switcher).
- **Hairline Grid Architecture:** Sections, tables, and form inputs are separated strictly by `1px` hairline borders (`var(--hairline)`).
- **Whisper-Quiet Metadata:** Photography plates take 90% of visual attention. Metadata (frame numbers, focal lengths, years) appears subtly in monospace (`Space Mono`) on hover or aligned along strict Swiss baselines.

---

## 2. Dynamic Tri-Theme Color System
The application supports live switching between three curated gallery palettes via `data-theme` on `<body>`:

| Token Name | `noir` (Default Darkroom) | `swiss` (White Cube Gallery) | `monograph` (Warm Archival Paper) |
| :--- | :--- | :--- | :--- |
| `--bg-main` | `#0C0C0C` (Obsidian Void) | `#F8F7F4` (Warm Off-White) | `#EAE3D9` (Archival Beige Paper) |
| `--bg-subtle` | `#141414` (Elevated Charcoal) | `#F0EFEA` (Soft Stone) | `#E1D8CA` (Deep Parchment) |
| `--text-main` | `#F4F2EE` (Museum White) | `#121212` (Gallery Ink) | `#181715` (Charcoal Ink) |
| `--text-muted` | `#8C8881` (Warm Gray) | `#6E6A63` (Slate Stone) | `#635B52` (Muted Umber) |
| `--accent` | `#B9A594` (Signature Warm Beige) | `#9E8A78` (Muted Bronze Beige) | `#6E5D4F` (Deep Espresso Beige) |
| `--accent-ink` | `#0C0C0C` | `#F8F7F4` | `#F8F7F4` |
| `--hairline` | `rgba(244, 242, 238, 0.12)` | `rgba(18, 18, 18, 0.12)` | `rgba(24, 23, 21, 0.14)` |
| `--header-glass` | `rgba(12, 12, 12, 0.84)` | `rgba(248, 247, 244, 0.88)` | `rgba(234, 227, 217, 0.88)` |
| `--mat-surface` | `#161513` | `#EFECE6` | `#F4EFE8` |

---

## 3. Typography & Hierarchy
Three font families work in harmony:
1. **Primary Persian UI & Headlines:** `Vazirmatn` (Weights: `200`, `300`, `400`, `500`, `700`).
   - Section Headings: `text-3xl sm:text-5xl font-extralight` with bold keyword highlights (`font-bold`).
   - Hero Display Headline: `text-4xl sm:text-6xl lg:text-[4.5rem] font-light leading-[1.15]`.
2. **Editorial English Accents & Brand Wordmark:** `Cormorant Garamond` (`400`, `500`, `600`, `italic`).
   - Used for poetic subtitles (*"Geometry of Silence"*, *"Where light dissolves into architectural silence"*) and footer wordmark (`MONOGRAPH ATELIER.`).
3. **Technical EXIF & Telemetry Metadata:** `Space Mono` (`400`, `700`).
   - Used for camera specs (`HASSELBLAD X2D 100C • 55MM F/2.5`), frame codes (`01A`–`16A`), prices, and counters (`text-[10px]` to `text-xs`, `tracking-[0.2em]`).

---

## 4. Layout Blueprint (11-Section Architecture)

1. **Floating Theme Dock (`fixed bottom-5 left-1/2 -translate-x-1/2 z-50`):**
   - Rounded pill glassmorphic switcher toggling `NOIR`, `SWISS GALLERY`, and `WARM MONOGRAPH`.
2. **Sticky Minimal Header (`h-20`, `backdrop-blur-xl`):**
   - Brand title (`آتلیه مونوگراف // MONOGRAPH`), 6 inline navigation links, `[ + مدیریت آثار ]` CMS trigger button, and responsive mobile drawer.
3. **100vh Optical Viewfinder HUD Hero (`#hero`):**
   - Always rendered in high-contrast darkroom obsidian (`#0C0C0C`) regardless of active page theme.
   - **Layers:** Full-bleed parallax photograph + 110px 1px architectural grid overlay + animated analog film grain + 4 corner L-shaped crop marks (`w-6 h-6 border-[#B9A594]/70`) + mechanical white shutter flash layer (`#hero-shutter-flash`).
   - **Custom Cursor:** Floating `[ + ] FOCUS` badge tracking mouse coordinates inside `#hero`.
   - **Split Content:** Right column (7 cols) displays telemetry, frame counter, massive Persian headline, and dual CTAs; Left column (5 cols) displays a floating `#B9A594` beige mat curatorial plate card (`PLATE 01A`–`04A`) clickable to launch the lightbox.
   - **Bottom Contact Sheet:** 4 interactive thumbnail buttons switching hero frames with a shutter flash animation.
4. **Monumental Typographic Pause:**
   - Full-width statement section bounded by top/bottom hairlines with centered bilingual manifesto quote.
5. **Signature Curated Portfolio Wall (`#portfolio`):**
   - Category filter bar with live item counts (`همه آثار`, `معماری و فضا`, `پرتره ادیتوریال`, `طبیعت بی‌جان و فرم`, `مد و لوکس`).
   - 3-mode layout switcher:
     - **Museum Layout (`چیدمان موزه`):** Asymmetric 12-column editorial grid (`col-span-8`, `col-span-4`, `col-span-5`, `col-span-7`, `col-span-6`).
     - **4-Column Contact Sheet (`کانتکت‌شیت ۴ ستونه`):** Uniform square (`aspect-square`) 4-column archive grid.
     - **Exhibition Strip (`نوار نمایشگاه`):** Large 2-column (`aspect-[4/3]`) gallery presentation.
6. **Interactive Editorial Series Index (`#series-index`):**
   - 6-row accordion list (`01` to `06`). Hovering over any row reveals a floating `250px` (`aspect-[3/4]`) photograph preview (`#series-floating-preview`) that follows the user's cursor. Clicking expands the curatorial story and a category jump link.
7. **Interactive Darkroom Split Comparison (`#darkroom`):**
   - 3 selectable photography plates (`معماری بتنی`, `پرتره استودیو`, `نور و بافت`).
   - Interactive draggable split slider (`clip-path: inset(0 0 0 X%)`) comparing `UNPROCESSED RAW` against `FINAL MONOGRAPH GRADE`.
8. **Limited Edition Fine Art Prints Wall (`#prints`):**
   - 3-column museum mat presentation (`bg-mat p-6 sm:p-8 border border-hairline`) with edition numbers (`نسخه ۲ از ۱۰`), dimensions (`100 × 150 CM`), Hahnemühle archival paper specs, IRR pricing, and pre-filled inquiry triggers.
9. **Card-Less Swiss Services Ledger (`#services`):**
   - 4-row hairline table (`۰۱` to `۰۴`) detailing service title, deliverable scope, turnaround time, starting price, and direct booking button.
10. **Artist Statement, Exhibitions & Collaborations:**
    - Asymmetric 5/7 split featuring a grayscale portrait (`LEICA M11 MONOCHROM`), artist philosophy, exhibition timeline table (`1404`–`2025`), and italic serif brand collaborations.
11. **Minimalist Hairline Booking Form & Shutter Footer (`#booking`):**
    - Bottom-border-only inputs (`border-b border-hairline`), instant confirmation feedback (`#MG-1405`), and footer featuring a `↑ SHUTTER TOP` button that triggers the camera shutter flash while smoothly scrolling to top.

---

## 5. Loading State & Suspense Skeleton
Defined globally in `src/styles/site.css` (loaded via `src/index.css` prior to lazy route chunks) so the Suspense fallback (`[data-testid="loading-state"]`) and root canvas never flash unstyled white or neutral gray:
- **Theme-Grounded Canvas:** `html`, `body`, and `[data-testid="loading-state"]` inherit `--bg-main` (`#0C0C0C` in `noir`, `#F8F7F4` in `swiss`, `#EAE3D9` in `monograph`) and `--text-main` across all three themes.
- **Zero-Card Brutalism:** All skeleton placeholders strip rounded corners (`border-radius: 0`) and use `1px solid var(--hairline)` borders.
- **Archival Surfaces & Shimmer:** Text/heading bars use `--bg-subtle` (`#141414` / `#F0EFEA` / `#E1D8CA`) with a subtle `--accent` bottom hairline on the heading bar, while grid plate placeholders use `--mat-surface` (`#161513` / `#EFECE6` / `#F4EFE8`). Motion uses a restrained `2.2s` diagonal `--accent` shimmer (`10%` opacity) and disables animation under `prefers-reduced-motion: reduce`.

---

## 6. Complete Photography Asset Manifest (Unsplash URLs)

All photography assets used in the landing page, hero switcher, portfolio wall, darkroom, and print gallery:

| ID / Usage | Title (Persian) | Category / Role | Direct Image URL |
| :--- | :--- | :--- | :--- |
| **Hero 01A / Plate 10A** | نورگیر شرقی موزه / هندسه سکوت | Architecture / Hero 1 | `https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=85` |
| **Hero 02A / Plate 04A** | انحنای سفید موزه / تندیس نور | Architecture / Hero 2 | `https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85` |
| **Hero 03A / Plate 02A** | نگاه در نور شمالی / سایه‌روشن | Portrait / Hero 3 / Darkroom 2 | `https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1800&q=85` |
| **Hero 04A / Plate 06A** | تپه‌های بژ مرنجاب / افق بژ | Architecture / Hero 4 / Print 2 | `https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1800&q=85` |
| **Plate 01A / Darkroom 1** | خانه بتن اکسپوز لواسان | Architecture / Darkroom 1 | `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85` |
| **Plate 03A / Series 04** | لوک‌بوک پاییز بژ | Fashion & Luxury | `https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85` |
| **Plate 05A / Darkroom 3** | سکوت سرامیک و سایه | Still Life & Form / Darkroom 3 | `https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1600&q=85` |
| **Plate 07A / Artist** | پرتره در آتلیه مونوگراف | Portrait / Director Bio | `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85` |
| **Plate 08A** | استایل مینیمال پاریس | Fashion & Luxury | `https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85` |
| **Plate 09A / CMS Sample** | ریتم شیشه و سایه | Architecture | `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85` |
| **Plate 11A / Print 1** | تندیس سفال و نور / قوس نور و سایه | Still Life / Print 1 | `https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=85` |
| **Plate 12A** | معمار در کارگاه | Portrait Editorial | `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1100&q=85` |
| **Plate 13A** | کالکشن زمستانه میلان | Fashion & Luxury | `https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1100&q=85` |
| **Plate 14A / Print 3** | هندسهٔ نقره‌ای / تقارن مونوکروم | Still Life / Print 3 | `https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85` |
| **Plate 15A** | عبور در مه صبحگاهی | Fashion & Luxury | `https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1000&q=85` |
| **Plate 16A** | پانورامای سکوت بتنی | Still Life & Form | `https://images.unsplash.com/photo-1493397212122-2b85dda8106b?auto=format&fit=crop&w=1000&q=85` |
```