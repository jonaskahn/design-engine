#!/usr/bin/env bash
# Publish an existing stable tag; rerunning preserves an existing release.
set -euo pipefail
cd "$(dirname "$0")/.."
tag=${1:-}
[[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo 'Usage: bash scripts/publish-release.sh vMAJOR.MINOR.PATCH' >&2; exit 2; }
git show-ref --verify "refs/tags/$tag"
if ! gh release view "$tag" >/dev/null 2>&1; then
    # The core edition as a ZIP, ready to upload to Claude, ChatGPT or Gemini.
    dist=$(mktemp -d)
    trap 'rm -rf -- "$dist"' EXIT
    zip=$(node scripts/pack.mjs --out "$dist")
    gh release create "$tag" "$zip" --verify-tag --generate-notes --title "$tag"
fi
