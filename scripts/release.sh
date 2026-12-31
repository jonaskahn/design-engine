#!/usr/bin/env bash
# The one way to release: a version commit and its tag on main. Pushing them starts the Release workflow, which publishes.
# Write the changelog entry first; it may still be uncommitted and goes into the same commit. Nothing is pushed here.
set -euo pipefail
cd "$(dirname "$0")/.."
increment=${1:-patch}
case "$increment" in patch|minor|major|current) ;; *) echo 'Usage: bash scripts/release.sh [patch|minor|major|current]' >&2; exit 2 ;; esac
fail() { echo "$1" >&2; exit 1; }
[[ $(git branch --show-current) == main ]] || fail 'Release from main: the workflow refuses a tag that is not on it'
[[ -z $(git status --porcelain | grep -v '^.. CHANGELOG\.md$') ]] || fail 'Release requires a clean working tree; only CHANGELOG.md may be changed'

# Old platform facts are a warning, never a stop.
node scripts/fresh.mjs >&2 || true

files=(.claude-plugin/plugin.json .claude-plugin/marketplace.json skills/design-engine/SKILL.md README.md)
if [[ $increment == current ]]; then
    # The version is in the files already but was never tagged. Raising it again would skip a number.
    version=$(node -p 'JSON.parse(fs.readFileSync(".claude-plugin/plugin.json", "utf8")).version')
    if git show-ref --quiet --verify "refs/tags/v$version"; then fail "v$version has a tag already"; fi
else
    version=$(node scripts/version.mjs "$increment")
fi
entry=$(sed -n '/^## [0-9]/{s/^## \([0-9.]*\).*/\1/p;q;}' CHANGELOG.md)
if [[ $entry != "$version" ]]; then
    git checkout --quiet -- "${files[@]}"
    fail "CHANGELOG.md starts with ${entry:-no version}. Write \"## $version\" at its top, then run this again."
fi
git add CHANGELOG.md "${files[@]}"
# No "[skip ci]" here: GitHub would skip the release workflow of the tag on this commit too.
if ! git diff --cached --quiet; then git commit -m "chore: release v$version"; fi
git tag -a "v$version" -m "Release v$version"
echo "Tagged v$version. Publish it with: git push --atomic origin main v$version"
