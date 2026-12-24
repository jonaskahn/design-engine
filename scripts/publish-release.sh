#!/usr/bin/env bash
# Publish an existing stable tag with two ZIPs, core and full. Safe to rerun: an existing release keeps
# its notes and its assets. Only a missing ZIP is added, and a draft left by a stopped run is published.
set -euo pipefail
cd "$(dirname "$0")/.."
tag=${1:-}
[[ "$tag" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo 'Usage: bash scripts/publish-release.sh vMAJOR.MINOR.PATCH' >&2; exit 2; }
git show-ref --verify "refs/tags/$tag"

dist=$(mktemp -d)
trap 'rm -rf -- "$dist"' EXIT
core=$(node scripts/pack.mjs --edition core --out "$dist")
full=$(node scripts/pack.mjs --edition full --out "$dist")

if ! gh release view "$tag" >/dev/null 2>&1; then
    gh release create "$tag" "$core" "$full" --verify-tag --generate-notes --title "$tag"
    exit
fi

# An upload that was cut off is listed too, but never reaches the state "uploaded".
uploaded=$(gh release view "$tag" --json assets --jq '.assets[] | select(.state == "uploaded") | .name')
for zip in "$core" "$full"; do
    if grep -qxF -- "$(basename "$zip")" <<<"$uploaded"; then
        echo "Kept $(basename "$zip")"
    else
        # --clobber can only replace a broken upload here: complete ones were skipped above.
        gh release upload "$tag" "$zip" --clobber
    fi
done
if [[ $(gh release view "$tag" --json isDraft --jq .isDraft) == true ]]; then
    gh release edit "$tag" --draft=false
fi
