# Verify: layout drift

Loaded with `extras/checks/verify.md` only for `tune` or a fix on an existing screen, against `modes/tune.md` → Baseline. After the build:

- same screens, widths, themes; live data (times, counts, avatars) masked;
- web: diff regions before and after:

```text
node <skill-dir>/extras/scripts/measure.mjs http://localhost:3000/orders before.json --regions --scope '[data-region=usage]'
# after the build: the same with after.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures after.json --baseline before.json
```

  `--scope` is the changed part: regions inside may change; regions holding it may grow in height, never width. ◐ `layout-drift` lists other regions moved or resized past the `DRIFT` table; ◐ `first-view-loss` says when the first view shows over a fifth fewer rows or numbers; `off-scale-breakpoint` flags media queries outside `settings.breakpoints`;
- native: diff the Baseline screens' snapshot tests, no region dump;
- design-only: beside the sibling screen's capture: same shell, container, template.

Real drift: fix, or widen the boundary with the user's yes. Contradicted by the captures: a false positive, listed in Build Notes.
