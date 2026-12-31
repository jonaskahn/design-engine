# Content surface

## Required context

Collect only what is missing: surface (index, article, category, search results, changelog) · content type (editorial, technical docs, reference, mixed) · reader and context (casual browsing vs. task-driven lookup) · primary action (read, subscribe, find a specific answer) · volume, categorization, versioning needs.

Never invent article content, authorship, publish dates or version history.

## Decisions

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

Page structure open: pick first, `products/web/layouts.md` → Content. Front-page container grid · Scrollytelling feature · Long-form essay · Three-pane docs · Task-first help center · Timeline changelog · Magazine issue.
