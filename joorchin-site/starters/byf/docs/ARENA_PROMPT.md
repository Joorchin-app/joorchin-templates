# Prompt for Arena and similar builders

Attach/connect this repository first, then:

```text
Build [APP BRIEF] in this connected Joorchin BYF React starter.

First read START_HERE.md, docs/REPOSITORY_CONTRACT.md and JOORCHIN_INTEGRATION.md. Inspect package.json,
vite.config.ts and src/lib/joorchin.ts. Work inside this project and preserve
its build and import contracts.

Target: Joorchin-hosted BYF, Vite + React + TypeScript, static dist/ output,
pnpm with a committed lockfile. Respect VITE_APP_ID and VITE_BASE. Routes and
assets must work at / and /app/test-app/. No SSR, no single-file build.

Use @joorchin/client-sdk only through src/lib/joorchin.ts and its real types;
see examples/. Do not invent endpoints or fields. Missing config must disable
writes with a setup message; never fabricate success or fall back to fixtures
after an API error. No secrets in VITE_* values.

Define custom models and explicit access permissions in joorchin/models.json.
Give models/fields owner-facing labels and descriptions. Add images to
public/images/, declare stable keys in joorchin/assets.json, and use image()
from src/lib/images.ts. Do not create storage metadata or destination asset IDs.
Joorchin provisions declared models/images during import; plugin setup is separate.

Design, content and motion are yours to author from the brief.

Before finishing run: pnpm install --frozen-lockfile, pnpm typecheck,
pnpm build, pnpm check:joorchin, pnpm export:joorchin, pnpm export:bundle and pnpm test. Report actual results
and failures. Return the branch/PR and the generated tarball.
```

If the builder cannot open a repository, give it a downloaded archive of this
repo plus START_HERE.md, and confirm it keeps the lockfile and scripts.
