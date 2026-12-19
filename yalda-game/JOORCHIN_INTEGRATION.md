# App integration report

Template: `yalda-game` (copied from `Boiler-plate/` at the repository's current baseline). Scope: landing page,
reward ladder, terms draft and a playable vertical slice of the game. This build has no backend data and no
payments. It declares no models and no plugins, because the reward ladder and the game rules are static and
deterministic.

## Models and initial records

None declared. `joorchin/models.json` is `[]`. Campaign configuration, runs, participations, rewards and
redemptions from the planning document are not built. They need a Joorchin Core integration (run ownership, a
server-verified simulation, the reward ledger and the coupon issuer) that this template does not contain. Until that
exists, the game never issues or displays a real discount code.

## Plugins

None declared. `joorchin/plugins.json` is `{"plugins": []}`. Relevant catalog plugins for the next step are
`auth` (guest and signed-in reward ownership), `ecommerce`/`payments` (the eligible monthly plan and checkout) and
`push` (optional deadline reminders). None is wired.

## Permissions

Visitors can read the landing page and play the game. Nothing the visitor does writes to Joorchin. Scores, rewards
and best results are held in memory for one browser tab and are lost on reload. The practice notice on both pages
says so. No staff screens exist, so no visitor page imports `@/api/backoffice`.

## Managed images

None. The starter's `sample` asset is declared in `joorchin/assets.json` but not referenced. Replace or remove it
before publishing. All visuals are canvas drawings.

## Dashboard

None: plugin-installed admin only (none installed). Campaign admin (pausing admissions, reconciling payments) is
part of the unbuilt backend.

## Verification evidence

| Check | Result and evidence |
| --- | --- |
| Local declarations, tests and build | Partial. `node --test scripts/yalda-sim.test.mjs` passes 9/9 (level table validation, 15-second levels, 165-second victory, defeat on entry tick, seed determinism, full auto-aim run to victory with 90% earned, blessings at levels 6 and 9). `pnpm typecheck` passes. ESLint is clean for `src/game`, `src/pages` and the new test file. Vite build and `check:joorchin` are recorded in the handoff notes. |
| Scaffold revision and independent target or repository baseline | Pending. The release manifest was not supplied, so this build has only the local checks. |
| Source and full bundle exports, root and preview paths | Pending. Export has not been run against a hosted app. |
| Hosted import, model and plugin provisioning | Pending. No Joorchin app is connected to this template. |
| Rendered routes, permission checks and persistence after reload | Pending. Routes `/` and `/play` are defined; a browser check on a real preview is still required. |

## Not verified

- Hosted preview, DNS (`yalda.joorchin.ai`), login redirects and any staging coupon.
- Server-side verification of runs and inputs. The simulation is deterministic, so the same inputs replay to the same
  outcome in tests, but no server replays them.
- Coupon issuance, quote and checkout, redemption limits, deadlines in Asia/Tehran, capacity and budget.
- Performance on a low-end phone (30 FPS target) and Safari or iOS testing.
- Sound (no audio is shipped), Hafez verses and fortune cards, the 1080 × 1920 share card, the leaderboard and analytics.
- Accessibility beyond the basics included: non-colour cues, keyboard controls, reduced motion for the banner and hint.
- Persian copy review by a native reader, legal review of the terms and the eligible plan slug.

## Hosted checks to run after import

Open `/`, follow the "شروع بازی" link and reload `/play`. Finish one run on a phone and one on desktop. Confirm
that the reward ladder matches the level table, that the terms are the approved text, and that no real code or
coupon string appears anywhere on the page.
