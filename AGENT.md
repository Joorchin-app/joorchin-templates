# AGENT.md — Autonomous Build Specification for MONOGRAPH ATELIER

## 1. Objective & Execution Mandate
You are tasked with building **MONOGRAPH ATELIER (`آتلیه مونوگراف`)**, a museum-grade photography portfolio web application.
- **Reference Specification:** Strictly follow every visual token, typography rule, section order, and image URL defined in `DESIGN.md`.
- **Output Format:** Deliver a single, self-contained, production-ready `index.html` file utilizing Tailwind CSS (via CDN) and clean, modular Vanilla JavaScript with zero external build dependencies.
- **Language & Direction:** HTML root must be `<html lang="fa" dir="rtl" class="scroll-smooth">`. All UI labels, headings, and narratives must be in natural, refined Persian, while camera EXIF data, frame codes, and architectural indices remain in English uppercase monospace (`Space Mono`) or italic editorial serif (`Cormorant Garamond`).

---

## 2. Technical Architecture & State Management

### A. CSS Custom Properties & Theme Engine
Implement three themes controlled via `document.body.setAttribute('data-theme', themeName)` where `themeName` is `'noir'`, `'swiss'`, or `'monograph'`:
- Define CSS variables (`--bg-main`, `--bg-subtle`, `--text-main`, `--text-muted`, `--accent`, `--accent-ink`, `--hairline`, `--header-glass`, `--mat-surface`) in `:root`.
- Ensure `#hero` retains a darkroom obsidian aesthetic (`#0C0C0C`) across all themes so the optical viewfinder HUD and white shutter flash (`#hero-shutter-flash`) maintain maximum visual impact.
- Enforce smooth transitions (`0.6s cubic-bezier(0.22, 1, 0.36, 1)`) on `background-color` and `color`.

### B. Client-Side CMS & `localStorage` Persistence
- **Storage Key:** `monograph_atelier_artworks_v1`
- **Data Model (`Artwork` object):**
  ```json
  {
    "id": 1,
    "frame": "01A",
    "title": "خانه بتن اکسپوز لواسان",
    "category": "architecture",
    "catName": "معماری و فضا",
    "year": "۱۴۰۵",
    "location": "تهران",
    "camera": "HASSELBLAD X2D 100C",
    "lens": "28MM F/4",
    "exposure": "1/400S · ISO 64",
    "span": "md:col-span-8",
    "aspect": "aspect-[16/10]",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    "note": "مستندسازی پیوستگی حجم بتنی و نور طبیعی کوهستان در ساعات طلایی."
  }
  ```
- **Required CMS Operations:**
  1. Seed `artworks` from `localStorage` or fallback to the 16 default plates listed in `DESIGN.md`.
  2. Slide-over CMS drawer (`#studio-cms-drawer`) triggered by `[ + مدیریت آثار ]` in the header.
  3. Form submission adds a new plate to the front of `artworks`, persists to `localStorage`, updates category counts (`#count-all`, `#count-architecture`, etc.), and re-renders `#portfolio-wall-grid`.
  4. Include quick-fill preset URL buttons in the CMS form so users can test adding plates immediately.
  5. Allow deleting any plate (prevent deleting the last remaining item).

---

## 3. Interactive Component Specifications

### 1. Optical Viewfinder HUD Hero (`#hero`)
- **3D Mouse Parallax:** Listen to `mousemove` on `#hero`. Apply `translate(${-dx}px, ${-dy}px) scale(1.06)` to `#hero-bg-layer` and `translate(${dx * 0.75}px, ${dy * 0.75}px)` to `#hero-curatorial-card`.
- **Custom Viewfinder Cursor:** Track `clientX`/`clientY` inside `#hero` to position `#hero-focus-cursor` (`[ + ] FOCUS`), fading in on `mouseenter` and out on `mouseleave`.
- **4-Frame Contact Sheet:** Clicking any thumbnail in `#hero-contact-strip` triggers a CSS keyframe shutter flash (`shutter-triggered` on `#hero-shutter-flash`) and updates background image, floating beige card image, telemetry bar, frame counter, headline, and caption.

### 2. Portfolio Wall & 3-Mode Layout Engine (`#portfolio`)
- **Filtering:** Maintain `currentCatFilter` (`'all'`, `'architecture'`, `'portrait'`, `'still-life'`, `'fashion'`). Dynamically update live counts in filter tabs.
- **Layout Modes (`currentLayoutMode`):**
  - `'museum'`: `grid-cols-1 md:grid-cols-12 gap-6 sm:gap-9` using each item's `span` (`md:col-span-8`, `md:col-span-4`, `md:col-span-5`, `md:col-span-7`, `md:col-span-6`) and `aspect`.
  - `'contact'`: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5` forcing `aspect-square` on all items.
  - `'exhibition'`: `grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16` forcing `aspect-[4/3]` on all items.

### 3. Editorial Series Index with Floating Preview (`#series-index`)
- Render 6 accordion rows (`01` to `06`).
- On `mouseenter` / `mousemove` over a row, display and position `#series-floating-preview` (`250px` wide, `aspect-[3/4]`) near the cursor showing the series cover image and lens spec.
- Clicking a row toggles its description drawer and a `مشاهده آثار این سری ←` button that sets `currentCatFilter` and smoothly scrolls to `#portfolio`.

### 4. Interactive Darkroom Split Comparison (`#darkroom`)
- Support both mouse (`mousedown`/`mousemove`/`mouseup`) and touch (`touchstart`/`touchmove`/`touchend`) events on `#darkroom-slider-box`.
- Clamp horizontal split percentage between `4%` and `96%`.
- Update `clip-path: inset(0 0 0 ${pct}%)` on `#dr-raw-overlay`, `left: ${pct}%` on `#dr-split-line`, and `SPLIT: ${Math.round(pct)}%` on `#dr-split-readout`.
- Provide 3 plate switcher buttons (`معماری بتنی`, `پرتره استودیو`, `نور و بافت`) updating both the RAW layer (`grayscale contrast-75 brightness-110`) and Final Grade layer (`contrast-125 sepia-[.18] brightness-95`).

### 5. Full-Screen Museum Lightbox (`#museum-lightbox`)
- Clicking any portfolio plate or the hero curatorial card opens `#museum-lightbox`.
- Support image zoom toggle (`scale(1)` ↔ `scale(1.65)`), previous/next stepping across currently filtered items, and full EXIF metadata display (`CAMERA`, `LENS`, `EXPOSURE`, `YEAR / LOC`).
- Bind keyboard shortcuts: `Escape` closes Lightbox and CMS Drawer; `ArrowLeft` advances to next plate (RTL); `ArrowRight` goes to previous plate.

### 6. Booking Integration & Shutter Scroll-to-Top
- Clicking `استعلام خرید اثر ←` on any Limited Edition Print or `رزرو` on any Service Ledger row pre-fills `#field-type` in `#booking` and smoothly scrolls to `#booking`.
- Clicking `↑ SHUTTER TOP` in the footer fires the `#hero-shutter-flash` animation and scrolls smoothly to `top: 0`.

---

## 4. Quality & Resilience Checklist
- **Fallback Images:** Every `<img>` tag must include an `onerror` attribute falling back to a styled `placehold.co` image matching the `#0C0C0C` / `#B9A594` palette so broken network links never collapse aspect ratios.
- **No Browser Alerts:** Never use `window.alert()` or `confirm()`. Use inline confirmation banners (`#booking-confirm-msg`) for form submissions.
- **Responsive Integrity:** Verify zero horizontal overflow at `375px` (mobile), `768px` (tablet), and `1440px` (desktop).
```