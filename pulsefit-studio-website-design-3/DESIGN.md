# Design brief — pulsefit-studio-website-design-3

Filled from the shipped source (tokens, fonts, pages and declared assets), so the brief
describes the template as it actually renders. Update it whenever the visual direction changes.

## Brand and audience
Native React 19 + Vite template based on the unchanged `Boiler-plate` scaffold. Read `AGENTS.md`, `START_HERE.md`, `PARITY.md` and `JOORCHIN_INTEGRATION.md` before making changes.
Tone: considered, warm, direct. The site must be remembered for one clear promise on the
first screen and an honest, unhurried path to the contact or purchase action.

## Direction
An editorial single-column rhythm with generous whitespace and one strong accent: large
heading blocks, card grids that break the column for catalogs, and imagery that carries the
hero instead of decoration. Sections differ by density (hero → grid → detail → trust → CTA),
never by random color swaps. No stock-dashboard layouts.

## Color
Live theme values extracted from `src/styles`:
- background: `#e2fcfb` (`--background`)
- surface: `#e2fcfb` (`--color-surface`)
- text / ink: `#002627` (`--foreground`)
- accent: `#4c7a7a` (`--primary`)
They are set as theme tokens in `src/styles/tokens.css` / `site.css`; pages use the Tailwind
token classes (`bg-background`, `text-foreground`, `bg-primary`, `text-accent`) and never
reference a CSS variable that is not defined.

## Type
- heading: Estedad (`--font-heading`)
- body: Sahel (`--font-body`)
- app-specific faces: Alexandria, Almarai, Amiri, Anton (self-hosted from `public/fonts`) 
- shipped families stay self-hosted (Vazirmatn / Estedad / Sahel subsets in `public/fonts`);
  no external font CDN. Scale: body `1rem/1.65`, h1 `clamp(2rem, 5vw, 3.25rem)` semibold,
  h2 `clamp(1.5rem, 3vw, 2rem)` semibold, small `0.875rem`. Persian copy renders in the
  Arabic subset with `dir="rtl"`.

## Layout and motion
Shared header/footer chrome around stacked responsive sections; pages: `Home`.
Grids collapse to one column under `640px`, content capped near `1200px`. Motion is
restrained CSS only: hover lift/opacity `150–200ms ease`, one entrance fade per section at
most, and `prefers-reduced-motion: reduce` disables transforms. No animation library is
required for the base template.

## Imagery
Declared keys in `joorchin/assets.json` (19): `hero-training`, `booking-kettlebell`, `class-burn45`, `class-boxburn`, `class-powerflow`, `class-restore`, `class-liftlab`, `class-ironhour`, `trainer-marcus`, `trainer-jade`, `trainer-kai`, `trainer-sofia`.
Bytes in `public/images/` (19): `booking-kettlebell.webp`, `class-boxburn.webp`, `class-burn45.webp`, `class-ironhour.webp`, `class-liftlab.webp`, `class-powerflow.webp`, `class-restore.webp`, `hero-training.webp`.
Each key renders through `image(key, { width, format })`; hero images crop full-bleed
`16:9` (mobile `4:5`), cards `3:2`, detail galleries `1:1`. No hotlinked URLs and no
invented asset ids — a missing key renders its neutral placeholder.
