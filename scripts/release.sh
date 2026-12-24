#!/usr/bin/env bash
# Optional local helper: prepare a version commit and local tag. Nothing is pushed.
set -euo pipefail
cd "$(dirname "$0")/.."
increment=${1:-patch}
case "$increment" in patch|minor|major) ;; *) echo 'Usage: bash scripts/release.sh [patch|minor|major]' >&2; exit 2 ;; esac
[[ -z $(git status --porcelain) ]] || { echo 'Release requires a clean working tree' >&2; exit 1; }

version=$(node scripts/version.mjs "$increment")
git add .claude-plugin/plugin.json .claude-plugin/marketplace.json skills/design-engine/SKILL.md README.md
# No "[skip ci]" here: GitHub would skip the release workflow of the tag on this commit too.
git commit -m "chore: release v$version"
git tag -a "v$version" -m "Release v$version"
echo "tag=v$version"
if [[ -n ${GITHUB_OUTPUT:-} ]]; then echo "tag=v$version" >> "$GITHUB_OUTPUT"; fi
