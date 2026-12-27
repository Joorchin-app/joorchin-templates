# Design brief — Apex Motor (اپکس موتور) — فارسی RTL

Filled from the shipped source (`src/styles/apex.css`, `src/pages/Home.jsx`, `src/data/apexData.js`, and declared assets in `joorchin/assets.json`).

## Brand and audience
Persian (Farsi), fully RTL automotive performance and interior accessories storefront built on the native Joorchin React/Vite scaffold.
Tone: precision-engineered, dark luxury, motorsport-inspired, direct.

## Direction
High-contrast dark studio aesthetic preserving the exact original Apex Motor design direction (sticky glassmorphic header, full-bleed hero with telemetry strip, original 8-product performance catalog, Stage 2 carbon showcase, minimalist footer) expanded with 13 cohesive automotive interior store sections (vehicle fitment finder, interior categories bento grid, 12-product interior catalog, flash deal countdown, interactive 5-pin cockpit hotspot map, materials lab, 3-tier interior bundles, 4-step workflow, builds gallery, verified reviews, FAQ accordion, care journal, and VIP consultation booking).

## Color
Defined in `src/styles/apex.css`:
- obsidian background: `#08090B` (`--apex-obsidian`)
- graphite surface: `#121418` (`--apex-graphite`)
- graphite-light elevated: `#1A1D24` (`--apex-graphite-light`)
- hairline border: `rgba(255, 255, 255, 0.08)` (`--apex-border`)
- electric orange accent: `#FF4D00` (`--apex-electric`)
- electric-light gradient stop: `#FF6A00` (`--apex-electric-light`)
- primary text / ink: `#F8FAFC` (`--apex-ink`)
- secondary text: `#94A3B8` (`--apex-muted`)
- footer background: `#060709` (`--apex-footer`)

## Type
- heading & body: `Vazirmatn` (self-hosted variable subset from `public/fonts/vazirmatn-*.woff2` via `src/styles/tokens.css`, no external font CDN).
- Persian numerals (`۰-۹`) formatted consistently via `toPersianDigits` and `formatPrice`.

## Layout and motion
Single-page RTL layout (`dir="rtl" lang="fa"`) with sticky glassmorphic header, slide-out RTL cart drawer (from left), Quick-View modal, Article Reader modal, and toast stack.
Restrained CSS transitions only: hover lifts, accordion grid-row reveal, animated material metric bars, and subtle hotspot pulse (all respecting `prefers-reduced-motion: reduce`).

## Imagery
23 declared keys in `joorchin/assets.json` (`sample` retained for starter contract tests, plus 22 automotive performance and dark-studio interior photographs stored under `public/images/`).
Every image renders exclusively through `image(key)` from `@/lib/images`; no hotlinked external URLs or invented asset IDs.
