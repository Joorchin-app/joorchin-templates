# Start a native Joorchin website

Use the folder containing this file as the application root. In the templates repository, select the working folder using the root AGENTS.md first. Keep `runtime: "native"` and import into a Website app.

## 1. Check the scaffold before generation

Use Linux with Node 24 and the pnpm version pinned in `package.json`. The pinned type checker has no native Windows binary. Run this dependency-free check before editing and again before handoff.

```sh
node scripts/preflight.mjs --manifest /trusted/release/native-scaffold.json
```

Obtain that file independently from the destination release. Alternatively set `JOORCHIN_NATIVE_REVISION` to its 64-character revision and run `node scripts/preflight.mjs`. An explicit manifest takes precedence. Never use your own bundled manifest as evidence of target compatibility.

In the templates repository, running without either input checks the reviewed baseline in `scripts/native-release.json` at the repository root. Report this as **baseline only**. A standalone checkout needs an external target for preflight. If it is unavailable, you can run local checks and record the missing evidence. Resolve any mismatch with a complete release refresh before generation. Never edit hashes or relabel the runtime.

## 2. Build the application

Read [AGENTS.md](AGENTS.md), [platform changes](docs/PLATFORM_CHANGES.md), [brief types](docs/BRIEF_TYPES.md) and [SDK guide](docs/SDK_GUIDE.md). Fill in DESIGN.md. Decide which content needs models, plugins and permissions. Follow [the repository contract](docs/REPOSITORY_CONTRACT.md) for declarations, assets and SDK wiring.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

For local connected development against a live Joorchin app before first import (so `image()` renders local files instead of throwing on an empty asset map):

```sh
VITE_APP_ID=<appId> \
JOORCHIN_LOCAL_API_URL=https://api.joorchin.ai \
JOORCHIN_DEV_LOCAL_IMAGES=1 \
pnpm dev
```

`JOORCHIN_DEV_LOCAL_IMAGES=1` works **only** in `import.meta.env.DEV`; production builds still require an imported `src/joorchin-assets.generated.json`. For offline mock development, run `node scripts/dev-mock.mjs`.

Exercise the important journeys with [the quality checklist](docs/QUALITY.md). Record the evidence in [JOORCHIN_INTEGRATION.md](JOORCHIN_INTEGRATION.md). Use “pending” for checks that still need a hosted app.

## 3. Verify and hand off

```sh
pnpm check:joorchin
pnpm test
pnpm build
pnpm check:delivery
pnpm export:joorchin
pnpm export:bundle
```

Run `check:delivery` for a finished application. It requires the design and integration documents, including the verification sections. The untouched starter intentionally contains placeholders so starter maintenance CI runs the local checks without this handoff step.

The source exporter builds for both the site root and a preview prefix. Use `joorchin-source.tar.gz` for source import or connect Git at the selected application folder. Reserve `joorchin-app.tar.gz` for full bundle import. Repeat exports after changing any source or report.

Report the exact revision and where it came from, command results, outstanding owner configuration and hosted evidence. Only a real import can confirm provisioning. Verify preview routes, permissions and persistence with authorized test data before claiming those work.
