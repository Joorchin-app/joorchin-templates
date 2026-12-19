# Design brief

Yalda game campaign ("شب یلدا | تا طلوع دوام بیار") at a Persian-first, RTL, mobile-first page with a playable
canvas defence game at `/play`. Scope of this build: the landing page, the reward ladder, the terms draft and a
playable vertical slice of all eleven levels. Reward verification, codes and checkout are not part of this build.

## Brand and audience

Iranian households and friends who gather for Yalda night. Persian-speaking adults on phones and laptops. Tone in
three words: warm, nocturnal, playful. Must remember: the korsi, the samovar and pomegranates, and the sunrise at the
end of the night.

## Direction

A night-to-dawn defence. The player is the grandmother's table: she sits at the korsi and the arena is the snowy yard
outside. The sky warms from indigo to amber as the 165-second run approaches sunrise, so progress is visible without
a HUD. Combat lanes stay clear of decoration: the table and the warm lamp sit at the bottom centre, and enemies
approach from the left and right edges. Imagery is drawn procedurally on canvas (no bitmap art yet), with flat shapes
chosen to stay readable at phone size.

## Color

- Background (night): `#0b1426`
- Surface (sky card): `#1d2f52`
- Text (cream): `#f7f1dc`, muted text `#b9c4d9`
- Accent (gold, focus and reward values): `#e8c15a`
- Action (pomegranate red): `#b3243a`
- Watermelon rind green: `#2f7d3c`, watermelon flesh `#e0463f`

Tokens are declared as CSS custom properties at the top of `src/game/yalda.css`. Every reward and hazard also has a
non-colour cue: empty hearts are dashed outlines, edge warnings pulse and change shape, the boss ring is dashed,
and reward tiers are written as numbers.

## Type

Vazirmatn (shipped in `public/fonts`) for headings, body and the HUD. No external font CDN. Headings use weight 700
and gold; body text is 1rem with a line height of 1.9 for Persian. Numerals are Persian (۰–۹), clock values use
tabular figures.

## Layout and motion

- Landing: one hero with the title, the tagline «تا طلوع دوام بیار و تا ۹۰٪ تخفیف بگیر», a primary "شروع بازی"
  button and the practice-mode notice. Below it: the reward ladder (nine cards, 3 to 11) and the terms draft.
- Play: a 5:3 canvas (max 72vh) with a DOM HUD overlay (hearts as watermelon slices, clock, level, kills, next and
  secured discount, pause). On touch devices the bomb is a separate 88px thumb button under the canvas.
- Sections differ by background colour and card treatment, not by decoration.
- Motion: the arena is animated at 60 fixed ticks per second. Reduced-motion users get no transitions on the banner
  and hint; the canvas still animates, because gameplay cues (warnings) must stay visible.
- Pause on tab hide, window blur or the P/Escape key. Rotation keeps the run because the canvas is responsive.

## Imagery

No managed image keys. `public/images/sample.png` remains from the starter and is not referenced by any page. The
game draws everything on canvas. Original pixel-art, sound and Hafez verses are future work (see
JOORCHIN_INTEGRATION.md).
