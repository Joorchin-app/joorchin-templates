# Preview base image SBOMs

Dependency inventories of the **baked** `generated-site` preview base image — one
committed JSON file per immutable image tag.

These are read by humans and incident response, never at runtime. Nothing in
`be/vps` or `be/core` loads them; the only automated consumer is a regression
test (see [Guard](#guard)).

## Why they are committed

The template's `package.json` and `pnpm-lock.yaml` describe what *should* be
installed. This directory records what an image tag *actually contained*, taken
from `pnpm list` inside the built image.

That distinction is the whole point. When a CVE lands or a package is pulled
from the registry, the question is "which running previews shipped that
version?" — and preview containers outlive their build machine. Tags are
immutable, so the answer has to come from the checkout, not from a registry
lookup or a rebuild that would resolve differently today.

Older files are therefore kept deliberately. They are the history.

## File naming

```
v{IMAGE_VERSION}-sha-{dependencyHash}.json
```

Same tag as the image itself (`generated-site:v21-sha-2bba7a712c0d`), derived by
`previewBaseImageTag()` in [`src/deps/generated-site-image.ts`](../../src/deps/generated-site-image.ts).

`dependencyHash` is `hashGeneratedSiteDeps()` — the first 12 hex chars of a
SHA-256 over three files, concatenated in this order:

1. `generated-site/IMAGE_VERSION`
2. `generated-site/package.json`
3. `generated-site/pnpm-lock.yaml`

Touching any of them yields a new hash, a new tag, and a new SBOM file.

## Format

```jsonc
{
  "schemaVersion": 1,
  "image": "generated-site:v21-sha-2bba7a712c0d",
  "dependencyHash": "2bba7a712c0d",
  "packages": [
    { "name": "@alloc/quick-lru", "version": "5.2.0", "resolved": "https://registry.npmjs.org/..." }
  ]
}
```

`packages` is the full flattened transitive tree (prod **and** dev, `--depth
Infinity`), deduplicated by `name@version` and sorted. `resolved` is present
only when pnpm reported a tarball URL.

## How they are produced

Written automatically as the last step of a successful image build, after the
size-budget check:

```bash
cd be/vps && bun run build:generated-site:local
```

To regenerate against an already-built image without rebuilding:

```bash
cd be/vps && bun run sbom:generated-site [imageTag]
```

`imageTag` defaults to `previewBaseImageTag()`. Both paths run
[`scripts/generate-generated-site-sbom.ts`](../../scripts/generate-generated-site-sbom.ts),
which needs a working Docker daemon — it executes `pnpm list --json --depth
Infinity` inside the image.

**Commit the resulting file in the same change as the `IMAGE_VERSION` /
lockfile bump.** It is not generated in CI.

## Guard

`generated-site-image.test.ts` asserts that the SBOM for the *current* hash and
version exists on disk and that its `image` and `dependencyHash` fields agree
with the tag computed from the checkout. An uncommitted SBOM passes locally
(the file is there) and fails `validate_be_vps` on a clean CI checkout.

```bash
cd be/vps && bun test src/deps/generated-site-image.test.ts
```

## Not to be confused with

The `validate_sbom` CI job in [`.gitlab/ci/validate.yml`](../../../../.gitlab/ci/validate.yml)
runs Syft over the whole repository and emits a CycloneDX artifact with a
one-year expiry. That covers repo source; this directory covers the preview
image. They are unrelated and neither replaces the other.

## See also

- [`docs/GENERATED_APP_DEPENDENCIES.md`](../../../../docs/GENERATED_APP_DEPENDENCIES.md) — full dependency model
- [`../README.md`](../README.md) — scaffold structure and rebuild command
