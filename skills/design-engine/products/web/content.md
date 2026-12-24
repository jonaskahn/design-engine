# Content surface

## Required context

Collect only what is missing: surface (index, article, category, search results, changelog) · content type (editorial, technical docs, reference, mixed) · reader and context (casual browsing vs. task-driven lookup) · primary action (read, subscribe, find a specific answer) · volume, categorization, versioning needs.

Never invent article content, authorship, publish dates or version history.

## Decisions

Structure open: pick an archetype first (below; `products/web/page-structures.md`), then fill it in.

- **Index layout:** featured post + list · uniform card grid · dense text list · category-first landing, curated sections
- **Article layout:** narrow single column · wide measure + persistent sidebar · two-pane (nav tree, content)
- **Sidebar:** none · table of contents only · full nav tree · tree and TOC
- **Code:** none expected · inline only · syntax-highlighted blocks with copy action. Code-block treatment only for genuinely technical content.
- **Search:** inline bar · command palette · dedicated results page · none needed at this scale
- **Versioning:** none · version switcher in nav · per-page "applies to version X" notice
- **Reader affordances (optional; docs and reference only):** copy page as Markdown · `llms.txt` or other machine-readable export · print-friendly view · none

## Required states

No search results · empty category · TOC sync on long pages · deprecated or outdated content notice.

## Emphasis

Reading comfort (measure, contrast, heading hierarchy) first.

## Archetypes

### Front-page container grid
**Use when:** real news volume with editorial ranking.
**Structure:** column grid of "containers" (lead story, secondaries, lists), section color coding, headline size as ranking signal.
**Seen at:** theguardian.com, ft.com, nytimes.com.
**Slop guard:** broadsheet styling (`rules/anti-slop.md` → Soft tells) on a five-post blog.

### Scrollytelling feature
**Use when:** data journalism, annual reports, explainers; a chart or map evolves with the argument.
**Structure:** pinned graphic; text steps scroll over or beside it, each changing its state; static fallback tells the same story.
**Seen at:** NYT and Pudding interactives, the-pudding.com.
**Slop guard:** charts animating in without a data story.

### Long-form essay
**Use when:** single-author writing read start to finish.
**Structure:** one column at a real measure (`UX-S7`), generous leading, margin sidenotes or footnotes on wide screens, progress cue only for long pieces.
**Seen at:** gwern.net (sidenotes), Stripe Press, Craig Mod's essays.
**Slop guard:** italic-serif-word headline and decorative drop caps by reflex.

### Three-pane docs
**Use when:** reference documentation.
**Structure:** nav tree, content, on-page TOC; search-first header (⌘K); code samples with language tabs; version switcher; "edit this page".
**Seen at:** docs.stripe.com, developer.mozilla.org, docs.github.com.
**Slop guard:** low; watch for marketing heroes on doc landing pages.

### Task-first help center
**Use when:** support content for non-technical users.
**Structure:** big search with suggested tasks, top tasks as plain links, articles answering in line one, contact path never hidden.
**Seen at:** gov.uk guidance pages, support.apple.com.
**Slop guard:** icon category tiles instead of task links.

### Timeline changelog
**Use when:** product updates; users scan for changes.
**Structure:** dated entries: version, type labels (new, improved, fixed), media for visible changes; area filters; RSS/email subscribe.
**Seen at:** linear.app/changelog, github.blog/changelog.
**Slop guard:** invented entries; every item real.

### Magazine issue
**Use when:** periodical publishing, art direction per story.
**Structure:** issue cover, contents page, each story its own layout in a shared grid and type system.
**Seen at:** Bloomberg Businessweek features, It's Nice That, Readymag-built magazines.
**Slop guard:** one layout for every story; per-story art direction is the point.
