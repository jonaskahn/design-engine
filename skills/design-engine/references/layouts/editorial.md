# Editorial, Docs, and Changelog Layout Archetypes

Read [index.md](index.md) first for the selection procedure.

### 1. Front-page container grid
- **Use when:** real news volume with editorial ranking.
- **Structure:** a column grid of "containers" (lead story, secondaries, lists), section color coding, headline size as the ranking signal.
- **Seen at:** theguardian.com, ft.com, nytimes.com.
- **Slop guard:** the banned broadsheet styling applied to a blog with five posts.

### 2. Scrollytelling feature
- **Use when:** data journalism, annual reports, explainers where a chart or map evolves with the argument.
- **Structure:** a pinned graphic with text steps scrolling over or beside it; each step changes the graphic's state; a static fallback that tells the same story.
- **Seen at:** NYT and Pudding interactives, the-pudding.com.
- **Slop guard:** charts that animate in with no data story.

### 3. Long-form essay
- **Use when:** single-author writing meant to be read start to finish.
- **Structure:** one column at a real measure (`UX-S7`), generous leading, footnotes or sidenotes in the margin on wide screens, a progress cue only if the piece is long.
- **Seen at:** gwern.net (sidenotes), Stripe Press, Craig Mod's essays.
- **Slop guard:** the italic-serif-word headline and decorative drop caps by reflex.

### 4. Three-pane docs
- **Use when:** reference documentation.
- **Structure:** nav tree, content, on-page TOC; search-first header (⌘K); code samples with language tabs; version switcher; "edit this page".
- **Seen at:** docs.stripe.com, developer.mozilla.org, docs.github.com.
- **Slop guard:** low. Watch for marketing heroes on doc landing pages.

### 5. Task-first help center
- **Use when:** support content for non-technical users.
- **Structure:** one big search with suggested tasks, top tasks as plain links, articles that answer in the first line, a contact path that doesn't hide.
- **Seen at:** gov.uk guidance pages, support.apple.com.
- **Slop guard:** category tiles with icons instead of task links.

### 6. Timeline changelog
- **Use when:** product updates for users who scan for what changed.
- **Structure:** dated entries with version, type labels (new, improved, fixed), media for visible changes, filters by area, an RSS/email subscribe.
- **Seen at:** linear.app/changelog, github.blog/changelog.
- **Slop guard:** invented entries; every item must be real.

### 7. Magazine issue
- **Use when:** periodical publishing with art direction per story.
- **Structure:** an issue cover, a contents page, stories that each get their own layout within a shared grid and type system.
- **Seen at:** Bloomberg Businessweek features, It's Nice That, Readymag-built magazines.
- **Slop guard:** the same layout for every story. Per-story art direction is the point.
