# شب یلدا | تا طلوع دوام بیار

Persian-first arcade defence game for the Yalda campaign, built on the native Joorchin starter in
`../Boiler-plate`. Defend the grandmother's korsi until sunrise (165 seconds). Each level lasts 15 seconds;
entering level 3 unlocks the first 10% discount and every new level adds 10 points, up to 90% at level 11.

## What is here

- `src/game/levels.js` — versioned level table and reward rules (validated by tests).
- `src/game/sim.js` — deterministic fixed-step simulation (seeded waves, blessings, boss volleys).
- `src/game/render.js` — canvas renderer (no bitmap assets).
- `src/game/YaldaGame.jsx` — game loop, mouse, touch, keyboard, pause, HUD and end cards.
- `src/pages/Home.jsx` — landing page, reward ladder and terms draft. `src/pages/Play.jsx` — `/play`.
- `scripts/yalda-sim.test.mjs` — rules and renderer tests.

## What is not here yet

This build does not issue discount codes, does not connect to Joorchin Core or payments, and does not store
runs or rewards. The planning items that need a backend (run verification, the reward ledger, coupon issuance,
checkout, deadlines, capacity and analytics) are listed in `JOORCHIN_INTEGRATION.md`. The page labels every reward
as a preview.

## Commands

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
node --test scripts/yalda-sim.test.mjs
pnpm check:joorchin && pnpm typecheck && pnpm build
pnpm check:delivery
```

See `DESIGN.md` for the visual direction and `JOORCHIN_INTEGRATION.md` for verification status.
