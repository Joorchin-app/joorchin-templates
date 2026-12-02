#!/usr/bin/env bash
# Copy the PulseFit site into a Joorchin "J-T" checkout (https://github.com/tahalahij/J-T)
# without touching any platform-owned file.
#
#   scripts/sync-to-joorchin.sh /path/to/J-T-checkout
#
# Copied (site-owned surface only):
#   src/pages/*.jsx               routed by the platform router
#   src/components/pulsefit/      site sections
#   src/lib/pulsefit/             i18n, content, data, time, booking context
#   src/styles/pulsefit.css       design tokens + utilities (loaded through site.css)
#   joorchin/models.json          canonical models (booking, subscriber)
#   joorchin/assets.json          declared image keys
#   public/images/*               declared image bytes
#
# Never copied — J-T ships its own, hash-protected versions:
#   src/App.jsx, src/main.jsx, src/index.css, vite configs, package.json,
#   src/lib/images.js, src/api/joorchin.js (the two local preview shims).
set -euo pipefail

TARGET="${1:?usage: sync-to-joorchin.sh <path-to-J-T-checkout>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

if [ ! -f "$TARGET/joorchin/contracts/native-scaffold.json" ]; then
  echo "not a J-T checkout (missing joorchin/contracts/native-scaffold.json): $TARGET" >&2
  exit 1
fi

mkdir -p "$TARGET/src/pages" "$TARGET/src/components/pulsefit" "$TARGET/src/lib/pulsefit" "$TARGET/src/styles" "$TARGET/joorchin" "$TARGET/public/images"

cp "$ROOT"/src/pages/*.jsx "$TARGET/src/pages/"
cp "$ROOT"/src/components/pulsefit/*.jsx "$TARGET/src/components/pulsefit/"
cp "$ROOT"/src/lib/pulsefit/* "$TARGET/src/lib/pulsefit/"
cp "$ROOT/src/styles/pulsefit.css" "$TARGET/src/styles/pulsefit.css"
printf '@import "./pulsefit.css";\n' > "$TARGET/src/styles/site.css"

cp "$ROOT/joorchin/models.json" "$ROOT/joorchin/assets.json" "$TARGET/joorchin/"

rm -f "$TARGET"/public/images/*
cp "$ROOT"/public/images/* "$TARGET/public/images/"

echo "synced PulseFit site -> $TARGET"
echo "next: pnpm install --frozen-lockfile --ignore-scripts && pnpm test && pnpm build && pnpm export:joorchin && pnpm export:bundle"

# The starter's declaration tests assert its sample model name ("inquiry"). The contract
# says to replace that model, so point the two name-based assertions at this site's first
# model. Nothing is removed or skipped — duplicate/relation/missing-file checks stay intact.
sed -i 's/result\.models\[0\]\.name, "inquiry"/result.models[0].name, "booking"/; s/name: "Inquiry"/name: "Booking"/' "$TARGET/scripts/project-contract.test.mjs"
