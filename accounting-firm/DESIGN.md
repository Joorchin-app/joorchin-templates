# Design brief: Tara Ledger Advisors / مشاوران مالی تارا

## Brand and audience
Native bilingual EN/FA accounting and financial advisory website and CMS application built on the Joorchin native scaffold. Designed for small-to-midsize business founders, finance leaders, independent professionals, and private households seeking calm precision, transparent fees, and proactive tax and bookkeeping counsel.

## Visual direction
Swiss-editorial precision blended with contemporary corporate minimalism:
- Crisp architectural grids, generous whitespace (`py-20` to `py-32`), strong typographic hierarchy, and restrained hairline dividers (`1px solid var(--border)`).
- Distinct compositional architecture per page: asymmetric split hero on Home, manifesto and credential ledger on About, category-varied practice views on Services, sticky deliverable rail on Service Detail, staggered portrait gallery with detail dialogs on Team, dossier-style case studies on Testimonials, editorial journal on Insights, long-form reading layout with table of contents on Article Detail, tabbed intake and live channels on Contact, sidebar-indexed accordion on FAQ, unified multi-model search on Search, and a clean owner CRUD console on Dashboard.
- Zero AI-slop clichés: no purple neon glows, no beige-and-brass defaults, no repeating 3-card templates, no section-number eyebrows, no em-dashes, and no div-based fake UI screenshots.

## Color system (Light & Dark parity)
Single brand accent: Deep Architectural Spruce (`#1E4D4F` light, `#4F989A` dark), anchored by mineral alabaster (`#F7F8F7`) and deep pine-charcoal ink (`#111A1B`) in light mode, and obsidian slate (`#0C1213`) with mineral off-white ink (`#EFF3F2`) in dark mode.
All foreground/background pairs exceed WCAG AA contrast (4.5:1+ for body text, 3:1+ for large display text). Semantic ink tokens cover success, warning, and error states cleanly in both themes.

## Typography
100% self-hosted from `public/fonts` (no external CDN):
- English headings: `Plus Jakarta Sans` (variable, tight optical tracking `-0.025em`, balanced lines).
- English body: `Manrope` (variable, comfortable `1.68` line height, `65ch-72ch` prose measure).
- Persian headings: `Estedad` with `Vazirmatn` fallback (`dir="rtl"`).
- Persian body: `Vazirmatn` (variable).
- Tabular figures and financial codes: `JetBrains Mono` / `font-variant-numeric: tabular-nums`.

## Motion and interaction
Restrained, motivated motion adhering to Emil Kowalski and Apple fluid interaction standards:
- Custom `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` and sub-300ms UI transitions.
- Immediate tactile `:active` scale (`0.98`) on pressable buttons.
- Once-only scroll reveals using `IntersectionObserver` (never `window.addEventListener('scroll')`).
- Hover transitions gated behind `@media (hover: hover) and (pointer: fine)`.
- Full `prefers-reduced-motion: reduce` degradation.

## Imagery
11 declared keys in `joorchin/assets.json` backed by optimized WebP photography in `public/images/`, rendered exclusively via `image(key)` from `@/lib/images`: `hero`, `aboutStudio`, `card0`, `card1`, `card2`, `serviceAudit`, `teamTara`, `teamDaniel`, `teamLeila`, `teamArman`, and `sample`.
