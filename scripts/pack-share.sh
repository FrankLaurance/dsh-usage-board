#!/usr/bin/env bash
# Build a shareable zip for this plugin.
# Run from the repository root: ./scripts/pack-share.sh
# Output: share/dsh-usage-board-<version>.zip
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SHARE="$ROOT/share"
VERSION="$(python3 -c "import json,sys; print(json.load(open(sys.argv[1]))['version'])" "$ROOT/package.json")"
OUT="$SHARE/dsh-usage-board-$VERSION.zip"

STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

TARGET="$STAGE/dsh-usage-board"
mkdir -p "$TARGET/usage-board"

# Runtime files only; keep share/ and .git out of the installed plugin directory.
cp "$ROOT/index.js" "$ROOT/pricing.js" "$ROOT/client.js" \
   "$ROOT/cordis.patch.yml" "$ROOT/icon.svg" "$ROOT/package.json" \
   "$ROOT/README.md" "$TARGET/usage-board/"
cp -R "$ROOT/locale" "$TARGET/usage-board/locale"

# Recipient-facing documents, with the version substituted.
sed "s/{{VERSION}}/$VERSION/g" "$SHARE/INSTALL.md" > "$TARGET/INSTALL.md"
cp "$SHARE/CHANGELOG.md" "$TARGET/CHANGELOG.md"
printf '%s\n' "$VERSION" > "$TARGET/VERSION"

rm -f "$OUT"
(cd "$STAGE" && zip -qr "$OUT" dsh-usage-board)
echo "built: $OUT"
ls -lh "$OUT" | awk '{print $5, $9}'
