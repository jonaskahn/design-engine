# Project settings template

Skeleton for `.design-engine/settings.md` at the project root. It holds the skill's own choices for this project, the ones DESIGN.md has no key for. Written on the first answer, never before. Plain Markdown the user can read or edit; keep it in git or not, as they like.

## Rules

- Front matter only, one `key: value` per line. Unknown keys are kept.
- A missing file or key reads as its default. Existing projects need no file.
- The answer in this file wins over the user store (`library/user-store.md`). The current request wins over both.

| key | values | default | read by |
|---|---|---|---|
| `mockup` | `html` · `openpencil` · `both` | `html` | design-only screens (`library/pilot.md`, `library/openpencil.md`) |

## Skeleton

```markdown
---
mockup: openpencil   # html · openpencil · both
---
```
