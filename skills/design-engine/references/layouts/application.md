# Application UI Layout Archetypes

Read [index.md](index.md) first for the selection procedure.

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
- **Slop guard:** mono strings as decoration (already banned). Real density needs real data and real units.

### 5. Canvas / spatial workspace
- **Use when:** creation, whiteboarding, diagramming, node-based workflows.
- **Structure:** an infinite canvas; floating tool palette; a contextual inspector that appears with selection; minimap and zoom controls; multiplayer cursors if collaborative.
- **Seen at:** figma.com, tldraw.com, miro.com, n8n.io editor.
- **Slop guard:** a decorative grid background on pages that aren't canvases (a third-wave tell).

### 6. Table-first workspace
- **Use when:** the data is the product: records people sort, filter, and edit in bulk.
- **Structure:** a full-width table with sticky header and first column, inline edit, saved views as tabs, a filter bar that shows active filters as editable tokens, bulk actions on selection.
- **Seen at:** airtable.com, AWS Cloudscape tables, Notion databases.
- **Slop guard:** a KPI-card row on top by reflex (already banned). Show counts in the view tabs instead.

### 7. Inbox / queue
- **Use when:** work arrives and has to be cleared: approvals, moderation, support.
- **Structure:** a prioritized queue with clear states, one-key actions (approve, reject, snooze), undo toast, a zero-state that says what is done and offers the next action, in a quiet tone (`copy.md`).
- **Seen at:** Superhuman, Front, GitHub pull request review queues.
- **Slop guard:** a decorative empty-state illustration standing in for a real next action.

### 8. Settings as a document
- **Use when:** many settings across areas.
- **Structure:** a left index plus one long scrolling page of grouped settings with anchored headings and search; a single toggle applies at once with a visible saved state, while grouped fields share one Save bar that stays in view and protects unsaved changes (`forms.md`).
- **Seen at:** GitHub settings, macOS System Settings (web analogue), Vercel project settings.
- **Slop guard:** every setting in its own bordered card.

### 9. Home as a briefing
- **Use when:** a dashboard's real job is "what needs me today".
- **Structure:** a short ordered list of items needing action, then recent activity, then shortcuts. Charts only where a trend changes a decision.
- **Seen at:** GitHub home feed, Linear's "My issues", Stripe dashboard home.
- **Slop guard:** the invented-metrics KPI row with green arrows and a sparkline on every card.
