# Application surface

Contents: Required context · Decisions · Required states · Emphasis · Archetypes

Use for application screens, dashboards, admin panels, internal tools, and workflow-oriented interfaces.

## Required context

Collect only what is missing:

- the screen or workflow being designed;
- user role and task frequency;
- primary and secondary actions;
- important data, entities, and relationships;
- required states, permissions, or destructive actions;
- target platform, viewport, and available design system or component library.

If a codebase is available, inspect its existing navigation, components, tokens, and interaction patterns before proposing replacements.

The top three tasks and the posture go on the brief's Tasks and Posture lines (`direction/brief.md` → Line sources). Application UI usually leans sovereign: compact density allowed (`UX-S11`, regular stays the default), keyboard paths, and frequent actions never behind a disclosure.

## Decisions

Page structure open: pick an archetype first (Archetypes below, procedure in `apps/web/archetypes.md`). The decisions below fill it in.

### Layout structure

- Left navigation with main content
- Top navigation with main content
- Left navigation with a right-side detail panel
- Content-led layout with minimal global navigation
- Custom workspace structure

### Navigation style

- Simple top navigation
- Dark sidebar
- Light sidebar
- Compact icon-led navigation
- Custom navigation model

Choose navigation from information architecture and task frequency, not visual preference alone. Icon-led navigation follows `UX-H13`.

### Workspace emphasis

- Metrics and charts lead
- Tables and lists lead
- Balanced charts and tables
- Summary cards with a detail panel
- Forms and workflow lead, data secondary

Do not add charts when values, trends, or comparisons are not meaningful. Define table sorting, selection, pagination, and bulk actions only when relevant.

### Search and filters

- Top-row search and filters
- Left-side filter rail
- Drawer-based filters
- Minimal filter presence
- Custom search or filtering model

Keep search and filters separate from record-detail presentation. Specify active-filter visibility, clearing behavior, and empty results when filtering is important.

### Detail presentation

- No separate detail surface
- Fixed detail panel
- Expandable side panel
- Modal detail view
- Drawer detail view
- Dedicated detail page

Choose a modal only for bounded work that does not require deep navigation or extensive comparison.

## Required states

Include only states relevant to the workflow, but do not omit obvious operational needs:

- loading or progressive loading;
- empty and filtered-empty;
- error and recovery;
- validation and success;
- disabled and permission-limited;
- destructive-action confirmation;
- selection, hover, focus, and keyboard behavior.

## Emphasis

Prioritize efficient completion over decorative presentation.

## Archetypes

### 1. List + detail (master–detail)
- **Use when:** triaging many items of one type: issues, tickets, messages, orders.
- **Structure:** a resizable list pane with keyboard navigation (j/k, arrows), a detail pane, and an optional third inspector pane; the detail opens in place, not as a modal; URL reflects the selection.
- **Seen at:** linear.app, Gmail, GitHub notifications.
- **Slop guard:** cards in the list. Rows are rows: dense, aligned, scannable.

### 2. Command-palette-first app
- **Use when:** power users and keyboard workflows, where actions outnumber screens.
- **Structure:** minimal chrome; ⌘K is the primary navigation and action surface; every command shows its shortcut; menus mirror the palette.
- **Seen at:** linear.app, raycast.com, superhuman.com.
- **Slop guard:** a ⌘K pill on a product without a command system. The palette must reach real actions, not just pages.

### 3. Record / object page
- **Use when:** CRM, ERP, case management, admin of one entity with many relations.
- **Structure:** a header with identity and key fields that snaps to a compact title on scroll; tabs or anchored sections; related lists inline; a primary-actions group in the header.
- **Seen at:** SAP Fiori object page, Salesforce record page, Stripe dashboard customer page.
- **Slop guard:** nested cards (a card inside a card inside a card). Use sections separated by spacing or a tonal step (not one-sided rules); one surface level per region.

### 4. Dense terminal / ops console
- **Use when:** trading, monitoring, observability, logistics: experts watching live data.
- **Structure:** tiled, resizable panes; tabular and monospace numerals; color only for state; density toggle; saved layouts.
- **Seen at:** Bloomberg Terminal, Grafana, AWS consoles in compact density.
- **Slop guard:** mono strings as decoration (Soft tell, `craft/anti-slop.md` → Soft tells). Real density needs real data and real units.

### 5. Canvas / spatial workspace
- **Use when:** creation, whiteboarding, diagramming, node-based workflows.
- **Structure:** an infinite canvas; floating tool palette; a contextual inspector that appears with selection; minimap and zoom controls; multiplayer cursors if collaborative.
- **Seen at:** figma.com, tldraw.com, miro.com, n8n.io editor.
- **Slop guard:** a decorative grid background on pages that aren't canvases (a third-wave tell).

### 6. Table-first workspace
- **Use when:** the data is the product: records people sort, filter, and edit in bulk.
- **Structure:** a full-width table with sticky header and first column, inline edit, saved views as tabs, a filter bar that shows active filters as editable tokens, bulk actions on selection.
- **Seen at:** airtable.com, AWS Cloudscape tables, Notion databases.
- **Slop guard:** a KPI-card row on top by reflex (Soft tell, `apps/tells.md` → Web). Show counts in the view tabs instead.

### 7. Inbox / queue
- **Use when:** work arrives and has to be cleared: approvals, moderation, support.
- **Structure:** a prioritized queue with clear states, one-key actions (approve, reject, snooze), undo toast, a zero-state that says what is done and offers the next action, in a quiet tone (`craft/copy.md`).
- **Seen at:** Superhuman, Front, GitHub pull request review queues.
- **Slop guard:** a decorative empty-state illustration standing in for a real next action.

### 8. Settings as a document
- **Use when:** many settings across areas.
- **Structure:** a left index plus one long scrolling page of grouped settings with anchored headings and search; a single toggle applies at once with a visible saved state, while grouped fields share one Save bar that stays in view and protects unsaved changes (`craft/forms.md`).
- **Seen at:** GitHub settings, macOS System Settings (web analogue), Vercel project settings.
- **Slop guard:** every setting in its own bordered card.

### 9. Home as a briefing
- **Use when:** a dashboard's real job is "what needs me today".
- **Structure:** a short ordered list of items needing action, then recent activity, then shortcuts. Charts only where a trend changes a decision.
- **Seen at:** GitHub home feed, Linear's "My issues", Stripe dashboard home.
- **Slop guard:** the invented-metrics KPI row with green arrows and a sparkline on every card.
