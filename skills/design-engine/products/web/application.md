# Application surface

App screens, dashboards, admin panels, internal tools, workflow interfaces. Records about money, people, stock or cases, worked on all day: `products/web/line-of-business.md` too.

## Required context

Collect only what is missing: screen or workflow · user role, task frequency · primary and secondary actions · key data, entities, relationships · required states, permissions, destructive actions · target platform, viewport, design system or component library.

Codebase present: inspect its navigation, components, tokens, interactions before proposing replacements.

Top three tasks and posture: brief's Tasks and Posture lines (`direction/brief.md` → Line sources). Usually sovereign: compact or regular density (`rules/comfort.md` → Levels), keyboard paths, frequent actions never behind a disclosure.

## Decisions

Structure open: pick an archetype first (below; `products/web/page-structures.md`), then fill it in.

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
- Frequent actions have a shortcut, shown beside the command (`UX-S11`).
- Only critical alerts interrupt; the rest wait in place and lead to the action.

## Emphasis

Efficient completion over decorative presentation.

## Archetypes

### List + detail (master–detail)
**Use when:** triaging many items of one type: issues, tickets, messages, orders.
**Structure:** resizable list pane with keyboard navigation (j/k, arrows), detail pane, optional inspector pane; detail opens in place, not as a modal; URL reflects selection.
**Seen at:** linear.app, Gmail, GitHub notifications.
**Slop guard:** cards in the list. Rows stay rows: dense, aligned, scannable.

### Command-palette-first app
**Use when:** power users, keyboard workflows; actions outnumber screens.
**Structure:** minimal chrome; ⌘K is primary navigation and action surface; every command shows its shortcut; menus mirror the palette.
**Seen at:** linear.app, raycast.com, superhuman.com.
**Slop guard:** ⌘K pill with no command system. The palette reaches real actions, not just pages.

### Record / object page
**Use when:** CRM, ERP, case management, admin of one entity with many relations.
**Structure:** header with identity and key fields, snapping to a compact title on scroll; tabs or anchored sections; related lists inline; primary actions in header.
**Seen at:** SAP Fiori object page, Salesforce record page, Stripe dashboard customer page.
**Slop guard:** nested cards. Separate sections by spacing or a tonal step (not one-sided rules); one surface level per region.

### Dense terminal / ops console
**Use when:** experts watching live data: trading, monitoring, observability, logistics.
**Structure:** tiled resizable panes; tabular, monospace numerals; color only for state; density toggle; saved layouts.
**Seen at:** Bloomberg Terminal, Grafana, AWS consoles in compact density.
**Slop guard:** mono strings as decoration (`rules/anti-slop.md` → Soft tells). Real density needs real data and units.

### Canvas / spatial workspace
**Use when:** creation, whiteboarding, diagramming, node-based workflows.
**Structure:** infinite canvas; floating tool palette; inspector on selection; minimap and zoom; multiplayer cursors if collaborative.
**Seen at:** figma.com, tldraw.com, miro.com, n8n.io editor.
**Slop guard:** decorative grid background on non-canvas pages (a third-wave tell).

### Table-first workspace
**Use when:** data is the product: records sorted, filtered, edited in bulk.
**Structure:** full-width table, sticky header and first column, inline edit, saved views as tabs, active filters as editable tokens in a filter bar, bulk actions on selection.
**Seen at:** airtable.com, AWS Cloudscape tables, Notion databases.
**Slop guard:** KPI-card row on top by reflex (`checks/app-tells.md` → Web); show counts in view tabs.

### Inbox / queue
**Use when:** arriving work must be cleared: approvals, moderation, support.
**Structure:** prioritized queue, clear states; one-key actions (approve, reject, snooze); undo toast; quiet zero-state saying what is done and offering the next action (`elements/copy.md`).
**Seen at:** Superhuman, Front, GitHub pull request review queue.
**Slop guard:** decorative empty-state illustration instead of a real next action.

### Settings as a document
**Use when:** many settings across areas.
**Structure:** left index plus one long page of grouped settings, anchored headings, search. Apply model: `platforms/web/basics.md` → UX conventions; grouped fields share one Save bar that stays in view (`elements/forms.md`).
**Seen at:** GitHub settings, macOS System Settings (web analogue), Vercel project settings.
**Slop guard:** each setting in its own bordered card.

### Home as a briefing
**Use when:** the dashboard's job is "what needs me today".
**Structure:** short ordered list of items needing action, then recent activity, shortcuts. Charts only where a trend changes a decision.
**Seen at:** GitHub home feed, Linear's "My issues", Stripe dashboard home.
**Slop guard:** invented-metrics KPI row (`checks/app-tells.md` → Web).
