# Upgrading registered native websites

See the [per-template verification report](NATIVE_VERIFICATION.md) for the 1.0.119 migration.

Use this procedure after a [starter refresh](Boiler-plate/docs/PLATFORM_CHANGES.md). A scaffold revision identifies protected file hashes and required package scripts. Matching the revision alone cannot prove that the copied files are intact.

## Audit first

Start with a clean checkout that preserves Git's LF bytes. On Windows, use a fresh `git -c core.autocrlf=false clone` for the audit, then use Linux for the pinned type checker. From the repository root:

```sh
pnpm --dir Boiler-plate install --frozen-lockfile --ignore-scripts
node scripts/migrate-templates.mjs --json
node scripts/migrate-templates.mjs lotka-fresh-food-store
```

With no template names the script selects every application in `templates.json`. It excludes the starter itself and unregistered directories. Set `JOORCHIN_NATIVE_REVISION` from the target environment's trusted manifest to check an independently supplied revision. Otherwise the script labels its results with the repository baseline from `scripts/native-release.json`. A target that differs from the starter requires a starter refresh first.

The default mode checks proposed changes in temporary copies. It leaves application files alone. Each result identifies the prior runtime, revision and changed paths, or a blocking reason. A blocked application produces a nonzero exit code and prevents writes to the whole selection.

## Review and apply

- Verify each prior revision against the corresponding official export before adding its digest to the reviewed list in `scripts/migrate-templates.mjs`. Recompute the digest from the historical manifest. Never add a hash to accept local modifications.
- Review conflicts in source control. Native apps may contain a mixture of exact old and exact target files. Missing or edited protected files require manual reconciliation. A newly protected path cannot replace an unrelated file. Retired paths stay untouched.
- A BYF declaration always requires an explicit `--restore-native NAME` and an exact match to the prior native scaffold. Only use this for a confirmed native restoration. It does not convert an arbitrary frontend to a native app.
- Review plugins, dependencies, lockfiles, custom scripts and local checks as separate changes. The migration command owns the protected files, `joorchin/project.json` and `joorchin/contracts/native-scaffold.json`. It never adds plugin declarations or edits authored pages. Preserve local tests and owner files.

```sh
node scripts/migrate-templates.mjs --apply lotka-fresh-food-store
node scripts/migrate-templates.mjs --apply
node scripts/migrate-templates.mjs --json
node scripts/check-templates.mjs
node --test tests/*.test.mjs
git diff --check
```

The first command applies a pilot. The next applies the whole reviewed selection. Afterward the dry run should report `current` with no file changes. The script rechecks the bytes before each write, validates each result and restores prior file contents on a write or validation failure. Review the diff before committing.

## Verify the applications

In each changed folder, install with `pnpm install --frozen-lockfile --ignore-scripts`, run `pnpm preflight` and `pnpm test`, then run `pnpm export:bundle`. The bundle exporter calls the source exporter, which runs the checked production build for both the root and preview prefix. Verify the nested source checksum and Website mode. Use `pnpm export:joorchin` to produce a separate source file when needed.

Record each template's results and any exceptions. A successful export only establishes local compatibility. Import into a Website app on the target release and verify provisioning, preview, permission boundaries and persistence separately. Restoring a repository declaration does not change any hosted app's mode.
