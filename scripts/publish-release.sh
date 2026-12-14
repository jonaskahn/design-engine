#!/usr/bin/env bash
# Publish an existing stable tag; rerunning preserves an existing release.
set -euo pipefail
cd "$(dirname "$0")/.."
tag=${1:-}
[[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo 'Usage: bash scripts/publish-release.sh vMAJOR.MINOR.PATCH' >&2; exit 2; }
git show-ref --verify "refs/tags/$tag"
if ! gh release view "$tag" >/dev/null 2>&1; then
    gh release create "$tag" --verify-tag --generate-notes --title "$tag"
fi
