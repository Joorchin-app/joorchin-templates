---
name: "Shiraz Paws & Co."
description: "Soft Editorial pet boutique design system built around Powder Blue and Blush Pink with cool neutral surfaces and crisp editorial typography."
---

## Overview

Shiraz Paws & Co. is a modern Persian pet boutique offering carefully selected products for dogs, cats, birds, and small companions. The visual identity is built around **Powder Blue × Blush Pink**, creating a refined, welcoming, soft, and contemporary shopping experience in a **Soft Editorial** style.

- **Friendly & Refined:** Approachable pet shopping with a curated boutique identity rather than a generic pet store.
- **Airy & Warm:** Softness and warmth without cartoonish illustrations, excessive paw-print patterns, overly saturated colors, or heavy drop shadows.
- **No Gradients:** Surfaces rely on clean, solid tonal layering rather than gradients.
- **RTL Support:** Preserves Right-to-Left (`dir="rtl"`) layout for Persian storefronts while maintaining editorial typography and tabular numbers.

## Colors

The palette combines muted **Powder Blue** (`#6D91C7` / `#456B9F` / `#345580`) with warm **Blush Pink** (`#E9AFC0` / `#D77F9D` / `#F5DCE5`), supported by cool neutral surfaces (`#F7F9FC`, `#FFFFFF`, `#EDF2F8`) and Charcoal Blue typography (`#263247`).

- **60% Neutral Surfaces:** Cloud White (`#F7F9FC`), Pure White (`#FFFFFF`), and Soft Blue Gray (`#EDF2F8`).
- **25% Powder Blue:** Primary actions, Steel Blue CTAs (`#456B9F`), brand elements, active navigation, and selected filters.
- **10% Blush Pink:** Secondary highlights, promotional badges (`#F5DCE5` with `#66344A` text), category accents, and product labels.
- **5% Semantic Accents:** Success (`#287A58`), Warning (`#A66B22`), Error (`#BA3F4A`), Information (`#456B9F`).
- **Do not use gradients.** Never use light pink or light blue as the background for small text unless the text color provides sufficient contrast.

```yaml
colors:
  powder-blue: "#6D91C7"
  steel-blue: "#456B9F"
  deep-blue: "#345580"
  blush-pink: "#E9AFC0"
  rose-pink: "#D77F9D"
  soft-pink: "#F5DCE5"
  success: "#287A58"
  warning: "#A66B22"
  error: "#BA3F4A"
  information: "#456B9F"
  light:
    primary: "#456B9F"
    on-primary: "#FFFFFF"
    primary-container: "#DCE8F7"
    on-primary-container: "#263F60"
    secondary: "#A95878"
    on-secondary: "#FFFFFF"
    secondary-container: "#F5DCE5"
    on-secondary-container: "#66344A"
    tertiary: "#6D91C7"
    on-tertiary: "#292929"
    tertiary-container: "#E5EDF8"
    on-tertiary-container: "#345580"
    error: "#BA3F4A"
    on-error: "#FFFFFF"
    error-container: "#F9DADD"
    on-error-container: "#7D1E2A"
    background: "#F7F9FC"
    on-background: "#263247"
    surface: "#F7F9FC"
    surface-dim: "#DCE3ED"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F6FA"
    surface-container: "#EDF2F8"
    surface-container-high: "#E7EDF5"
    surface-container-highest: "#DDE6F0"
    on-surface: "#263247"
    surface-variant: "#E7ECF3"
    on-surface-variant: "#536278"
    outline: "#8290A4"
    outline-variant: "#D6DFEA"
    inverse-surface: "#263247"
    inverse-on-surface: "#F7F9FC"
    inverse-primary: "#B9D0F0"
  dark:
    primary: "#A9C4E8"
    on-primary: "#203B60"
    primary-container: "#345580"
    on-primary-container: "#DCE8F7"
    secondary: "#F0B8CD"
    on-secondary: "#5B2941"
    secondary-container: "#713B55"
    on-secondary-container: "#F9DCE7"
    tertiary: "#B9D0F0"
    on-tertiary: "#263F60"
    tertiary-container: "#456B9F"
    on-tertiary-container: "#E0EBF8"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#171D29"
    on-background: "#E5EAF2"
    surface: "#171D29"
    surface-dim: "#171D29"
    surface-bright: "#353F50"
    surface-container-lowest: "#101620"
    surface-container-low: "#1E2634"
    surface-container: "#252F40"
    surface-container-high: "#2D394B"
    surface-container-highest: "#354357"
    on-surface: "#E5EAF2"
    surface-variant: "#414E62"
    on-surface-variant: "#C0CAD8"
    outline: "#8998AD"
    outline-variant: "#414E62"
    inverse-surface: "#E5EAF2"
    inverse-on-surface: "#263247"
    inverse-primary: "#456B9F"
```

## Typography

Use **Lora** for expressive editorial headlines and collection titles, **Work Sans** for navigation, product information, buttons, filters, and general interface content, and **Fira Code** exclusively for SKU codes, product specifications, and technical metadata. For Persian (`dir="rtl"`) storefronts, pair with Vazirmatn as the script fallback so Arabic/Persian glyphs render cleanly alongside the editorial scale. Use `tabular-nums` for prices, product weights, and ratings.

```yaml
typography:
  display-lg:
    fontFamily: "Lora"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Lora"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Lora"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Lora"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Lora"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: "Lora"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
  headline-md:
    fontFamily: "Lora"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
  headline-sm:
    fontFamily: "Work Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  title-lg:
    fontFamily: "Work Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
  title-md:
    fontFamily: "Work Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  body-lg:
    fontFamily: "Work Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  body-md:
    fontFamily: "Work Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  body-sm:
    fontFamily: "Work Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
  label-lg:
    fontFamily: "Work Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Work Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
  label-sm:
    fontFamily: "Fira Code"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
```

## Layout & Spacing

Maintain a structured editorial layout with generous whitespace.

- **Desktop:** 12-column fixed-max-width grid, maximum content width `1280px`, grid gutters `24px–32px`, vertical section spacing `64px`.
- **Mobile:** 4-column fluid grid (`390px` reference viewport), horizontal page margins `16px`, vertical section spacing `40px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-mobile: 40px
  page-margin: 32px
  page-margin-mobile: 16px
```

## Elevation & Depth

Use subtle tonal layering rather than heavy shadows. Product cards use Pure White (`#FFFFFF`) surfaces against Cloud White (`#F7F9FC`) backgrounds, framed by subtle `1px` borders using `#D6DFEA` (`outline-variant`). Soft Blue Gray (`#EDF2F8`, `surface-container`) distinguishes content groups. Hover states subtly change surface color or border contrast without heavy drop shadows.

## Shapes

Maintain Crisp Editorial shape language with a soft atmosphere: `8px` for product cards and input fields, `8px–12px` for editorial banners, `4px–8px` for buttons, and `9999px` (`full`) for category filter pills and status badges.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is subtle, smooth, and tactile. Button presses and chip toggles land in `120ms` (`ease-out`). Drawers and product quick views enter in `240ms` with smooth deceleration (`cubic-bezier(0.2, 0, 0, 1)`). Avoid bouncing, excessive scaling, or continuously looping animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, friendly, knowledgeable, caring, and confident without sounding overly promotional.
- **Copy:** Clear, concise, human-centered copy with sentence case for product titles, navigation, and buttons, and action-oriented labels.
- **Numbers:** Use `tabular-nums` for prices, product weights, and ratings.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
