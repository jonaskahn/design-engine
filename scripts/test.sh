#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

for file in install.sh scripts/*.sh; do
    bash -n "$file"
done
while IFS= read -r file; do
    node --check "$file"
done < <(find skills/design-engine/scripts evals scripts tests -name '*.mjs' -type f)

node evals/scanner/check.mjs
node evals/probe/check.mjs
node evals/sheet/check.mjs
node --test tests/*.test.mjs
