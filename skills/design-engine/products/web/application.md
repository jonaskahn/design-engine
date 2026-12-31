# Application surface

App screens, dashboards, admin panels, internal tools, workflow interfaces.

## Required context

Collect only what is missing: screen or workflow · user role, task frequency · primary and secondary actions · key data, entities, relationships · required states, permissions, destructive actions · target platform, viewport, design system or component library.

Codebase present: inspect its navigation, components, tokens, interactions before proposing replacements.

Top three tasks and posture: brief's Tasks and Posture lines (`direction/brief.md` → Line sources). Usually sovereign: compact or regular density (`rules/comfort.md` → Levels), keyboard paths, frequent actions never behind a disclosure.

## Decisions

- **Layout structure:** left nav + main · top nav + main · left nav + right detail panel · content-led, minimal global nav · custom workspace
- **Navigation style:** simple top nav · dark sidebar · light sidebar · compact icon-led (`UX-H13`) · custom model. Choose by information architecture and task frequency, not visual preference alone.
- **Workspace emphasis:** metrics and charts · tables and lists · balanced charts and tables · summary cards + detail panel · forms and workflow, data secondary. No charts unless values, trends or comparisons mean something. Table sorting, selection, pagination, bulk actions only when relevant.
- **Search and filters:** top row · left rail · drawer · minimal · custom model. Separate from record detail. When filtering matters, specify active-filter visibility, clearing, empty results.
- **Detail presentation:** none · fixed panel · expandable side panel · modal · drawer · dedicated page. Modal only for bounded work without deep navigation or heavy comparison.

## Required states

Only workflow-relevant states, but never omit obvious operational needs: loading or progressive loading · empty and filtered-empty · error and recovery · validation and success · disabled and permission-limited · destructive-action confirmation · selection, hover, focus, keyboard behavior.

## Watch for

A small internal tool may waive a line with a reason; records about people, money or safety never do.

- Whose record is open stays visible on every screen and while scrolling, with a second identifier when names can repeat.
- An action blocked for now says why and what unblocks it. One this role can never use is hidden.
- An action on many items says which worked, which failed and why, and keeps the selection (`UX-S10`).
- Two people on one record: the second is warned before anyone's change is lost (`UX-H8`).
- Filters, sort, columns and position kept on return to a list.
- A setting shows the value in use. Somebody else set it, or nobody did: say who, and whom a change here would reach. The way back is one step.
- Frequent actions have a shortcut, shown beside the command (`UX-S11`).
- Only critical alerts interrupt; the rest wait in place and lead to the action.

## Emphasis

Efficient completion over decorative presentation. That limits motion and decoration, never the strength of the lead, the color jobs or the drawn data (`direction/brief.md` → Start from the surface). A dense screen stays dense: a new look keeps the rows, numbers and actions of the first view (`modes/tune.md` → Baseline).

## Archetypes

Page structure open: pick first, `products/web/layouts.md` → Application. List + detail · Command-palette-first app · Record / object page · Dense terminal / ops console · Canvas / spatial workspace · Table-first workspace · Inbox / queue · Settings as a document · Home as a briefing.
