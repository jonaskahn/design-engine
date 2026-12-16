# Content surface

Contents: Required context · Decisions · Required states · Emphasis · Archetypes

## Required context

Collect only what is missing:

- the surface being designed: index, article, category, search results, or changelog;
- content type: editorial, technical documentation, reference, or mixed;
- intended reader and their reading context (casual browsing vs. task-driven lookup);
- primary action, such as reading, subscribing, or finding a specific answer;
- available content volume, categorization, and versioning needs.

Never invent: article content, authorship, publish dates, or version history.

## Decisions

Page structure open: pick an archetype first (Archetypes below, procedure in `apps/web/archetypes.md`). The decisions below fill it in.

### Index layout

- Large featured post with a list below
- Uniform card grid
- Dense text-led list
- Category-first landing with curated sections

### Article layout

- Narrow single-column reading measure
- Wide measure with a persistent sidebar
- Two-pane layout (navigation tree and content)

### Sidebar model

- No sidebar
- Table of contents only
- Full navigation tree
- Both navigation tree and table of contents

### Code and technical content

- No code blocks expected
- Inline code only
- Full syntax-highlighted code blocks with copy action

Only include code-block treatment when the content is genuinely technical.

### Search and navigation

- Inline search bar
- Command-palette-style search
- Dedicated search results page
- No search needed at this scale

### Versioning

- No versioning needed
- Version switcher in navigation
- Per-page "applies to version X" notice

### Reader affordances (optional)

- Copy page as Markdown
- `llms.txt` or other machine-readable export
- Print-friendly view
- None

Offer only for documentation and reference content.

## Required states

- No search results
- Empty category
- Table of contents sync on long pages
- Deprecated or outdated content notice

## Emphasis

Reading comfort — measure, contrast, and heading hierarchy — is first-class.

## Archetypes

### 1. Front-page container grid
- **Use when:** real news volume with editorial ranking.
- **Structure:** a column grid of "containers" (lead story, secondaries, lists), section color coding, headline size as the ranking signal.
- **Seen at:** theguardian.com, ft.com, nytimes.com.
- **Slop guard:** broadsheet styling (Soft tell, `craft/anti-slop.md` → Soft tells) applied to a blog with five posts.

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
